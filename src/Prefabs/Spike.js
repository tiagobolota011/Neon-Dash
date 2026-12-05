
import * as THREE from 'three';
import RAPIER from '@dimforge/rapier2d-compat';

// Criar um espinho Neon
export function criarEspinho(cena, x, mundo = null) {

    const largura = 0.9;
    const altura = 0.9;

    // Geometria triangular
    const geometria = new THREE.BufferGeometry();

    const vertices = new Float32Array([
        -largura / 2, 0, 0,
         largura / 2, 0, 0,
         0, altura, 0
    ]);

    geometria.setAttribute(
        'position',
        new THREE.BufferAttribute(vertices, 3)
    );

    // Material rosa
    const material = new THREE.MeshBasicMaterial({
        color: 0x9d00ff,
        side: THREE.DoubleSide
    });

    const espinho = new THREE.Mesh(geometria, material);
    espinho.position.set(x, -3, 0.3);
    cena.add(espinho);

    // Contorno luminoso
    const contorno = new THREE.LineLoop(
        new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(-largura / 2, 0, 0),
            new THREE.Vector3(largura / 2, 0, 0),
            new THREE.Vector3(0, altura, 0)
        ]),
        new THREE.LineBasicMaterial({
            color: 0xff00ff
        })
    );

    contorno.position.set(x, -3, 0.35);
    cena.add(contorno);

    // =====================================
    // SENSOR DE COLISAO RAPIER
    // =====================================

    let sensor = null;

    if (mundo) {

        // Corpo fixo do espinho
        const corpo = mundo.createRigidBody(
            RAPIER.RigidBodyDesc.fixed()
                .setTranslation(x, -2.6)
        );

        // Sensor para detetar o jogador
        sensor = mundo.createCollider(
            RAPIER.ColliderDesc.cuboid(0.27, 0.38)
                .setSensor(true)
                .setActiveEvents(
                    RAPIER.ActiveEvents.COLLISION_EVENTS
                ),
            corpo
        );
    }

    return { espinho, contorno, sensor };
}
