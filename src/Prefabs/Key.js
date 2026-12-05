
import * as THREE from 'three';

export function criarChave(cena, x, y) {

    const grupo = new THREE.Group();
    grupo.position.set(x, y, 0.7);
    cena.add(grupo);

    const material = new THREE.MeshBasicMaterial({
        color: 0xffd700,
        side: THREE.DoubleSide
    });

    // Aro da chave
    const aro = new THREE.Mesh(
        new THREE.RingGeometry(0.12, 0.21, 24),
        material
    );

    aro.position.set(-0.2, 0.08, 0.02);
    grupo.add(aro);

    // Haste da chave
    const haste = new THREE.Mesh(
        new THREE.PlaneGeometry(0.45, 0.11),
        material
    );

    haste.position.set(0.13, 0.08, 0.02);
    grupo.add(haste);

    // Dentes da chave
    for (const posX of [0.22, 0.38]) {

        const dente = new THREE.Mesh(
            new THREE.PlaneGeometry(0.09, 0.16),
            material
        );

        dente.position.set(posX, -0.025, 0.02);
        grupo.add(dente);
    }

    // Halo luminoso
    const halo = new THREE.Mesh(
        new THREE.RingGeometry(0.34, 0.37, 32),
        new THREE.MeshBasicMaterial({
            color: 0xffe066,
            transparent: true,
            opacity: 0.4,
            side: THREE.DoubleSide
        })
    );

    halo.position.z = -0.02;
    grupo.add(halo);

    let visivel = false;
    let recolhida = false;

    grupo.visible = false;

    function mostrar() {
        if (recolhida) return;

        visivel = true;
        grupo.visible = true;
    }

    function recolher() {

        if (!visivel || recolhida) {
            return false;
        }

        recolhida = true;
        visivel = false;
        grupo.visible = false;

        return true;
    }

    function estaDisponivel() {
        return visivel && !recolhida;
    }

    function atualizar(tempo) {

        if (!estaDisponivel()) return;

        // Flutuar suavemente
        grupo.position.y =
            y + Math.sin(tempo * 3) * 0.1;

        // Pequena oscilacao da chave
        grupo.rotation.z =
            Math.sin(tempo * 2) * 0.08;
    }

    function reiniciar() {

        recolhida = false;
        visivel = false;

        grupo.visible = false;
        grupo.position.y = y;
        grupo.rotation.z = 0;
    }

    return {
        grupo,
        posicao: { x, y },
        mostrar,
        recolher,
        estaDisponivel,
        atualizar,
        reiniciar
    };
}
