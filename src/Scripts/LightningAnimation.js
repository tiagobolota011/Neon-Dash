
import * as THREE from 'three';

// =====================================
// ANIMACAO DOS RAIOS ELETRICOS
// NIVEL 1 - NEONDASH
// =====================================

export function criarAnimacaoRaios(cena) {

    const raios = [];
    const registados = new WeakSet();

    let tempo = 0;
    let proximaPesquisa = 0;

    // =====================================
    // ENCONTRAR AS IMAGENS DOS RAIOS
    // =====================================

    function encontrarRaios() {

        cena.traverse((objeto) => {

            if (!objeto.isMesh && !objeto.isSprite) {
                return;
            }

            if (registados.has(objeto)) {
                return;
            }

            const material = objeto.material;

            if (!material || Array.isArray(material)) {
                return;
            }

            const imagem = material.map?.image;

            const caminho =
                imagem?.currentSrc ||
                imagem?.src ||
                '';

            // Identificar a imagem existente
            if (!caminho.includes('raio-eletrico')) {
                return;
            }

            registados.add(objeto);

            // Material independente para cada raio
            objeto.material = material.clone();
            objeto.material.transparent = true;
            objeto.material.depthWrite = false;

            // Criar uma pequena descarga adicional
            const geometria = new THREE.BufferGeometry();

            const posicoes = new Float32Array(7 * 3);

            geometria.setAttribute(
                'position',
                new THREE.BufferAttribute(posicoes, 3)
            );

            const descarga = new THREE.Line(
                geometria,
                new THREE.LineBasicMaterial({
                    color: 0xb7ecff,
                    transparent: true,
                    opacity: 0,
                    depthWrite: false
                })
            );

            cena.add(descarga);

            raios.push({
                objeto,
                descarga,

                x: objeto.position.x,
                y: objeto.position.y,

                escalaX: objeto.scale.x,
                escalaY: objeto.scale.y,

                opacidade: material.opacity,

                fase: raios.length * 1.87
            });
        });
    }

    // =====================================
    // ANIMAR CADA RAIO
    // =====================================

    function animarRaio(raio) {

        const {
            objeto,
            descarga,
            fase
        } = raio;

        // Movimento independente
        const oscilacao =
            Math.sin(tempo * 17 + fase);

        const vibracao =
            Math.sin(tempo * 31 + fase * 2);

        // =====================================
        // TREMER LIGEIRAMENTE
        // =====================================

        objeto.position.x =
            raio.x + oscilacao * 0.025;

        objeto.position.y =
            raio.y + vibracao * 0.045;

        // =====================================
        // VARIAR A ALTURA DO RAIO
        // =====================================

        objeto.scale.y =
            raio.escalaY *
            (0.90 + Math.abs(oscilacao) * 0.16);

        // Manter a largura original
        objeto.scale.x = raio.escalaX;

        // =====================================
        // EFEITO DE PISCAR
        // =====================================

        const pulso =
            0.70 +
            0.20 * Math.sin(tempo * 23 + fase) +
            0.10 * Math.sin(tempo * 47 + fase);

        objeto.material.opacity =
            THREE.MathUtils.clamp(
                raio.opacidade * pulso,
                0.25,
                1
            );

        // =====================================
        // DESCARGAS ELETRICAS EXTRA
        // =====================================

        objeto.updateWorldMatrix(true, false);

        const centro = new THREE.Vector3();

        objeto.getWorldPosition(centro);

        const escalaGlobal = new THREE.Vector3();

        objeto.getWorldScale(escalaGlobal);

        const alturaObjeto = objeto.isSprite
            ? escalaGlobal.y
            : (
                objeto.geometry?.parameters?.height || 1
            ) * escalaGlobal.y;

        const altura = THREE.MathUtils.clamp(
            Math.abs(alturaObjeto) * 0.6,
            0.22,
            0.95
        );

        const atributo =
            descarga.geometry.getAttribute('position');

        for (let i = 0; i < 7; i++) {

            const progresso = i / 6;

            const desvio =
                Math.sin(
                    tempo * 35 +
                    i * 2.8 +
                    fase
                ) * 0.10;

            atributo.setXYZ(
                i,
                centro.x + desvio,
                centro.y +
                    altura * (0.5 - progresso),
                centro.z + 0.1
            );
        }

        atributo.needsUpdate = true;

        // As descargas aparecem por instantes
        const intensidade = Math.max(
            0,
            Math.sin(tempo * 13 + fase)
        );

        descarga.material.opacity =
            intensidade > 0.72
                ? (intensidade - 0.72) * 1.8
                : 0;
    }

    // =====================================
    // ATUALIZAR
    // =====================================

    function atualizar(delta, ativo = true) {

        // Procurar novas texturas que
        // tenham terminado de carregar
        proximaPesquisa -= delta;

        if (proximaPesquisa <= 0) {

            encontrarRaios();

            proximaPesquisa = 0.5;
        }

        if (!ativo) {
            return;
        }

        tempo += Math.min(delta, 0.05);

        for (const raio of raios) {

            animarRaio(raio);
        }
    }

    return {
        atualizar
    };
}
