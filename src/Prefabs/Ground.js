import * as THREE from 'three';
import RAPIER from '@dimforge/rapier2d-compat';

export const ALTURA_SUPERFICIE_CHAO = -3;

const SEGMENTOS_CHAO = [
    [-200, 52],
    [73, 92],
    [124, 148],
    [173, 240]
];

export function criarChao(cena, mundo) {
    const geometriaDecoracao = new THREE.PlaneGeometry(0.025, 0.9);
    const materialDecoracao = new THREE.MeshBasicMaterial({ color: 0x7138bb });

    for (const [inicio, fim] of SEGMENTOS_CHAO) {
        const largura = fim - inicio;
        const centroX = (inicio + fim) / 2;

        const chao = new THREE.Mesh(
            new THREE.PlaneGeometry(largura, 1),
            new THREE.MeshBasicMaterial({ color: 0x172342 })
        );
        chao.position.set(centroX, -3.5, 0);
        cena.add(chao);

        const linha = new THREE.Mesh(
            new THREE.PlaneGeometry(largura, 0.08),
            new THREE.MeshBasicMaterial({ color: 0x00ffff })
        );
        linha.position.set(centroX, ALTURA_SUPERFICIE_CHAO, 0.1);
        cena.add(linha);

        for (let x = inicio + 0.75; x <= fim - 0.75; x += 1.5) {
            const decoracao = new THREE.Mesh(
                geometriaDecoracao,
                materialDecoracao
            );
            decoracao.position.set(x, -3.5, 0.1);
            cena.add(decoracao);
        }

        const corpoChao = mundo.createRigidBody(
            RAPIER.RigidBodyDesc.fixed().setTranslation(centroX, -3.5)
        );

        mundo.createCollider(
            RAPIER.ColliderDesc.cuboid(largura / 2, 0.5).setFriction(0),
            corpoChao
        );
    }
}
