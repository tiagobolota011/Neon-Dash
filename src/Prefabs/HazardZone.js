import * as THREE from 'three';
import RAPIER from '@dimforge/rapier2d-compat';

export function criarZonaPerigosa(
    cena,
    mundo,
    x,
    y = -3,
    largura = 2,
    alturaSensor = 0.35
) {

    const grupo = new THREE.Group();
    grupo.position.set(x, y, 0);
    cena.add(grupo);

    // =====================================
    // CONFIGURAR RAIOS
    // =====================================

    const alturaVisual = 1.45;

    // Mais densidade para evitar buracos visuais
    const quantidadeRaios = Math.max(
        4,
        Math.ceil(largura / 0.55)
    );

    // =====================================
    // CARREGAR IMAGEM
    // =====================================

    const carregador = new THREE.TextureLoader();

    carregador.load(
        '/raio-eletrico-transparente.png',

        (textura) => {

            textura.colorSpace = THREE.SRGBColorSpace;

            const materialBase = new THREE.MeshBasicMaterial({
                map: textura,
                transparent: true,
                depthWrite: false,
                side: THREE.DoubleSide,
                blending: THREE.AdditiveBlending,
                toneMapped: false
            });

            // =====================================
            // DISTRIBUIR RAIOS
            // =====================================

            const espacamento =
                largura / quantidadeRaios;

            // Fazer os raios sobreporem-se mais
            const larguraRaio = Math.min(
                1.7,
                espacamento * 2.25
            );

            const alturaRaio = larguraRaio * (360 / 420);

            // -------------------------------------
            // CAMADA 1
            // -------------------------------------

            for (let i = 0; i < quantidadeRaios; i++) {

                const posicaoX =
                    -largura / 2 +
                    espacamento * i +
                    espacamento / 2;

                const material = materialBase.clone();

                const raio = new THREE.Mesh(
                    new THREE.PlaneGeometry(
                        larguraRaio,
                        alturaRaio
                    ),
                    material
                );

                raio.position.set(
                    posicaoX,
                    alturaVisual / 2,
                    0.35
                );

                raio.scale.x = i % 2 === 0 ? 1 : -1;

                raio.rotation.z =
                    (i % 2 === 0 ? 1 : -1) * 0.08;

                grupo.add(raio);
            }

            // -------------------------------------
            // CAMADA 2
            // Camada adicional ligeiramente
            // deslocada para tapar buracos
            // -------------------------------------

            for (let i = 0; i < quantidadeRaios - 1; i++) {

                const posicaoX =
                    -largura / 2 +
                    espacamento * i +
                    espacamento;

                const material = materialBase.clone();

                const raio = new THREE.Mesh(
                    new THREE.PlaneGeometry(
                        larguraRaio * 0.92,
                        alturaRaio * 0.95
                    ),
                    material
                );

                raio.position.set(
                    posicaoX,
                    alturaVisual / 2 + 0.03,
                    0.34
                );

                raio.scale.x = i % 2 === 0 ? -1 : 1;

                raio.rotation.z =
                    (i % 2 === 0 ? -1 : 1) * 0.05;

                grupo.add(raio);
            }
        },

        undefined,

        (erro) => {
            console.error(
                'Erro ao carregar a imagem dos raios:',
                erro
            );
        }
    );

    // =====================================
    // SENSOR DE COLISAO
    // =====================================

    const corpo = mundo.createRigidBody(
        RAPIER.RigidBodyDesc.fixed()
            .setTranslation(
                x,
                y + alturaVisual / 2
            )
    );

    const sensor = mundo.createCollider(
        RAPIER.ColliderDesc.cuboid(
            largura / 2,
            alturaVisual / 2
        )
            .setSensor(true)
            .setActiveEvents(
                RAPIER.ActiveEvents.COLLISION_EVENTS
            ),
        corpo
    );

    return {
        grupo,
        sensor
    };
}