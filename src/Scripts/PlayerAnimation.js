
import * as THREE from 'three';

// =====================================
// ANIMACOES DO PERSONAGEM
// NIVEL 1 - NEON
// NIVEL 2 - SELVA
// =====================================

export function criarAnimacaoJogador(jogador, cena) {

    const carregador = new THREE.TextureLoader();

    // CONFIGURACOES VISUAIS

    const ESCALA_NIVEL_2 = 1.12;
    const AJUSTE_ALTURA_NIVEL_2 = -0.055;

    const TEMPO_FRAME_CORRIDA = 0.095;

    // CARREGAR FRAMES

    function carregarFrames(nomes) {

        const frames = new Array(nomes.length).fill(null);

        nomes.forEach((nome, indice) => {

            carregador.load(
                `/${nome}.png`,

                (textura) => {

                    textura.magFilter = THREE.NearestFilter;
                    textura.minFilter = THREE.NearestFilter;
                    textura.colorSpace = THREE.SRGBColorSpace;
                    textura.generateMipmaps = false;

                    frames[indice] = textura;
                },

                undefined,

                (erro) => {

                    console.error(
                        `Erro ao carregar ${nome}.png`,
                        erro
                    );
                }
            );
        });

        return frames;
    }

    // ANIMACOES DO NIVEL 1

    const animacoesNivel1 = {

        corrida: carregarFrames([
            'run1',
            'run2',
            'run3'
        ]),

        salto: carregarFrames([
            'jump1',
            'jump2',
            'jump3'
        ]),

        dash: carregarFrames([
            'dash1',
            'dash2',
            'dash3'
        ])
    };

    // ANIMACOES DO NIVEL 2 - SELVA

    const animacoesNivel2 = {

        parado: carregarFrames([
            'selva_idle1',
            'selva_idle2',
            'selva_idle3',
            'selva_idle4'
        ]),

        corrida: carregarFrames([
            'selva_run1',
            'selva_run2',
            'selva_run3',
            'selva_run4'
        ]),

        salto: carregarFrames([
            'selva_jump1',
            'selva_jump2',
            'selva_jump3'
        ]),

        dash: carregarFrames([
            'selva_dash1',
            'selva_dash2',
            'selva_dash3'
        ])
    };

    // ESTADO DO PERSONAGEM

    let nivelAtual = 1;

    let sprite = null;
    let texturaOriginal = null;
    let escalaOriginal = null;
    let posicaoOriginalY = 0;

    // TEMPOS DAS ANIMACOES

    let tempoCorrida = 0;
    let tempoParado = 0;
    let tempoDash = 0;
    let tempoRasto = 0;
    let tempoEstavel = 0;

    let emSalto = false;

    const rastos = [];

    // LOCALIZAR O SPRITE DO JOGADOR

    function encontrarSprite() {

        if (sprite) return true;

        jogador.grupo.traverse((objeto) => {

            if (sprite) return;

            if (!objeto.isSprite) return;
            if (!objeto.material?.map) return;

            if (
                objeto.name === 'personagemPrincipal' ||
                objeto.material.opacity >= 0.6
            ) {

                sprite = objeto;

                texturaOriginal = objeto.material.map;

                escalaOriginal = objeto.scale.clone();

                posicaoOriginalY = objeto.position.y;
            }
        });

        return sprite !== null;
    }

    // TROCAR TEXTURA

    function mostrarTextura(textura) {

        if (!sprite || !textura) return;

        if (sprite.material.map !== textura) {

            sprite.material.map = textura;
            sprite.material.needsUpdate = true;
        }
    }

    // MOSTRAR FRAME

    function mostrarFrame(frames, indice = 0) {

        const alternativa = nivelAtual === 2
            ? animacoesNivel2.parado[0] || texturaOriginal
            : texturaOriginal;

        mostrarTextura(
            frames?.[indice] || alternativa
        );
    }

    // AJUSTAR TAMANHO DO PERSONAGEM

    function formaNormal() {

        if (!sprite || !escalaOriginal) return;

        sprite.scale.copy(escalaOriginal);

        sprite.position.y = posicaoOriginalY;

        if (nivelAtual === 2) {

            sprite.scale.multiplyScalar(
                ESCALA_NIVEL_2
            );

            sprite.position.y +=
                AJUSTE_ALTURA_NIVEL_2;
        }
    }

    // PERSONAGEM PARADO

    function roupaParada() {

        if (nivelAtual === 2) {

            mostrarFrame(
                animacoesNivel2.parado,
                0
            );

        } else {

            mostrarTextura(texturaOriginal);
        }

        formaNormal();
    }

    // CRIAR RASTO DO DASH

    function criarRasto() {

        if (!sprite) return;

        sprite.updateWorldMatrix(true, false);

        const copia = sprite.clone();

        copia.material = sprite.material.clone();

        copia.material.transparent = true;
        copia.material.opacity = 0.36;
        copia.material.depthWrite = false;

        sprite.getWorldPosition(
            copia.position
        );

        sprite.getWorldQuaternion(
            copia.quaternion
        );

        sprite.getWorldScale(
            copia.scale
        );

        copia.position.x -= 0.15;
        copia.position.z -= 0.02;

        cena.add(copia);

        rastos.push({
            objeto: copia,
            idade: 0,
            duracao: 0.23
        });
    }

    // ATUALIZAR RASTOS

    function atualizarRastos(delta) {

        for (
            let i = rastos.length - 1;
            i >= 0;
            i--
        ) {

            const rasto = rastos[i];

            rasto.idade += delta;

            const progresso = Math.min(
                1,
                rasto.idade / rasto.duracao
            );

            rasto.objeto.material.opacity =
                0.36 * (1 - progresso);

            if (progresso >= 1) {

                cena.remove(rasto.objeto);

                rasto.objeto.material.dispose();

                rastos.splice(i, 1);
            }
        }
    }

    // LIMPAR RASTOS

    function limparRastos() {

        for (const rasto of rastos) {

            cena.remove(rasto.objeto);

            rasto.objeto.material.dispose();
        }

        rastos.length = 0;
    }

    // REINICIAR ANIMACOES

    function reiniciar() {

        tempoCorrida = 0;
        tempoParado = 0;
        tempoDash = 0;
        tempoRasto = 0;
        tempoEstavel = 0;

        emSalto = false;

        limparRastos();

        if (encontrarSprite()) {

            roupaParada();
        }
    }

    // MUDAR DE NIVEL / ROUPA

    function definirNivel(novoNivel) {

        nivelAtual = novoNivel === 2 ? 2 : 1;

        reiniciar();

        if (nivelAtual === 2) {

            console.log(
                'Personagem equipado com fato da selva!'
            );

        } else {

            console.log(
                'Personagem equipado com fato original!'
            );
        }
    }

    // ATUALIZAR ANIMACOES

    function atualizar(delta, estaAJogar = true) {

        if (!encontrarSprite()) return;

        delta = Math.min(
            Math.max(delta, 0),
            0.05
        );

        atualizarRastos(delta);

        const animacoes = nivelAtual === 2
            ? animacoesNivel2
            : animacoesNivel1;

        // JOGO EM PAUSA OU MENU

        if (!estaAJogar) {

            roupaParada();

            return;
        }

        const velocidade =
            jogador.corpo.linvel();

        // 1. ANIMACAO DO DASH

        if (jogador.estaDashAtivo()) {

            tempoDash += delta;

            let indice;

            if (tempoDash < 0.055) {

                indice = 0;

            } else if (tempoDash < 0.145) {

                indice = 1;

            } else {

                indice = 2;
            }

            mostrarFrame(
                animacoes.dash,
                indice
            );

            const tamanho = nivelAtual === 2
                ? ESCALA_NIVEL_2
                : 1;

            sprite.scale.set(
                escalaOriginal.x * 1.08 * tamanho,
                escalaOriginal.y * 0.96 * tamanho,
                escalaOriginal.z
            );

            sprite.position.y =
                posicaoOriginalY +
                0.02 +
                (
                    nivelAtual === 2
                        ? AJUSTE_ALTURA_NIVEL_2
                        : 0
                );

            // RASTO DO DASH

            tempoRasto += delta;

            if (tempoRasto >= 0.035) {

                criarRasto();

                tempoRasto = 0;
            }

            return;
        }

        tempoDash = 0;
        tempoRasto = 0;

        // 2. DETETAR SALTO

        if (Math.abs(velocidade.y) > 0.85) {

            emSalto = true;

            tempoEstavel = 0;

        } else if (emSalto) {

            tempoEstavel += delta;

            // Evitar confundir o ponto mais alto
            // do salto com uma aterragem

            if (tempoEstavel >= 0.11) {

                emSalto = false;
                tempoEstavel = 0;
            }
        }

        // 3. ANIMACAO DE SALTO

        if (emSalto) {

            let indice;

            if (velocidade.y > 4) {

                indice = 0;

            } else if (velocidade.y > -2) {

                indice = 1;

            } else {

                indice = 2;
            }

            mostrarFrame(
                animacoes.salto,
                indice
            );

            formaNormal();

            return;
        }

        // 4. ANIMACAO DE CORRIDA

        if (Math.abs(velocidade.x) > 0.5) {

            const ritmo = THREE.MathUtils.clamp(
                Math.abs(velocidade.x) / 5,
                0.8,
                1.4
            );

            tempoCorrida += delta * ritmo;

            const sequencia = nivelAtual === 2
                ? [0, 1, 2, 3]
                : [0, 1, 2, 1];

            const indice = sequencia[
                Math.floor(
                    tempoCorrida /
                    TEMPO_FRAME_CORRIDA
                ) % sequencia.length
            ];

            mostrarFrame(
                animacoes.corrida,
                indice
            );

            formaNormal();

            sprite.position.y +=
                0.02 *
                Math.abs(
                    Math.sin(tempoCorrida * 32)
                );

            return;
        }

        // 5. PERSONAGEM PARADO

        formaNormal();

        if (nivelAtual === 2) {

            tempoParado += delta;

            const indice = Math.floor(
                tempoParado / 0.2
            ) % animacoesNivel2.parado.length;

            mostrarFrame(
                animacoesNivel2.parado,
                indice
            );

        } else {

            mostrarTextura(
                texturaOriginal
            );
        }
    }

    // DEVOLVER SISTEMA DE ANIMACAO

    return {
        atualizar,
        reiniciar,
        definirNivel
    };
}
