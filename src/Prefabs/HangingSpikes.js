
import * as THREE from 'three';
import RAPIER from '@dimforge/rapier2d-compat';

// Criar um espinho virado para baixo
export function criarEspinhoSuspenso(
    cena,
    mundo,
    x,
    y,
    largura = 0.7,
    altura = 0.7
) {

    // =====================================
    // GRUPO VISUAL
    // =====================================

    const grupo = new THREE.Group();
    grupo.position.set(x, y, 0.4);
    cena.add(grupo);

    // =====================================
    // FORMA TRIANGULAR
    // =====================================

    const forma = new THREE.Shape();

    forma.moveTo(-largura / 2, 0);
    forma.lineTo(largura / 2, 0);
    forma.lineTo(0, -altura);
    forma.closePath();

    const geometria = new THREE.ShapeGeometry(forma);

    // =====================================
    // BRILHO EXTERIOR
    // =====================================

    const brilho = new THREE.Mesh(
        geometria,
        new THREE.MeshBasicMaterial({
            color: 0xff00ff,
            transparent: true,
            opacity: 0.3,
            side: THREE.DoubleSide,
            depthWrite: false
        })
    );

    brilho.scale.set(1.3, 1.15, 1);
    grupo.add(brilho);

    // =====================================
    // ESPINHO PRINCIPAL
    // =====================================

    const espinho = new THREE.Mesh(
        geometria,
        new THREE.MeshBasicMaterial({
            color: 0x7926b9,
            side: THREE.DoubleSide
        })
    );

    espinho.position.z = 0.02;
    grupo.add(espinho);

    // =====================================
    // CONTORNO NEON
    // =====================================

    const contorno = new THREE.LineSegments(
        new THREE.EdgesGeometry(geometria),
        new THREE.LineBasicMaterial({
            color: 0xff35ff
        })
    );

    contorno.position.z = 0.04;
    grupo.add(contorno);

    // =====================================
    // SENSOR DE COLISAO
    // =====================================

    const corpo = mundo.createRigidBody(
        RAPIER.RigidBodyDesc.fixed()
            .setTranslation(
                x,
                y - altura / 2
            )
    );

    const sensor = mundo.createCollider(
        RAPIER.ColliderDesc.cuboid(
            largura * 0.3,
            altura * 0.45
        )
            .setSensor(true)
            .setActiveEvents(
                RAPIER.ActiveEvents.COLLISION_EVENTS
            ),
        corpo
    );

    return {
        grupo,
        espinho,
        sensor
    };
}
