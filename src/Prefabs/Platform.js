
import * as THREE from 'three';
import RAPIER from '@dimforge/rapier2d-compat';

const DURACAO_APARECIMENTO = 0.45;

// =====================================
// CRIAR PLATAFORMA NEON
// =====================================

export function criarPlataforma(
    cena,
    mundo,
    x,
    y,
    largura = 2.5,
    altura = 0.3,
    inicialmenteAtiva = true
) {

    // =====================================
    // MATERIAIS
    // =====================================

    const materialPlataforma = new THREE.MeshBasicMaterial({
        color: 0x172342,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: inicialmenteAtiva ? 1 : 0,
        depthWrite: false
    });

    const materialContorno = new THREE.LineBasicMaterial({
        color: 0x00ffff,
        transparent: true,
        opacity: inicialmenteAtiva ? 1 : 0
    });

    const materialLinha = new THREE.MeshBasicMaterial({
        color: 0x00ffff,
        transparent: true,
        opacity: inicialmenteAtiva ? 1 : 0
    });

    // =====================================
    // CORPO VISUAL
    // =====================================

    const geometria = new THREE.PlaneGeometry(
        largura,
        altura
    );

    const plataforma = new THREE.Mesh(
        geometria,
        materialPlataforma
    );

    plataforma.position.set(x, y, 0.2);
    cena.add(plataforma);

    // =====================================
    // CONTORNO NEON
    // =====================================

    const contorno = new THREE.LineSegments(
        new THREE.EdgesGeometry(geometria),
        materialContorno
    );

    contorno.position.set(x, y, 0.25);
    cena.add(contorno);

    // =====================================
    // LINHA LUMINOSA SUPERIOR
    // =====================================

    const geometriaLinha = new THREE.PlaneGeometry(
        largura - 0.1,
        0.05
    );

    const linha = new THREE.Mesh(
        geometriaLinha,
        materialLinha
    );

    linha.position.set(
        x,
        y + altura / 2 - 0.04,
        0.3
    );

    cena.add(linha);

    // =====================================
    // FISICA RAPIER2D
    // =====================================

    const corpo = mundo.createRigidBody(
        RAPIER.RigidBodyDesc.fixed()
            .setTranslation(x, y)
    );

    const colisor = mundo.createCollider(
        RAPIER.ColliderDesc.cuboid(
            largura / 2,
            altura / 2
        ).setFriction(0.8),
        corpo
    );

    // =====================================
    // ESTADO DA PLATAFORMA
    // =====================================

    let desbloqueada = inicialmenteAtiva;
    let animando = false;
    let progresso = inicialmenteAtiva ? 1 : 0;

    plataforma.visible = inicialmenteAtiva;
    contorno.visible = inicialmenteAtiva;
    linha.visible = inicialmenteAtiva;

    colisor.setEnabled(inicialmenteAtiva);

    // =====================================
    // ATUALIZAR ASPETO
    // =====================================

    function atualizarVisual(valor) {

        const escala = 0.05 + valor * 0.95;

        plataforma.scale.y = escala;
        contorno.scale.y = escala;
        linha.scale.y = escala;

        materialPlataforma.opacity = valor;
        materialContorno.opacity = valor;
        materialLinha.opacity = valor;
    }

    // =====================================
    // ATIVAR PLATAFORMA
    // =====================================

    function ativar() {

        if (desbloqueada) return false;

        desbloqueada = true;
        animando = true;
        progresso = 0;

        plataforma.visible = true;
        contorno.visible = true;
        linha.visible = true;

        // A plataforma ainda nao tem colisao
        colisor.setEnabled(false);

        atualizarVisual(0);

        return true;
    }

    // =====================================
    // ANIMAR APARECIMENTO
    // =====================================

    function atualizar(delta) {

        if (!animando) return;

        progresso = Math.min(
            1,
            progresso + delta / DURACAO_APARECIMENTO
        );

        const suavizado =
            1 - Math.pow(1 - progresso, 3);

        atualizarVisual(suavizado);

        if (progresso >= 1) {

            animando = false;

            // Ativar colisao quando terminar
            colisor.setEnabled(true);
        }
    }

    // =====================================
    // REINICIAR PLATAFORMA
    // =====================================

    function reiniciar() {

        // Recuperar o estado original
        desbloqueada = inicialmenteAtiva;
        animando = false;
        progresso = inicialmenteAtiva ? 1 : 0;

        // Recuperar visibilidade
        plataforma.visible = inicialmenteAtiva;
        contorno.visible = inicialmenteAtiva;
        linha.visible = inicialmenteAtiva;

        // Recuperar tamanho e transparencia
        atualizarVisual(progresso);

        // Recuperar colisao inicial
        colisor.setEnabled(inicialmenteAtiva);
    }

    // =====================================
    // VERIFICAR ESTADO
    // =====================================

    function estaAtiva() {
        return desbloqueada && !animando;
    }

    // =====================================
    // DEVOLVER ELEMENTOS
    // =====================================

    return {
        plataforma,
        contorno,
        linha,
        corpo,
        colisor,
        ativar,
        atualizar,
        reiniciar,
        estaAtiva
    };
}
