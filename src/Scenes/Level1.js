
import * as THREE from 'three';
import RAPIER from '@dimforge/rapier2d-compat';

import { criarEspinho } from '../Prefabs/Spike.js';
import { criarPlataforma } from '../Prefabs/Platform.js';
import { criarZonaPerigosa } from '../Prefabs/HazardZone.js';
import { criarEspinhoSuspenso } from '../Prefabs/HangingSpikes.js';
import { criarNucleoEnergia } from '../Prefabs/EnergyCore.js';
import { criarChave } from '../Prefabs/Key.js';
import { criarPortaFinal } from '../Prefabs/FinalDoor.js';

// =====================================
// ESPINHOS EM CIMA DAS PLATAFORMAS
// =====================================

function criarEspinhoPlataforma(cena, mundo, x, topo) {

    const largura = 0.38;
    const altura = 0.35;

    const forma = new THREE.Shape();

    forma.moveTo(-largura / 2, 0);
    forma.lineTo(0, altura);
    forma.lineTo(largura / 2, 0);
    forma.closePath();

    const malha = new THREE.Mesh(
        new THREE.ShapeGeometry(forma),
        new THREE.MeshBasicMaterial({
            color: 0xb500ff,
            side: THREE.DoubleSide
        })
    );

    malha.position.set(x, topo, 0.65);
    cena.add(malha);

    const corpo = mundo.createRigidBody(
        RAPIER.RigidBodyDesc.fixed()
            .setTranslation(
                x,
                topo + altura / 2
            )
    );

    const sensor = mundo.createCollider(
        RAPIER.ColliderDesc.cuboid(0.13, 0.13)
            .setSensor(true)
            .setActiveEvents(
                RAPIER.ActiveEvents.COLLISION_EVENTS
            ),
        corpo
    );

    return { malha, corpo, sensor };
}

// =====================================
// CRIAR NIVEL 1
// =====================================

export function criarNivel1(cena, mundo) {

    const espinhos = [];
    const zonasPerigosas = [];
    const plataformas = [];
    const nucleosEnergia = [];
    const plataformasDesbloqueaveis = [];
    const chaves = [];
    const chavesLivres = [];

    // =====================================
    // SECCAO 1 - INICIO
    // =====================================

    for (const x of [5.5, 10, 14.5]) {
        espinhos.push(
            criarEspinho(cena, x, mundo)
        );
    }

    zonasPerigosas.push(
        criarZonaPerigosa(
            cena, mundo,
            24, -3,
            2.2, 0.35
        )
    );

    const plataforma1 = criarPlataforma(
        cena, mundo,
        24, -1.4,
        3, 0.3
    );

    const plataforma3 = criarPlataforma(
        cena, mundo,
        24, 0.45,
        3, 0.3
    );

    plataformas.push(
        plataforma1,
        plataforma3
    );

    const parteInferior = 0.5 - 0.3 / 2;

    for (const x of [23, 23.5, 24, 24.5, 25]) {
        espinhos.push(
            criarEspinhoSuspenso(
                cena, mundo,
                x,
                parteInferior,
                0.24,
                0.18
            )
        );
    }

    // =====================================
    // SECCAO 2 - NUCLEO + PRIMEIRA CHAVE
    // =====================================

    const nucleo1 = criarNucleoEnergia(
        cena, mundo,
        34, -2.3
    );

    nucleosEnergia.push(nucleo1);

    const plataformaEnergia1 = criarPlataforma(
        cena, mundo,
        39.5, -1.4,
        3, 0.3,
        false
    );

    plataformas.push(plataformaEnergia1);

    plataformasDesbloqueaveis.push(
        plataformaEnergia1
    );

    const chave1 = criarChave(
        cena,
        plataformaEnergia1.plataforma.position.x,
        plataformaEnergia1.plataforma.position.y + 1.05
    );

    chaves.push(chave1);

    espinhos.push(
        criarEspinho(cena, 46, mundo)
    );

    // =====================================
    // SECCAO 3 - PRIMEIRO ABISMO
    // SEGUNDA CHAVE
    // =====================================

    zonasPerigosas.push(
        criarZonaPerigosa(
            cena, mundo,
            62.5, -4.5,
            21, 0.4
        )
    );

    const travessia1 = criarPlataforma(
        cena, mundo,
        54.5, -2.2,
        3.2, 0.3
    );

    const travessia2 = criarPlataforma(
        cena, mundo,
        58.7, -1.65,
        2.8, 0.3
    );

    const travessia4 = criarPlataforma(
        cena, mundo,
        69.7, -1.55,
        4.0, 0.3
    );

    const plataformaChave2 = criarPlataforma(
        cena, mundo,
        61.7, -0.2,
        2.4, 0.3
    );

    plataformas.push(
        travessia1,
        travessia2,
        travessia4,
        plataformaChave2
    );

    const chave2 = criarChave(
        cena,
        plataformaChave2.plataforma.position.x,
        plataformaChave2.plataforma.position.y + 1.05
    );

    chaves.push(chave2);
    chavesLivres.push(chave2);

    espinhos.push(
        criarEspinho(cena, 84, mundo)
    );

    // =====================================
    // SECCAO 4 - TERCEIRA CHAVE
    // =====================================

    // Zona principal de raios
    zonasPerigosas.push(
        criarZonaPerigosa(
            cena, mundo,
            108.5, -4.5,
            21, 0.4
        )
    );

    // =====================================
    // PLATAFORMAS DE TRAVESSIA
    // =====================================

    const p1 = criarPlataforma(
        cena, mundo,
        96.0, -1.95,
        2.6, 0.3
    );

    const p2 = criarPlataforma(
        cena, mundo,
        100.3, -1.05,
        2.5, 0.3
    );

    const p3 = criarPlataforma(
        cena, mundo,
        104.8, -2.0,
        2.8, 0.3
    );

    const p4 = criarPlataforma(
        cena, mundo,
        109.1, -1.3,
        3.0, 0.3
    );

    const p5 = criarPlataforma(
        cena, mundo,
        113.2, -0.35,
        2.7, 0.3
    );

    const p6 = criarPlataforma(
        cena, mundo,
        117.4, -1.45,
        3.5, 0.3
    );

    plataformas.push(
        p1,
        p2,
        p3,
        p4,
        p5,
        p6
    );

    // =====================================
    // TETOS COM ESPINHOS SUSPENSOS
    // =====================================

    const teto1 = criarPlataforma(
        cena, mundo,
        100.3, 1.9,
        3.2, 0.3
    );

    const teto2 = criarPlataforma(
        cena, mundo,
        109.2, 2.55,
        3.8, 0.3
    );

    plataformas.push(
        teto1,
        teto2
    );

    for (const x of [99.8, 100.8]) {
        espinhos.push(
            criarEspinhoSuspenso(
                cena, mundo,
                x,
                1.75,
                0.25,
                0.22
            )
        );
    }

    for (const x of [108.6, 109.8]) {
        espinhos.push(
            criarEspinhoSuspenso(
                cena, mundo,
                x,
                2.4,
                0.25,
                0.22
            )
        );
    }

    // =====================================
    // ESPINHO NA PLATAFORMA 4
    // =====================================

    const topoP4 =
        p4.plataforma.position.y + 0.15;

    espinhos.push(
        criarEspinhoPlataforma(
            cena, mundo,
            109.75,
            topoP4
        )
    );

    // =====================================
    // TERCEIRA CHAVE
    // =====================================

    const chave3 = criarChave(
        cena,
        p5.plataforma.position.x,
        p5.plataforma.position.y + 1.0
    );

    chaves.push(chave3);
    chavesLivres.push(chave3);

    // =====================================
    // SAIDA DA SECCAO 4
    // =====================================

    espinhos.push(
        criarEspinho(cena, 127, mundo)
    );

    espinhos.push(
        criarEspinho(cena, 132, mundo)
    );

    // =====================================
    // SECCAO 5 - TRAVESSIA DE PRECISAO
    // =====================================

    espinhos.push(
        criarEspinho(cena, 140, mundo)
    );

    zonasPerigosas.push(
        criarZonaPerigosa(
            cena, mundo,
            160.5, -4.5,
            25, 0.4
        )
    );

    // =====================================
    // PLATAFORMAS SUSPENSAS
    // =====================================

    const precisao1 = criarPlataforma(
        cena, mundo,
        149.8, -1.9,
        2.7, 0.3
    );

    const precisao2 = criarPlataforma(
        cena, mundo,
        154.0, -1.4,
        2.6, 0.3
    );

    const precisao3 = criarPlataforma(
        cena, mundo,
        158.5, -1.0,
        2.5, 0.3
    );

    const precisao4 = criarPlataforma(
        cena, mundo,
        163.0, -2.0,
        3.0, 0.3
    );

    const precisao5 = criarPlataforma(
        cena, mundo,
        167.5, -1.45,
        2.8, 0.3
    );

    const precisao6 = criarPlataforma(
        cena, mundo,
        171.5, -2.25,
        3.8, 0.3
    );

    plataformas.push(
        precisao1,
        precisao2,
        precisao3,
        precisao4,
        precisao5,
        precisao6
    );

    // =====================================
    // TETO COM ESPINHOS
    // =====================================

    const tetoPrecisao = criarPlataforma(
        cena, mundo,
        159.0, 1.85,
        3.5, 0.3
    );

    plataformas.push(tetoPrecisao);

    for (const x of [158.4, 159.4]) {
        espinhos.push(
            criarEspinhoSuspenso(
                cena, mundo,
                x,
                1.7,
                0.25,
                0.22
            )
        );
    }

    // =====================================
    // REGRESSO AO CHAO
    // =====================================

    espinhos.push(
        criarEspinho(cena, 183, mundo)
    );

    espinhos.push(
        criarEspinho(cena, 190, mundo)
    );

    // =====================================
    // PORTA FINAL DO NIVEL 1
    // =====================================

    const portaFinal = criarPortaFinal(
        cena,
        203,
        -3
    );

    // =====================================
    // DEVOLVER ELEMENTOS DO NIVEL
    // =====================================

    return {
        espinhos,
        zonasPerigosas,
        plataformas,
        nucleosEnergia,
        plataformasDesbloqueaveis,
        chaves,
        chavesLivres,
        portaFinal
    };
}
