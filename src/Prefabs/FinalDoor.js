
import * as THREE from 'three';

export function criarPortaFinal(cena, x, y = -3) {

    const grupo = new THREE.Group();

    grupo.position.set(x, y, 0.4);
    cena.add(grupo);

    // =====================================
    // CORES
    // =====================================

    const COR_FECHADA = 0xb84dff;
    const COR_ABERTA = 0x00ffff;

    // =====================================
    // INTERIOR DA PORTA
    // =====================================

    const materialInterior = new THREE.MeshBasicMaterial({
        color: 0x24113e,
        transparent: true,
        opacity: 0.95,
        side: THREE.DoubleSide
    });

    const interior = new THREE.Mesh(
        new THREE.PlaneGeometry(1.5, 2.5),
        materialInterior
    );

    interior.position.set(0, 1.3, 0);
    grupo.add(interior);

    // =====================================
    // MOLDURA NEON
    // =====================================

    const materialMoldura = new THREE.LineBasicMaterial({
        color: COR_FECHADA
    });

    const moldura = new THREE.LineSegments(
        new THREE.EdgesGeometry(
            new THREE.PlaneGeometry(1.8, 2.7)
        ),
        materialMoldura
    );

    moldura.position.set(0, 1.35, 0.05);
    grupo.add(moldura);

    // =====================================
    // FECHADURA DOURADA
    // =====================================

    const fechadura = new THREE.Group();

    fechadura.position.set(0, 1.35, 0.1);
    grupo.add(fechadura);

    const materialFechadura = new THREE.MeshBasicMaterial({
        color: 0xffd700,
        side: THREE.DoubleSide
    });

    const corpoFechadura = new THREE.Mesh(
        new THREE.PlaneGeometry(0.52, 0.4),
        materialFechadura
    );

    corpoFechadura.position.y = -0.1;
    fechadura.add(corpoFechadura);

    const arco = new THREE.Mesh(
        new THREE.RingGeometry(
            0.14,
            0.21,
            24,
            1,
            0,
            Math.PI
        ),
        materialFechadura
    );

    arco.position.y = 0.12;
    fechadura.add(arco);

    // =====================================
    // SETAS DA PORTA ABERTA
    // =====================================

    const setas = new THREE.Group();

    setas.position.set(-0.2, 1.3, 0.1);
    setas.visible = false;

    grupo.add(setas);

    const materialSetas = new THREE.LineBasicMaterial({
        color: COR_ABERTA
    });

    for (let i = 0; i < 2; i++) {

        const pontos = [
            new THREE.Vector3(-0.15, -0.25, 0),
            new THREE.Vector3(0.12, 0, 0),
            new THREE.Vector3(-0.15, 0.25, 0)
        ];

        const seta = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(pontos),
            materialSetas
        );

        seta.position.x = i * 0.38;
        setas.add(seta);
    }

    // =====================================
    // ESTADO
    // =====================================

    let aberta = false;

    function abrir() {

        if (aberta) return false;

        aberta = true;

        materialMoldura.color.setHex(COR_ABERTA);
        materialInterior.color.setHex(0x073c48);
        materialInterior.opacity = 0.35;

        fechadura.visible = false;
        setas.visible = true;

        return true;
    }

    function reiniciar() {

        aberta = false;

        materialMoldura.color.setHex(COR_FECHADA);
        materialInterior.color.setHex(0x24113e);
        materialInterior.opacity = 0.95;

        fechadura.visible = true;
        setas.visible = false;
    }

    function estaAberta() {
        return aberta;
    }

    return {
        grupo,
        posicao: { x, y },
        abrir,
        reiniciar,
        estaAberta
    };
}
