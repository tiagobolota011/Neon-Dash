
import * as THREE from 'three';
import RAPIER from '@dimforge/rapier2d-compat';

// =====================================
// CONFIGURACOES
// =====================================

const COR_INATIVA = 0x00ffff;
const COR_ATIVA = 0x7cffb2;

// =====================================
// CRIAR NUCLEO DE ENERGIA
// =====================================

export function criarNucleoEnergia(cena, mundo, x, y) {

    const grupo = new THREE.Group();
    grupo.position.set(x, y, 0.3);

    cena.add(grupo);

    // =====================================
    // BRILHO EXTERIOR
    // =====================================

    const materialBrilho = new THREE.MeshBasicMaterial({
        color: COR_INATIVA,
        transparent: true,
        opacity: 0.12,
        depthWrite: false
    });

    const brilho = new THREE.Mesh(
        new THREE.CircleGeometry(0.7, 32),
        materialBrilho
    );

    grupo.add(brilho);

    // =====================================
    // ANEL EXTERIOR
    // =====================================

    const materialAnel = new THREE.MeshBasicMaterial({
        color: COR_INATIVA,
        transparent: true,
        opacity: 0.9
    });

    const anel = new THREE.Mesh(
        new THREE.TorusGeometry(0.48, 0.045, 8, 32),
        materialAnel
    );

    anel.position.z = 0.02;
    grupo.add(anel);

    // =====================================
    // NUCLEO CENTRAL
    // =====================================

    const materialNucleo = new THREE.MeshBasicMaterial({
        color: COR_INATIVA
    });

    const nucleo = new THREE.Mesh(
        new THREE.CircleGeometry(0.28, 6),
        materialNucleo
    );

    nucleo.position.z = 0.04;
    grupo.add(nucleo);

    // =====================================
    // CORPO FISICO E SENSOR
    // =====================================

    const corpo = mundo.createRigidBody(
        RAPIER.RigidBodyDesc.fixed()
            .setTranslation(x, y)
    );

    const sensor = mundo.createCollider(
        RAPIER.ColliderDesc.ball(0.7)
            .setSensor(true)
            .setActiveEvents(
                RAPIER.ActiveEvents.COLLISION_EVENTS
            ),
        corpo
    );

    // =====================================
    // ESTADO DO NUCLEO
    // =====================================

    let ativo = false;

    // =====================================
    // ALTERAR ASPETO DO NUCLEO
    // =====================================

    function atualizarVisual() {

        const cor = ativo
            ? COR_ATIVA
            : COR_INATIVA;

        materialAnel.color.setHex(cor);
        materialNucleo.color.setHex(cor);
        materialBrilho.color.setHex(cor);

        materialAnel.opacity = ativo ? 1 : 0.9;
        materialBrilho.opacity = ativo ? 0.3 : 0.12;
    }

    // =====================================
    // ATIVAR NUCLEO
    // =====================================

    function ativar() {

        if (ativo) return false;

        ativo = true;
        atualizarVisual();

        return true;
    }

    // =====================================
    // REINICIAR NUCLEO
    // =====================================

    function reiniciar() {

        ativo = false;
        atualizarVisual();
    }

    // =====================================
    // VERIFICAR ESTADO
    // =====================================

    function estaAtivo() {
        return ativo;
    }

    // =====================================
    // DEVOLVER ELEMENTOS
    // =====================================

    return {
        grupo,
        corpo,
        sensor,
        ativar,
        reiniciar,
        estaAtivo
    };
}
