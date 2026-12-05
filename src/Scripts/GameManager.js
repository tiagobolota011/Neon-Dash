
import * as THREE from 'three';
import RAPIER from '@dimforge/rapier2d-compat';

import { criarCena } from '../Scenes/GameScene.js';
import { criarChao } from '../Prefabs/Ground.js';
import { criarJogador } from '../Prefabs/Player.js';
import { configurarControlos } from './InputManager.js';
import { criarInterface } from '../UI/GameUI.js';
import { criarInterfaceChaves } from '../UI/KeyUI.js';
import { criarInterfaceFimNivel } from '../UI/LevelEndUI.js';
import { criarNivel1 } from '../Scenes/Level1.js';
import { criarNivel2 } from '../Scenes/Level2.js';
import { criarAnimacaoJogador } from './PlayerAnimation.js';
import { criarAnimacaoRaios } from './LightningAnimation.js';

// =====================================
// CONFIGURACOES
// =====================================

const PASSO_FISICA = 1 / 60;

const VELOCIDADE_INICIAL = 3.5;
const VELOCIDADE_MAXIMA = 5.0;
const VELOCIDADE_NIVEL_2 = 5.3;

const INICIO_ACELERACAO = 20;
const FIM_ACELERACAO = 80;

const FORCA_SALTO = 9.5;

const MEIA_ALTURA_JOGADOR = 0.68;
const MEIA_LARGURA_JOGADOR = 0.35;

const DISTANCIA_NUCLEO_X = 1.05;
const DISTANCIA_NUCLEO_Y = 1.35;

const DISTANCIA_CHAVE_X = 0.7;
const DISTANCIA_CHAVE_Y = 0.9;

const TOTAL_CHAVES = 3;

const COR_FUNDO_NIVEL_1 = 0x080818;
const COR_FUNDO_NIVEL_2 = 0xbad8bd;

// Altura minima antes de perder no nivel 1
const LIMITE_QUEDA_NIVEL_1 = -5.5;

// =====================================
// INICIALIZAR JOGO
// =====================================

export async function iniciarNeonDash() {

    await RAPIER.init();

    const { cena, camera, renderer } = criarCena();

    // =====================================
    // MUNDO FISICO
    // =====================================

    const mundo = new RAPIER.World({
        x: 0,
        y: -24
    });

    mundo.timestep = PASSO_FISICA;

    // =====================================
    // CRIAR ELEMENTOS DOS DOIS NIVEIS
    // =====================================

    criarChao(cena, mundo);

    const nivel1 = criarNivel1(cena, mundo);
    const nivel2 = criarNivel2(cena, mundo);

    const animacaoRaios = criarAnimacaoRaios(cena);

    const jogador = criarJogador(cena, mundo);

    const animacaoJogador = criarAnimacaoJogador(
        jogador,
        cena
    );

    // =====================================
    // EVENTOS E COLISOES
    // =====================================

    const eventos = new RAPIER.EventQueue(true);

    const colisorJogador = jogador.corpo.collider(0);

    const perigos = [
        ...(nivel1.espinhos || []),
        ...(nivel1.zonasPerigosas || []),
        ...(nivel2.espinhos || []),
        ...(nivel2.zonasPerigosas || [])
    ];

    const sensoresPerigosos = new Set(
        perigos
            .filter(perigo => perigo?.sensor != null)
            .map(perigo => perigo.sensor.handle)
    );

    // =====================================
    // PLATAFORMAS DOS DOIS NIVEIS
    // =====================================

    const plataformas = [
        ...(nivel1.plataformas || []),
        ...(nivel2.plataformas || [])
    ];

    const plataformasDesbloqueaveis =
        nivel1.plataformasDesbloqueaveis || [];

    const nucleosEnergia =
        nivel1.nucleosEnergia || [];

    // =====================================
    // CHAVES E PORTA FINAL
    // =====================================

    const chaves = nivel1.chaves || [];
    const chavesLivres = nivel1.chavesLivres || [];

    const portaFinal = nivel1.portaFinal;

    const interfaceChaves =
        criarInterfaceChaves(TOTAL_CHAVES);

    interfaceChaves.mostrar(false);

    // =====================================
    // ESTADO DO JOGO
    // =====================================

    let estado = 'menu';
    let nivelAtual = 1;

    let acumulador = 0;
    let tempoJogo = 0;

    let chavesRecolhidas = 0;

    // =====================================
    // CONTROLO DA CAMARA
    // =====================================

    let ultimaPosicaoXJogador = null;
    let tempoSemAvancar = 0;
    let jogadorBloqueado = false;

    const TEMPO_BLOQUEADO_CAMERA = 0.18;
    const TOLERANCIA_MOVIMENTO = 0.001;

    function reiniciarDetecaoCamera() {

        ultimaPosicaoXJogador =
            jogador.corpo.translation().x;

        tempoSemAvancar = 0;
        jogadorBloqueado = false;
    }

    // =====================================
    // VELOCIDADE DO PERSONAGEM
    // =====================================

    function obterVelocidadeAtual() {

        if (nivelAtual === 2) {
            return VELOCIDADE_NIVEL_2;
        }

        const x = jogador.corpo.translation().x;

        const progresso = Math.max(
            0,
            Math.min(
                1,
                (x - INICIO_ACELERACAO) /
                (FIM_ACELERACAO - INICIO_ACELERACAO)
            )
        );

        return VELOCIDADE_INICIAL +
            (
                VELOCIDADE_MAXIMA -
                VELOCIDADE_INICIAL
            ) * progresso;
    }

    // =====================================
    // DETETAR QUANDO O JOGADOR FICA BLOQUEADO
    // =====================================

    function atualizarDetecaoCamera() {

        const posicaoX =
            jogador.corpo.translation().x;

        if (ultimaPosicaoXJogador === null) {

            ultimaPosicaoXJogador = posicaoX;
            return;
        }

        const deslocamento =
            posicaoX - ultimaPosicaoXJogador;

        if (deslocamento > TOLERANCIA_MOVIMENTO) {

            tempoSemAvancar = 0;
            jogadorBloqueado = false;

        } else {

            tempoSemAvancar += PASSO_FISICA;

            if (tempoSemAvancar >= TEMPO_BLOQUEADO_CAMERA) {
                jogadorBloqueado = true;
            }
        }

        ultimaPosicaoXJogador = posicaoX;
    }

    // =====================================
    // PLATAFORMAS - COLISOES CORRIGIDAS
    // =====================================

    function atualizarPlataformas() {

        for (const plataforma of plataformas) {

            if (!plataforma?.colisor) continue;

            const ativa =
                typeof plataforma.estaAtiva !== 'function' ||
                plataforma.estaAtiva();

            if (plataforma.colisor.isEnabled() !== ativa) {

                plataforma.colisor.setEnabled(ativa);
            }
        }
    }

    // =====================================
    // CORRIGIR ATERRAGENS
    // =====================================

    function corrigirAterragem(posicaoAnterior) {

        const atual = jogador.corpo.translation();
        const velocidade = jogador.corpo.linvel();

        if (velocidade.y > 0.1) return;

        const baseAnterior =
            posicaoAnterior.y - MEIA_ALTURA_JOGADOR;

        const baseAtual =
            atual.y - MEIA_ALTURA_JOGADOR;

        let plataformaEscolhida = null;
        let topoEscolhido = -Infinity;

        for (const plataforma of plataformas) {

            if (
                typeof plataforma.estaAtiva === 'function' &&
                !plataforma.estaAtiva()
            ) {
                continue;
            }

            const malha = plataforma.plataforma;

            const topo =
                malha.position.y +
                malha.geometry.parameters.height / 2;

            const metadeLargura =
                malha.geometry.parameters.width / 2;

            const cruzouTopo =
                baseAnterior >= topo - 0.06 &&
                baseAtual <= topo + 0.04 &&
                atual.y <= posicaoAnterior.y + 0.01;

            const coincideHorizontalmente =
                Math.abs(
                    atual.x - malha.position.x
                ) <=
                metadeLargura + MEIA_LARGURA_JOGADOR;

            if (
                cruzouTopo &&
                coincideHorizontalmente &&
                topo > topoEscolhido
            ) {

                plataformaEscolhida = plataforma;
                topoEscolhido = topo;
            }
        }

        if (!plataformaEscolhida) return;

        jogador.corpo.setTranslation(
            {
                x: atual.x,
                y: topoEscolhido +
                    MEIA_ALTURA_JOGADOR + 0.01
            },
            true
        );

        jogador.corpo.setLinvel(
            {
                x: velocidade.x,
                y: 0
            },
            true
        );

        plataformaEscolhida.colisor.setEnabled(true);
    }

    // =====================================
    // REINICIAR CHAVES
    // =====================================

    function reiniciarChaves() {

        chavesRecolhidas = 0;

        for (const chave of chaves) {
            chave.reiniciar();
        }

        for (const chave of chavesLivres) {
            chave.mostrar();
        }

        interfaceChaves.atualizar(0);
    }

    // =====================================
    // INICIAR NIVEL 1
    // =====================================

    function iniciar() {

        nivelAtual = 1;

        cena.background.setHex(
            COR_FUNDO_NIVEL_1
        );

        jogador.reiniciar();

        animacaoJogador.definirNivel(1);

        for (const nucleo of nucleosEnergia) {
            nucleo.reiniciar();
        }

        for (const plataforma of plataformasDesbloqueaveis) {
            plataforma.reiniciar();
        }

        reiniciarChaves();

        portaFinal?.reiniciar();

        interfaceFimNivel.esconder();

        interfaceJogo.atualizarDash(1);
        interfaceChaves.mostrar(true);

        camera.position.x = 0;
        reiniciarDetecaoCamera();

        acumulador = 0;
        tempoJogo = 0;

        estado = 'jogar';

        interfaceJogo.mostrar(estado);

        console.log('NIVEL 1 INICIADO!');
    }

    // =====================================
    // INICIAR NIVEL 2 - SELVA
    // =====================================

    function iniciarNivel2() {

        nivelAtual = 2;

        cena.background.setHex(
            COR_FUNDO_NIVEL_2
        );

        jogador.reiniciar();

        animacaoJogador.definirNivel(2);

        jogador.corpo.setTranslation(
            nivel2.posicaoInicial,
            true
        );

        jogador.corpo.setLinvel(
            {
                x: 0,
                y: 0
            },
            true
        );

        jogador.atualizarImagem(0);

        camera.position.x =
            nivel2.posicaoInicial.x + 3;

        reiniciarDetecaoCamera();

        interfaceChaves.mostrar(false);

        interfaceFimNivel.esconder();

        interfaceJogo.atualizarDash(1);

        acumulador = 0;
        tempoJogo = 0;

        estado = 'jogar';

        interfaceJogo.mostrar(estado);

        console.log('NIVEL 2 - SELVA INICIADO!');
    }

    // =====================================
    // RECOMECAR NIVEL ATUAL
    // =====================================

    function recomecar() {

        if (nivelAtual === 2) {
            iniciarNivel2();
        } else {
            iniciar();
        }
    }

    // =====================================
    // PAUSAR
    // =====================================

    function pausar() {

        if (estado !== 'jogar') return;

        estado = 'pausa';
        acumulador = 0;

        interfaceJogo.mostrar(estado);
    }

    // =====================================
    // CONTINUAR
    // =====================================

    function continuar() {

        if (estado !== 'pausa') return;

        estado = 'jogar';
        acumulador = 0;

        interfaceJogo.mostrar(estado);
    }

    // =====================================
    // GAME OVER
    // =====================================

    function perder() {

        if (estado !== 'jogar') return;

        estado = 'derrota';
        acumulador = 0;

        interfaceChaves.mostrar(false);

        console.log(
            `GAME OVER - NIVEL ${nivelAtual}`
        );

        interfaceJogo.mostrar(estado);
    }

    // =====================================
    // VOLTAR AO MENU PRINCIPAL
    // =====================================

    function voltarMenu() {

        nivelAtual = 1;

        estado = 'menu';

        cena.background.setHex(
            COR_FUNDO_NIVEL_1
        );

        acumulador = 0;
        tempoJogo = 0;

        jogador.reiniciar();

        animacaoJogador.definirNivel(1);

        camera.position.x = 0;
        reiniciarDetecaoCamera();

        interfaceChaves.mostrar(false);
        interfaceFimNivel.esconder();

        interfaceJogo.mostrar(estado);
    }

    // =====================================
    // CREDITOS
    // =====================================

    function abrirCreditos() {

        estado = 'creditos';

        interfaceChaves.mostrar(false);

        interfaceJogo.mostrar(estado);
    }

    // =====================================
    // INTERFACE PRINCIPAL
    // =====================================

    const interfaceJogo = criarInterface({

        aoJogar: iniciar,

        aoContinuar: continuar,

        aoRecomecar: recomecar,

        aoMenu: voltarMenu,

        aoCreditos: abrirCreditos
    });

    // =====================================
    // INTERFACE FIM DE NIVEL
    // =====================================

    const interfaceFimNivel = criarInterfaceFimNivel({

        aoRecomecar: recomecar,

        aoMenu: voltarMenu
    });

    // =====================================
    // CONTROLOS
    // =====================================

    configurarControlos({

        aoSaltar() {

            if (estado === 'jogar') {

                jogador.saltar(
                    FORCA_SALTO,
                    obterVelocidadeAtual()
                );
            }
        },

        aoDash() {

            if (estado === 'jogar') {
                jogador.iniciarDash();
            }
        },

        aoEsc() {

            if (estado === 'jogar') {

                pausar();

            } else if (estado === 'pausa') {

                continuar();

            } else if (
                estado === 'creditos' ||
                estado === 'derrota' ||
                estado === 'portaFechada'
            ) {

                voltarMenu();
            }
        }
    });

    // =====================================
    // DETETAR COLISOES PERIGOSAS
    // =====================================

    function verificarColisoes() {

        eventos.drainCollisionEvents(
            (handleA, handleB, iniciou) => {

                if (!iniciou || estado !== 'jogar') {
                    return;
                }

                const handleJogador =
                    colisorJogador.handle;

                const atingiuPerigo =
                    (
                        handleA === handleJogador &&
                        sensoresPerigosos.has(handleB)
                    ) ||
                    (
                        handleB === handleJogador &&
                        sensoresPerigosos.has(handleA)
                    );

                if (atingiuPerigo) {
                    perder();
                }
            }
        );
    }

    // =====================================
    // ATIVAR NUCLEOS COM DASH
    // NIVEL 1
    // =====================================

    function verificarNucleosEnergia() {

        if (
            nivelAtual !== 1 ||
            !jogador.estaDashAtivo()
        ) {
            return;
        }

        const posicao =
            jogador.corpo.translation();

        for (let i = 0; i < nucleosEnergia.length; i++) {

            const nucleo = nucleosEnergia[i];

            if (nucleo.estaAtivo()) {
                continue;
            }

            const posicaoNucleo =
                nucleo.sensor.translation();

            const perto =
                Math.abs(
                    posicao.x - posicaoNucleo.x
                ) < DISTANCIA_NUCLEO_X &&
                Math.abs(
                    posicao.y - posicaoNucleo.y
                ) < DISTANCIA_NUCLEO_Y;

            if (!perto) continue;

            nucleo.ativar();

            plataformasDesbloqueaveis[i]?.ativar();

            chaves[i]?.mostrar();

            console.log(
                'NUCLEO ATIVADO - PLATAFORMA DESBLOQUEADA!'
            );
        }
    }

    // =====================================
    // RECOLHER AS TRES CHAVES
    // =====================================

    function verificarChaves() {

        if (nivelAtual !== 1) return;

        const posicao =
            jogador.corpo.translation();

        for (const chave of chaves) {

            if (!chave.estaDisponivel()) {
                continue;
            }

            const perto =
                Math.abs(
                    posicao.x - chave.posicao.x
                ) < DISTANCIA_CHAVE_X &&
                Math.abs(
                    posicao.y - chave.posicao.y
                ) < DISTANCIA_CHAVE_Y;

            if (!perto) continue;

            if (!chave.recolher()) continue;

            chavesRecolhidas++;

            interfaceChaves.atualizar(
                chavesRecolhidas
            );

            console.log(
                `CHAVE RECOLHIDA: ${chavesRecolhidas}/${TOTAL_CHAVES}`
            );

            if (
                chavesRecolhidas === TOTAL_CHAVES
            ) {

                portaFinal?.abrir();

                console.log(
                    'TRES CHAVES RECOLHIDAS - PORTA ABERTA!'
                );
            }
        }
    }

    // =====================================
    // VERIFICAR PORTA FINAL DO NIVEL 1
    // =====================================

    function verificarPortaFinal() {

        if (
            nivelAtual !== 1 ||
            estado !== 'jogar' ||
            !portaFinal
        ) {
            return;
        }

        const posicao =
            jogador.corpo.translation();

        if (
            posicao.x <
            portaFinal.posicao.x - 0.45
        ) {
            return;
        }

        if (
            chavesRecolhidas === TOTAL_CHAVES
        ) {

            portaFinal.abrir();

            console.log(
                'NIVEL 1 CONCLUIDO!'
            );

            iniciarNivel2();

            return;
        }

        estado = 'portaFechada';

        acumulador = 0;

        interfaceChaves.mostrar(false);

        interfaceJogo.mostrar(estado);

        interfaceFimNivel.mostrar({

            venceu: false,

            chaves: chavesRecolhidas,

            tempo: tempoJogo
        });
    }

    // =====================================
    // VERIFICAR SE A CAMARA ALCANCOU O JOGADOR
    // =====================================

    function verificarCameraAtingiuJogador() {

        const limiteCamera =
            camera.position.x + camera.left;

        const limiteJogador =
            jogador.grupo.position.x - MEIA_LARGURA_JOGADOR;

        if (limiteCamera >= limiteJogador) {

            console.log('A CAMARA ALCANCOU O JOGADOR!');

            perder();
        }
    }

    // =====================================
    // DETETAR QUEDA NO ABISMO
    // APENAS NIVEL 1
    // =====================================

    function verificarQuedaNoAbismo() {

        if (nivelAtual !== 1 || estado !== 'jogar') {
            return;
        }

        const posicao =
            jogador.corpo.translation();

        if (posicao.y < LIMITE_QUEDA_NIVEL_1) {

            console.log('CAIU NO ABISMO!');

            perder();
        }
    }

    // =====================================
    // ANIMAR PLATAFORMAS
    // =====================================

    function animarPlataformas(delta) {

        for (const plataforma of plataformas) {

            plataforma.atualizar?.(delta);
        }
    }

    // =====================================
    // ANIMAR CHAVES
    // =====================================

    function animarChaves(tempo) {

        if (nivelAtual !== 1) return;

        for (const chave of chaves) {

            chave.atualizar?.(tempo);
        }
    }

    // =====================================
    // CICLO PRINCIPAL
    // =====================================

    const relogio = new THREE.Clock();

    function animar() {

        const delta = Math.min(
            relogio.getDelta(),
            0.1
        );

        if (estado === 'jogar') {

            acumulador += delta;

            while (
                acumulador >= PASSO_FISICA &&
                estado === 'jogar'
            ) {

                const nivelAntesPasso = nivelAtual;

                // =====================================
                // ATUALIZAR JOGADOR
                // =====================================

                jogador.atualizarDash(
                    PASSO_FISICA
                );

                jogador.manterMovimento(
                    obterVelocidadeAtual()
                );

                // =====================================
                // ATUALIZAR PLATAFORMAS
                // =====================================

                animarPlataformas(
                    PASSO_FISICA
                );

                atualizarPlataformas();

                const posicaoAnterior = {
                    ...jogador.corpo.translation()
                };

                // =====================================
                // ATUALIZAR FISICA
                // =====================================

                mundo.step(eventos);

                corrigirAterragem(
                    posicaoAnterior
                );

                // =====================================
                // VERIFICAR QUEDA NO ABISMO
                // =====================================

                verificarQuedaNoAbismo();

                // =====================================
                // DETETAR MOVIMENTO PARA A CAMARA
                // =====================================

                if (estado === 'jogar') {
                    atualizarDetecaoCamera();
                }

                // =====================================
                // VERIFICAR COLISOES
                // =====================================

                verificarColisoes();

                // =====================================
                // VERIFICAR MECANICAS
                // =====================================

                if (estado === 'jogar') {

                    verificarNucleosEnergia();

                    verificarChaves();

                    verificarPortaFinal();
                }

                // =====================================
                // TRANSICAO OU GAME OVER
                // =====================================

                if (
                    estado !== 'jogar' ||
                    nivelAtual !== nivelAntesPasso
                ) {

                    acumulador = 0;
                    break;
                }

                // =====================================
                // ATUALIZAR TEMPO
                // =====================================

                acumulador -= PASSO_FISICA;

                tempoJogo += PASSO_FISICA;

                animarChaves(tempoJogo);
            }

            // =====================================
            // ATUALIZAR INTERFACE E CAMARA
            // =====================================

            if (estado === 'jogar') {

                interfaceJogo.atualizarDash(
                    jogador.obterProgressoDash()
                );

                jogador.atualizarImagem(
                    tempoJogo
                );

                if (jogadorBloqueado) {

                    // Jogador parado: a camara continua a avancar.
                    camera.position.x +=
                        obterVelocidadeAtual() * delta;

                } else {

                    // Movimento normal: acompanhar o jogador.
                    const posicaoAlvo =
                        jogador.grupo.position.x + 3;

                    camera.position.x = Math.max(
                        camera.position.x,
                        posicaoAlvo
                    );
                }

                // Verificar se a camara alcancou o jogador.
                verificarCameraAtingiuJogador();
            }
        }

        animacaoJogador.atualizar(
            delta,
            estado === 'jogar'
        );

        // Animar raios apenas durante o Nivel 1
        animacaoRaios.atualizar(
            delta,
            estado === 'jogar' && nivelAtual === 1
        );

        // Renderizar em todos os estados
        renderer.render(cena, camera);
    }

    renderer.setAnimationLoop(animar);
}
