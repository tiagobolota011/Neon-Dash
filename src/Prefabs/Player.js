
import * as THREE from 'three';
import RAPIER from '@dimforge/rapier2d-compat';

import { ALTURA_SUPERFICIE_CHAO } from './Ground.js';

// =====================================
// CONFIGURACOES
// =====================================

const X_INICIAL = -3;

const MEIA_ALTURA_COLISOR = 0.68;
const MEIA_LARGURA_COLISOR = 0.35;

const DURACAO_DASH = 0.2;
const RECARGA_DASH = 1;
const VELOCIDADE_DASH = 12;

const DURACAO_ANIMACAO_MORTE = 1.15;

// =====================================
// CRIAR JOGADOR
// =====================================

export function criarJogador(cena, mundo) {

    const grupo = new THREE.Group();
    cena.add(grupo);

    // =====================================
    // EFEITO VISUAL DO DASH
    // =====================================

    const efeitoDash = new THREE.Group();

    efeitoDash.position.set(0, 0.7, 0.01);
    efeitoDash.visible = false;

    grupo.add(efeitoDash);

    const materialRasto = new THREE.MeshBasicMaterial({
        color: 0x00ffff,
        transparent: true,
        opacity: 0.75,
        depthWrite: false
    });

    for (let i = 0; i < 4; i++) {

        const rasto = new THREE.Mesh(
            new THREE.PlaneGeometry(
                0.8 - i * 0.12,
                0.045
            ),
            materialRasto
        );

        rasto.position.set(
            -0.55 - i * 0.18,
            (i - 1.5) * 0.09,
            0
        );

        rasto.rotation.z =
            i % 2 === 0 ? 0.08 : -0.08;

        efeitoDash.add(rasto);
    }

    // =====================================
    // IMAGEM DO PERSONAGEM
    // =====================================

    const carregador = new THREE.TextureLoader();

    let personagem = null;

    carregador.load(
        '/personagem-neon.png',

        (textura) => {

            textura.magFilter = THREE.NearestFilter;
            textura.minFilter = THREE.NearestFilter;
            textura.colorSpace = THREE.SRGBColorSpace;

            personagem = new THREE.Sprite(
                new THREE.SpriteMaterial({
                    map: textura,
                    transparent: true,
                    opacity: 1,
                    depthWrite: false
                })
            );

            personagem.name = 'personagemPrincipal';

            personagem.scale.set(1.25, 1.4, 1);
            personagem.position.set(0, 0.7, 0.02);

            grupo.add(personagem);

            console.log('Personagem carregado com sucesso!');
        },

        undefined,

        (erro) => {
            console.error('Erro ao carregar personagem:', erro);
        }
    );

    // =====================================
    // CORPO FISICO
    // =====================================

    const posicaoInicialY =
        ALTURA_SUPERFICIE_CHAO + MEIA_ALTURA_COLISOR;

    const corpo = mundo.createRigidBody(
        RAPIER.RigidBodyDesc.dynamic()
            .setTranslation(X_INICIAL, posicaoInicialY)
            .lockRotations()
            .setCcdEnabled(true)
    );

    const colisor = mundo.createCollider(
        RAPIER.ColliderDesc.cuboid(
            MEIA_LARGURA_COLISOR,
            MEIA_ALTURA_COLISOR
        ).setFriction(0),
        corpo
    );

    // =====================================
    // ESTADO DO DASH
    // =====================================

    let dashAtivo = false;
    let tempoRestanteDash = 0;
    let recargaRestanteDash = 0;

    // =====================================
    // ESTADO DA MORTE
    // =====================================

    let morteAtiva = false;
    let tempoMorte = 0;

    let posicaoMorteX = 0;
    let posicaoMorteY = 0;

    // =====================================
    // INICIAR DASH
    // =====================================

    function iniciarDash() {

        if (
            morteAtiva ||
            dashAtivo ||
            recargaRestanteDash > 0
        ) {
            return false;
        }

        dashAtivo = true;

        tempoRestanteDash = DURACAO_DASH;
        recargaRestanteDash = RECARGA_DASH;

        efeitoDash.visible = true;

        return true;
    }

    // =====================================
    // ATUALIZAR DASH
    // =====================================

    function atualizarDash(delta) {

        if (morteAtiva) return;

        if (recargaRestanteDash > 0) {

            recargaRestanteDash = Math.max(
                0,
                recargaRestanteDash - delta
            );
        }

        if (dashAtivo) {

            tempoRestanteDash -= delta;

            if (tempoRestanteDash <= 0) {

                tempoRestanteDash = 0;
                dashAtivo = false;

                efeitoDash.visible = false;
            }
        }
    }

    // =====================================
    // PROGRESSO DO DASH
    // =====================================

    function obterProgressoDash() {

        return Math.max(
            0,
            Math.min(
                1,
                1 - recargaRestanteDash / RECARGA_DASH
            )
        );
    }

    function estaDashAtivo() {
        return dashAtivo;
    }

    // =====================================
    // INICIAR MORTE
    // =====================================

    function iniciarMorte() {

        if (morteAtiva) return false;

        morteAtiva = true;
        tempoMorte = 0;

        const posicao = corpo.translation();

        grupo.position.set(
            posicao.x,
            posicao.y - MEIA_ALTURA_COLISOR,
            0.5
        );

        posicaoMorteX = grupo.position.x;
        posicaoMorteY = grupo.position.y;

        // Cancelar Dash
        dashAtivo = false;
        tempoRestanteDash = 0;
        recargaRestanteDash = 0;

        efeitoDash.visible = false;

        // Parar o corpo fisico
        corpo.setLinvel({ x: 0, y: 0 }, true);
        corpo.setAngvel(0, true);
        corpo.setGravityScale(0, true);

        // Preparar sprite
        if (personagem) {

            personagem.material.opacity = 1;
            personagem.material.color.setHex(0xff4b68);

            personagem.rotation.z = 0;
        }

        return true;
    }

    // =====================================
    // ATUALIZAR ANIMACAO DE MORTE
    // =====================================

    function atualizarMorte(delta) {

        if (!morteAtiva) return false;

        tempoMorte = Math.min(
            DURACAO_ANIMACAO_MORTE,
            tempoMorte + Math.min(delta, 0.05)
        );

        const progresso = Math.min(
            1,
            tempoMorte / DURACAO_ANIMACAO_MORTE
        );

        // Pequeno recuo do personagem
        const impulso = Math.sin(progresso * Math.PI);

        grupo.position.x =
            posicaoMorteX +
            Math.sin(progresso * 18) * 0.035 * (1 - progresso);

        grupo.position.y =
            posicaoMorteY + impulso * 0.2;

        // Inclinar o personagem
        grupo.rotation.z = -0.85 * progresso;

        // Encolher progressivamente
        const escala = 1 - progresso * 0.45;

        grupo.scale.set(escala, escala, 1);

        if (personagem) {

            // Desaparecer gradualmente
            const inicioDesaparecimento = 0.25;

            const opacidade = progresso <= inicioDesaparecimento
                ? 1
                : 1 - (
                    (progresso - inicioDesaparecimento) /
                    (1 - inicioDesaparecimento)
                );

            personagem.material.opacity = Math.max(
                0,
                opacidade
            );

            // Passar gradualmente do vermelho para branco
            personagem.material.color.setRGB(
                1,
                0.25 + 0.75 * progresso,
                0.25 + 0.75 * progresso
            );

            personagem.rotation.z = -0.25 * progresso;
        }

        return tempoMorte >= DURACAO_ANIMACAO_MORTE;
    }

    function estaMorrendo() {
        return morteAtiva;
    }

    // =====================================
    // REINICIAR JOGADOR
    // =====================================

    function reiniciar() {

        corpo.setTranslation(
            {
                x: X_INICIAL,
                y: posicaoInicialY
            },
            true
        );

        corpo.setLinvel(
            {
                x: 0,
                y: 0
            },
            true
        );

        corpo.setAngvel(0, true);
        corpo.setGravityScale(1, true);

        grupo.position.set(
            X_INICIAL,
            ALTURA_SUPERFICIE_CHAO,
            0.5
        );

        grupo.rotation.set(0, 0, 0);
        grupo.scale.set(1, 1, 1);

        // Reiniciar Dash
        dashAtivo = false;
        tempoRestanteDash = 0;
        recargaRestanteDash = 0;

        efeitoDash.visible = false;

        // Reiniciar morte
        morteAtiva = false;
        tempoMorte = 0;

        if (personagem) {

            personagem.material.opacity = 1;
            personagem.material.color.setHex(0xffffff);

            personagem.rotation.set(0, 0, 0);
        }
    }

    // =====================================
    // MOVIMENTO AUTOMATICO
    // =====================================

    function manterMovimento(velocidade) {

        if (morteAtiva) return;

        const velocidadeAtual = corpo.linvel();

        const velocidadeHorizontal = dashAtivo
            ? VELOCIDADE_DASH
            : velocidade;

        corpo.setLinvel(
            {
                x: velocidadeHorizontal,
                y: velocidadeAtual.y
            },
            true
        );
    }

    // =====================================
    // DETETAR CHAO OU PLATAFORMA
    // =====================================

    function estaNoChao() {

        if (morteAtiva) return false;

        const posicao = corpo.translation();
        const velocidade = corpo.linvel();

        if (Math.abs(velocidade.y) > 0.4) {
            return false;
        }

        const raio = new RAPIER.Ray(
            {
                x: posicao.x,
                y: posicao.y - MEIA_ALTURA_COLISOR + 0.1
            },
            {
                x: 0,
                y: -1
            }
        );

        const resultado = mundo.castRay(
            raio,
            0.2,
            true,
            RAPIER.QueryFilterFlags.EXCLUDE_SENSORS,
            undefined,
            colisor
        );

        return resultado !== null;
    }

    // =====================================
    // SALTAR
    // =====================================

    function saltar(forcaSalto, velocidadeHorizontal) {

        if (morteAtiva || !estaNoChao()) {
            return;
        }

        corpo.setLinvel(
            {
                x: dashAtivo
                    ? VELOCIDADE_DASH
                    : velocidadeHorizontal,

                y: forcaSalto
            },
            true
        );
    }

    // =====================================
    // ATUALIZAR IMAGEM
    // =====================================

    function atualizarImagem() {

        if (morteAtiva) return;

        const posicao = corpo.translation();

        grupo.position.set(
            posicao.x,
            posicao.y - MEIA_ALTURA_COLISOR,
            0.5
        );

        grupo.scale.set(1, 1, 1);
    }

    // =====================================
    // INICIALIZAR
    // =====================================

    reiniciar();

    return {
        grupo,
        corpo,
        reiniciar,
        manterMovimento,
        saltar,
        atualizarImagem,
        iniciarDash,
        atualizarDash,
        obterProgressoDash,
        estaDashAtivo,
        iniciarMorte,
        atualizarMorte,
        estaMorrendo
    };
}
