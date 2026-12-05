
import * as THREE from 'three';
import RAPIER from '@dimforge/rapier2d-compat';

// =====================================
// NIVEL 2 - SELVA TROPICAL
// =====================================

export const INICIO_NIVEL_2 = {
    x: 246,
    y: -2.32
};

const EVENTOS = RAPIER.ActiveEvents.COLLISION_EVENTS;

// =====================================
// ELEMENTOS VISUAIS
// =====================================

function retangulo(
    pai, x, y, largura, altura,
    cor, z = 0, opacidade = 1
) {
    const malha = new THREE.Mesh(
        new THREE.PlaneGeometry(largura, altura),
        new THREE.MeshBasicMaterial({
            color: cor,
            transparent: opacidade < 1,
            opacity: opacidade,
            side: THREE.DoubleSide,
            depthWrite: opacidade >= 1
        })
    );

    malha.position.set(x, y, z);
    pai.add(malha);

    return malha;
}

function oval(pai, x, y, largura, altura, cor, z = 0) {
    const malha = new THREE.Mesh(
        new THREE.CircleGeometry(1, 16),
        new THREE.MeshBasicMaterial({
            color: cor,
            side: THREE.DoubleSide
        })
    );

    malha.scale.set(largura / 2, altura / 2, 1);
    malha.position.set(x, y, z);

    pai.add(malha);

    return malha;
}

function folha(
    pai, x, y, largura, altura,
    cor, z = 0, angulo = 0
) {
    const forma = new THREE.Shape();

    forma.moveTo(-largura / 2, 0);
    forma.lineTo(0, altura / 2);
    forma.lineTo(largura / 2, 0);
    forma.lineTo(0, -altura / 2);
    forma.closePath();

    const malha = new THREE.Mesh(
        new THREE.ShapeGeometry(forma),
        new THREE.MeshBasicMaterial({
            color: cor,
            side: THREE.DoubleSide
        })
    );

    malha.position.set(x, y, z);
    malha.rotation.z = angulo;

    pai.add(malha);

    return malha;
}

function triangulo(
    pai, x, y, largura, altura,
    cor, z = 0
) {
    const forma = new THREE.Shape();

    forma.moveTo(-largura / 2, 0);
    forma.lineTo(0, altura);
    forma.lineTo(largura / 2, 0);
    forma.closePath();

    const malha = new THREE.Mesh(
        new THREE.ShapeGeometry(forma),
        new THREE.MeshBasicMaterial({
            color: cor,
            side: THREE.DoubleSide
        })
    );

    malha.position.set(x, y, z);
    pai.add(malha);

    return malha;
}

// =====================================
// ARVORES
// =====================================

function criarArvore(cena, x, escala, distante) {

    const z = distante ? -7.3 : -5;

    const corTronco = distante
        ? 0x638d76
        : 0x6a4b31;

    const coresFolhas = distante
        ? [0x588f73, 0x74a584, 0x80af86]
        : [0x235c39, 0x2e7544, 0x418c4a, 0x5b9c50];

    retangulo(
        cena,
        x, -0.5,
        escala * 0.52,
        escala * 5.2,
        corTronco,
        z
    );

    const ramo = retangulo(
        cena,
        x - 0.6 * escala,
        0.7 * escala,
        escala * 1.35,
        escala * 0.17,
        corTronco,
        z
    );

    ramo.rotation.z = 0.35;

    for (let i = 0; i < 9; i++) {

        const angulo = i * Math.PI * 2 / 9;

        const px =
            x + Math.cos(angulo) * 1.12 * escala;

        const py =
            2.05 * escala +
            Math.sin(angulo) * 0.7 * escala;

        oval(
            cena,
            px, py,
            1.5 * escala,
            1.25 * escala,
            coresFolhas[i % coresFolhas.length],
            z + 0.12
        );
    }

    oval(
        cena,
        x, 2.25 * escala,
        2.4 * escala,
        1.7 * escala,
        coresFolhas[1],
        z + 0.13
    );

    if (!distante) {

        for (let i = 0; i < 7; i++) {

            const px =
                x + (i - 3) * 0.4 * escala;

            const py =
                2.75 * escala -
                Math.abs(i - 3) * 0.13 * escala;

            folha(
                cena,
                px, py,
                0.42 * escala,
                0.77 * escala,
                coresFolhas[2 + (i % 2)],
                z + 0.2,
                (i - 3) * -0.13
            );
        }
    }
}

// =====================================
// CIPOS
// =====================================

function criarCipos(cena, x, comprimento = 2) {

    retangulo(
        cena,
        x,
        3.8 - comprimento / 2,
        0.075,
        comprimento,
        0x35663a,
        -3.4
    );

    for (let i = 0; i < 5; i++) {

        const lado = i % 2 ? 1 : -1;

        folha(
            cena,
            x + 0.15 * lado,
            3.5 - i * comprimento / 6,
            0.35,
            0.58,
            i % 2 ? 0x4a8f4b : 0x377c40,
            -3.3,
            lado * 0.5
        );
    }
}

// =====================================
// CASCATAS
// =====================================

function criarCascata(cena, x, largura) {

    const faixas = [];

    retangulo(
        cena,
        x, -1.25,
        largura + 0.25,
        5.8,
        0x487f77,
        -5.5
    );

    retangulo(
        cena,
        x, -1.25,
        largura,
        5.8,
        0x7db6ad,
        -5.45
    );

    for (let i = 0; i < 5; i++) {

        const faixa = retangulo(
            cena,
            x - largura / 2 +
            0.2 +
            i * (largura - 0.4) / 4,
            -1.3,
            0.1,
            5.5,
            0xe7f4df,
            -5.3,
            0.55
        );

        faixas.push(faixa);
    }

    for (let i = 0; i < 8; i++) {

        oval(
            cena,
            x - largura / 2 + i * largura / 7,
            -3.94 + Math.sin(i * 2) * 0.07,
            0.5,
            0.22,
            0xe9f5e9,
            -5.2
        );
    }

    return faixas;
}

// =====================================
// FUNDO DA SELVA
// =====================================

function criarFundoSelva(cena) {

    retangulo(
        cena,
        365, 0,
        260, 17,
        0xc3dfc5,
        -12
    );

    for (let x = 239; x < 495; x += 16) {

        triangulo(
            cena,
            x, -4.6,
            21,
            6 + (x % 5) * 0.32,
            0xa2c8a9,
            -10.5
        );
    }

    for (let x = 242; x < 495; x += 12) {
        criarArvore(cena, x, 0.72, true);
    }

    for (let x = 250; x < 495; x += 15) {
        criarArvore(cena, x, 0.98, false);
    }

    for (let x = 247; x < 495; x += 11) {

        criarCipos(
            cena,
            x,
            1.4 + (x % 4) * 0.35
        );
    }

    return [
        criarCascata(cena, 267, 2.2),
        criarCascata(cena, 303, 2.5),
        criarCascata(cena, 332, 2.1),
        criarCascata(cena, 422, 2.5)
    ];
}

// =====================================
// CHAO DE TERRA
// =====================================

function criarSolo(cena, mundo, inicio, fim) {

    const largura = fim - inicio;
    const centro = (inicio + fim) / 2;

    retangulo(
        cena,
        centro, -3.51,
        largura, 1,
        0x755638,
        0
    );

    retangulo(
        cena,
        centro, -2.98,
        largura, 0.14,
        0x619c41,
        0.12
    );

    retangulo(
        cena,
        centro, -3.12,
        largura, 0.065,
        0x4a7535,
        0.11
    );

    for (
        let x = inicio + 0.45;
        x < fim - 0.35;
        x += 1.2
    ) {

        oval(
            cena,
            x, -3.53,
            0.34, 0.22,
            0x92704c,
            0.13
        );

        folha(
            cena,
            x + 0.22,
            -2.84,
            0.26, 0.32,
            Math.floor(x) % 2
                ? 0x42863b
                : 0x74ad49,
            0.18
        );
    }

    const corpo = mundo.createRigidBody(
        RAPIER.RigidBodyDesc.fixed()
            .setTranslation(centro, -3.5)
    );

    mundo.createCollider(
        RAPIER.ColliderDesc.cuboid(
            largura / 2,
            0.5
        ).setFriction(0),
        corpo
    );
}

// =====================================
// PLATAFORMAS
// =====================================

function criarPlataformaSelva(
    cena, mundo, x, y, largura, madeira = false
) {

    const grupo = new THREE.Group();
    cena.add(grupo);

    const plataforma = retangulo(
        grupo,
        x, y,
        largura, 0.3,
        madeira ? 0x855b36 : 0x795b3b,
        0.25
    );

    retangulo(
        grupo,
        x, y + 0.17,
        largura, 0.1,
        madeira ? 0xb8894d : 0x77ae45,
        0.3
    );

    for (
        let px = x - largura / 2 + 0.35;
        px < x + largura / 2;
        px += 0.56
    ) {

        if (madeira) {

            retangulo(
                grupo,
                px, y,
                0.04, 0.22,
                0x5e3b25,
                0.32
            );

        } else {

            oval(
                grupo,
                px, y - 0.09,
                0.23, 0.12,
                0x97724c,
                0.32
            );

            folha(
                grupo,
                px, y + 0.27,
                0.2, 0.32,
                0x3e7937,
                0.33
            );
        }
    }

    const corpo = mundo.createRigidBody(
        RAPIER.RigidBodyDesc.fixed()
            .setTranslation(x, y)
    );

    const colisor = mundo.createCollider(
        RAPIER.ColliderDesc.cuboid(
            largura / 2,
            0.15
        ).setFriction(0),
        corpo
    );

    return {
        plataforma,
        colisor,
        estaAtiva: () => true,
        atualizar: () => {}
    };
}

// =====================================
// CHAVE DOURADA
// =====================================

function criarChaveSelva(cena, x, y) {

    const grupo = new THREE.Group();

    grupo.position.set(x, y, 0.95);
    cena.add(grupo);

    const materialOuro = new THREE.MeshBasicMaterial({
        color: 0xffc928
    });

    const brilho = new THREE.Mesh(
        new THREE.CircleGeometry(0.42, 24),
        new THREE.MeshBasicMaterial({
            color: 0xffc928,
            transparent: true,
            opacity: 0.18,
            depthWrite: false
        })
    );

    brilho.position.z = -0.02;
    grupo.add(brilho);

    const argola = new THREE.Mesh(
        new THREE.TorusGeometry(
            0.17, 0.045, 8, 24
        ),
        materialOuro
    );

    argola.position.set(-0.13, 0.1, 0.04);
    grupo.add(argola);

    const haste = new THREE.Mesh(
        new THREE.BoxGeometry(
            0.42, 0.075, 0.07
        ),
        materialOuro
    );

    haste.position.set(0.17, -0.1, 0.04);
    haste.rotation.z = -0.65;
    grupo.add(haste);

    const dente1 = new THREE.Mesh(
        new THREE.BoxGeometry(
            0.13, 0.075, 0.07
        ),
        materialOuro
    );

    dente1.position.set(0.3, -0.23, 0.04);
    dente1.rotation.z = -0.65;
    grupo.add(dente1);

    const dente2 = new THREE.Mesh(
        new THREE.BoxGeometry(
            0.12, 0.075, 0.07
        ),
        materialOuro
    );

    dente2.position.set(0.39, -0.15, 0.04);
    dente2.rotation.z = -0.65;
    grupo.add(dente2);

    let recolhida = false;

    function atualizar(tempo) {

        if (recolhida) return;

        grupo.position.y =
            y + Math.sin(tempo * 3.2) * 0.07;

        grupo.rotation.z =
            Math.sin(tempo * 2.1) * 0.08;

        brilho.material.opacity =
            0.13 + Math.sin(tempo * 4) * 0.07;
    }

    function recolher() {

        if (recolhida) return false;

        recolhida = true;
        grupo.visible = false;

        return true;
    }

    function reiniciar() {

        recolhida = false;
        grupo.visible = true;

        grupo.position.set(x, y, 0.95);
        grupo.rotation.z = 0;
    }

    return {
        grupo,
        posicao: { x, y },
        atualizar,
        recolher,
        reiniciar,

        mostrar() {
            if (!recolhida) grupo.visible = true;
        },

        estaDisponivel() {
            return !recolhida;
        }
    };
}

// =====================================
// ESPINHOS NATURAIS
// =====================================


function criarEspinhoNatural(
    cena, mundo, x, y = -3
) {

    // Sombra na base
    oval(
        cena,
        x, y + 0.015,
        0.98, 0.18,
        0x29221e,
        0.60
    );

    // Contorno escuro
    triangulo(
        cena,
        x, y,
        0.95, 0.95,
        0x201c1c,
        0.61
    );

    // Corpo vermelho
    triangulo(
        cena,
        x, y + 0.02,
        0.76, 0.82,
        0xd9362e,
        0.62
    );

    // Interior laranja
    triangulo(
        cena,
        x, y + 0.04,
        0.50, 0.66,
        0xff8a2a,
        0.63
    );

    // Ponta amarela
    triangulo(
        cena,
        x, y + 0.06,
        0.23, 0.43,
        0xffd66b,
        0.64
    );

    // Reflexo lateral
    triangulo(
        cena,
        x - 0.17, y + 0.12,
        0.12, 0.35,
        0xfff0b0,
        0.65
    );

    // Colisao
    const corpo = mundo.createRigidBody(
        RAPIER.RigidBodyDesc.fixed()
            .setTranslation(x, y + 0.44)
    );

    const sensor = mundo.createCollider(
        RAPIER.ColliderDesc.cuboid(
            0.38, 0.43
        )
            .setSensor(true)
            .setActiveEvents(EVENTOS),
        corpo
    );

    return { sensor };
}


// =====================================
// RIOS
// =====================================

function criarRio(cena, mundo, inicio, fim) {

    const largura = fim - inicio;
    const centro = (inicio + fim) / 2;

    retangulo(
        cena,
        centro, -4.34,
        largura, 0.7,
        0x417c74,
        0.1
    );

    retangulo(
        cena,
        centro, -4.02,
        largura, 0.06,
        0xb6d4bb,
        0.17
    );

    for (
        let x = inicio + 1;
        x < fim;
        x += 1.9
    ) {

        retangulo(
            cena,
            x, -4.15,
            0.6, 0.045,
            0xc5e1ce,
            0.19
        );
    }

    const corpo = mundo.createRigidBody(
        RAPIER.RigidBodyDesc.fixed()
            .setTranslation(centro, -4.34)
    );

    const sensor = mundo.createCollider(
        RAPIER.ColliderDesc.cuboid(
            largura / 2, 0.35
        )
            .setSensor(true)
            .setActiveEvents(EVENTOS),
        corpo
    );

    return { sensor };
}

// =====================================
// CROCODILOS
// =====================================

function criarCrocodilo(
    cena, mundo,
    x, y, amplitude, velocidade
) {

    const grupo = new THREE.Group();

    grupo.position.set(x, y, 0);
    cena.add(grupo);

    triangulo(
        grupo,
        -0.95, -0.12,
        0.9, 0.3,
        0x385d35,
        0.68
    );

    oval(
        grupo,
        0, 0,
        1.6, 0.48,
        0x396b3b,
        0.72
    );

    oval(
        grupo,
        0.68, -0.06,
        0.86, 0.31,
        0x527d43,
        0.74
    );

    oval(
        grupo,
        0.51, 0.17,
        0.15, 0.15,
        0xffe6a1,
        0.77
    );

    oval(
        grupo,
        0.54, 0.17,
        0.065, 0.095,
        0x1f2920,
        0.78
    );

    for (let i = 0; i < 4; i++) {

        triangulo(
            grupo,
            -0.48 + i * 0.28,
            0.17,
            0.14, 0.15,
            0x274d2c,
            0.78
        );
    }

    const corpo = mundo.createRigidBody(
        RAPIER.RigidBodyDesc.kinematicPositionBased()
            .setTranslation(x, y)
    );

    const sensor = mundo.createCollider(
        RAPIER.ColliderDesc.cuboid(
            0.95, 0.24
        )
            .setSensor(true)
            .setActiveEvents(EVENTOS),
        corpo
    );

    function atualizar(tempo) {

        const fase = tempo * velocidade + x * 0.1;

        const deslocamento =
            Math.sin(fase) * amplitude;

        const novoX = x + deslocamento;

        grupo.position.x = novoX;

        grupo.position.y =
            y + Math.sin(tempo * 3 + x) * 0.035;

        grupo.scale.x =
            Math.cos(fase) >= 0 ? 1 : -1;

        corpo.setNextKinematicTranslation({
            x: novoX,
            y
        });
    }

    function reiniciar() {

        grupo.position.set(x, y, 0);
        grupo.scale.x = 1;

        corpo.setTranslation({ x, y }, true);
    }

    return {
        sensor,
        atualizar,
        reiniciar
    };
}

// =====================================
// RUINAS
// =====================================

function criarRuinas(cena, x) {

    for (const lado of [-1.4, 1.4]) {

        retangulo(
            cena,
            x + lado, -1.5,
            0.7, 3,
            0x8e907e,
            -3.4
        );

        for (
            let y = -2.65;
            y < 0;
            y += 0.52
        ) {

            retangulo(
                cena,
                x + lado, y,
                0.69, 0.035,
                0x6e7667,
                -3.32
            );
        }

        folha(
            cena,
            x + lado, 0.1,
            0.48, 0.6,
            0x4d8c46,
            -3.1
        );
    }

    retangulo(
        cena,
        x, 0.45,
        4, 0.65,
        0x909180,
        -3.3
    );

    retangulo(
        cena,
        x, 0.8,
        3.9, 0.13,
        0x5c914b,
        -3.2
    );
}

// =====================================
// TROFEU DO FINAL
// =====================================

function criarTrofeuSelva(cena, x, y) {

    const grupo = new THREE.Group();

    grupo.position.set(x, y, 1);
    cena.add(grupo);

    const ouro = new THREE.MeshBasicMaterial({
        color: 0xffc928
    });

    const ouroClaro = new THREE.MeshBasicMaterial({
        color: 0xffe98a
    });

    // Corpo do trofeu
    const forma = new THREE.Shape();

    forma.moveTo(-0.48, 0.8);
    forma.lineTo(0.48, 0.8);
    forma.lineTo(0.35, 0.05);
    forma.lineTo(-0.35, 0.05);
    forma.closePath();

    const corpo = new THREE.Mesh(
        new THREE.ShapeGeometry(forma),
        ouro
    );

    grupo.add(corpo);

    // Brilho
    oval(
        grupo,
        0, 0.48,
        0.45, 0.25,
        0xffe98a,
        0.03
    );

    // Asas laterais
    const asaEsquerda = new THREE.Mesh(
        new THREE.TorusGeometry(
            0.28, 0.065, 8, 20, Math.PI
        ),
        ouro
    );

    asaEsquerda.position.set(-0.52, 0.55, 0);
    asaEsquerda.rotation.z = Math.PI / 2;
    grupo.add(asaEsquerda);

    const asaDireita = new THREE.Mesh(
        new THREE.TorusGeometry(
            0.28, 0.065, 8, 20, Math.PI
        ),
        ouro
    );

    asaDireita.position.set(0.52, 0.55, 0);
    asaDireita.rotation.z = -Math.PI / 2;
    grupo.add(asaDireita);

    // Pe
    retangulo(
        grupo,
        0, -0.13,
        0.16, 0.4,
        0xd99b20,
        0.02
    );

    // Base
    retangulo(
        grupo,
        0, -0.4,
        0.75, 0.15,
        0xd99b20,
        0.02
    );

    retangulo(
        grupo,
        0, -0.52,
        0.95, 0.13,
        0xffc928,
        0.02
    );

    // Estrela
    const estrela = new THREE.Shape();

    for (let i = 0; i < 10; i++) {

        const raio = i % 2 === 0 ? 0.19 : 0.085;
        const angulo = i * Math.PI / 5 - Math.PI / 2;

        const px = Math.cos(angulo) * raio;
        const py = Math.sin(angulo) * raio;

        if (i === 0) {
            estrela.moveTo(px, py);
        } else {
            estrela.lineTo(px, py);
        }
    }

    estrela.closePath();

    const estrelaMesh = new THREE.Mesh(
        new THREE.ShapeGeometry(estrela),
        ouroClaro
    );

    estrelaMesh.position.set(0, 0.43, 0.06);
    grupo.add(estrelaMesh);

    function atualizar(delta) {

        grupo.position.y =
            y + Math.sin(performance.now() * 0.002) * 0.035;
    }

    function reiniciar() {
        grupo.position.set(x, y, 1);
    }

    return {
        grupo,
        atualizar,
        reiniciar
    };
}

// =====================================
// TEXTO VISUAL
// =====================================

function criarTextoSelva(
    cena, texto, x, y,
    largura, altura,
    corTexto = '#ffdb69'
) {

    const canvas = document.createElement('canvas');

    canvas.width = 512;
    canvas.height = 120;

    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#123e32';
    ctx.fillRect(0, 0, 512, 120);

    ctx.strokeStyle = '#8ed4b5';
    ctx.lineWidth = 9;
    ctx.strokeRect(5, 5, 502, 110);

    ctx.fillStyle = corTexto;
    ctx.font = 'bold 42px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.fillText(texto, 256, 60);

    const textura = new THREE.CanvasTexture(canvas);

    const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
            map: textura,
            transparent: true,
            depthWrite: false
        })
    );

    sprite.position.set(x, y, 1.5);
    sprite.scale.set(largura, altura, 1);

    cena.add(sprite);

    return sprite;
}

// =====================================
// PORTA FINAL DO JOGO
// =====================================

function criarPortaFinalSelva(cena, x, y) {

    const grupo = new THREE.Group();

    grupo.position.set(x, y, 0.8);
    cena.add(grupo);

    // Brilho suave em tons de verde e dourado
    retangulo(
        grupo,
        0, 1.5,
        3.75, 3.45,
        0xd8e8a7,
        0,
        0.12
    );

    // Interior escuro da entrada
    retangulo(
        grupo,
        0, 1.4,
        2.65, 2.95,
        0x142d24,
        0.12
    );

    // Colunas laterais de pedra
    retangulo(
        grupo,
        -1.48, 1.5,
        0.34, 3.15,
        0x71866a,
        0.48
    );

    retangulo(
        grupo,
        1.48, 1.5,
        0.34, 3.15,
        0x71866a,
        0.48
    );

    // Detalhes das colunas
    for (const lado of [-1, 1]) {

        retangulo(
            grupo,
            lado * 1.48, 0.25,
            0.43, 0.18,
            0x9aaa7c,
            0.5
        );

        retangulo(
            grupo,
            lado * 1.48, 2.85,
            0.43, 0.18,
            0x9aaa7c,
            0.5
        );

        folha(
            grupo,
            lado * 1.43, 2.35,
            0.28, 0.48,
            0x4b8745,
            0.56,
            lado * 0.35
        );
    }

    // Viga superior
    retangulo(
        grupo,
        0, 3.12,
        3.35, 0.42,
        0x71866a,
        0.5
    );

    retangulo(
        grupo,
        0, 3.32,
        3.15, 0.12,
        0x9aaa7c,
        0.53
    );

    // Degrau da entrada
    retangulo(
        grupo,
        0, 0.02,
        3.25, 0.2,
        0x8c7956,
        0.5
    );

    // Duas folhas que abrem para os lados
    const portaEsquerda = new THREE.Group();
    const portaDireita = new THREE.Group();

    portaEsquerda.position.set(-0.65, 0, 0.3);
    portaDireita.position.set(0.65, 0, 0.3);

    grupo.add(portaEsquerda);
    grupo.add(portaDireita);

    function criarFolhaPorta(pai, lado) {

        // Painel principal
        retangulo(
            pai,
            0, 1.42,
            1.3, 2.72,
            0x496b43,
            0.08
        );

        // Revestimento interior
        retangulo(
            pai,
            0, 1.42,
            1.12, 2.53,
            0x38583a,
            0.1
        );

        // Travessas horizontais
        for (const yLinha of [0.55, 1.42, 2.28]) {

            retangulo(
                pai,
                0, yLinha,
                1.08, 0.075,
                0x263f2d,
                0.13
            );
        }

        // Frisos verticais
        for (const px of [-0.43, 0.43]) {

            retangulo(
                pai,
                px, 1.42,
                0.055, 2.48,
                0x78905a,
                0.14
            );
        }

        // Puxador dourado voltado para o centro
        oval(
            pai,
            lado * -0.43, 1.42,
            0.19, 0.19,
            0xe7bd58,
            0.18
        );
    }

    criarFolhaPorta(portaEsquerda, -1);
    criarFolhaPorta(portaDireita, 1);

    // Placa superior
    criarTextoSelva(
        grupo,
        'FIM DO JOGO',
        0, 3.92,
        3.15, 0.62
    );

    // Vegetação discreta junto à entrada
    for (const lado of [-1, 1]) {

        folha(
            grupo,
            lado * 1.82, 0.75,
            0.38, 0.72,
            0x4d8c46,
            0.58,
            lado * 0.45
        );

        folha(
            grupo,
            lado * 1.9, 1.35,
            0.3, 0.58,
            0x75a94e,
            0.58,
            -lado * 0.35
        );
    }

    let aberta = false;
    let deslocamento = 0;

    function abrir() {
        aberta = true;
    }

    function atualizar(delta) {

        const destino = aberta ? 1.65 : 0;
        const fator = Math.min(1, delta * 5);

        deslocamento +=
            (destino - deslocamento) * fator;

        // As duas folhas deslizam em sentidos opostos.
        portaEsquerda.position.x = -0.65 - deslocamento;
        portaDireita.position.x = 0.65 + deslocamento;
    }

    function reiniciar() {

        aberta = false;
        deslocamento = 0;

        portaEsquerda.position.x = -0.65;
        portaDireita.position.x = 0.65;
    }

    return {
        grupo,
        posicao: { x, y },
        abrir,
        atualizar,
        reiniciar,

        estaAberta() {
            return aberta;
        }
    };
}

// =====================================
// CRIAR NIVEL 2
// =====================================

export function criarNivel2(cena, mundo) {

    // =====================================
    // FUNDO
    // =====================================

    const faixasCascata = criarFundoSelva(cena);

    // =====================================
    // TERRENO
    // =====================================

    // Primeiras secoes
    criarSolo(cena, mundo, 241, 261);
    criarSolo(cena, mundo, 273, 295);
    criarSolo(cena, mundo, 311, 326);

    // Zona central e aproximacao ao circuito
    criarSolo(cena, mundo, 338, 410);

    // Margem direita do circuito e final
    criarSolo(cena, mundo, 435, 485);

    // =====================================
    // RIOS PERIGOSOS
    // =====================================

    const zonasPerigosas = [

        criarRio(cena, mundo, 261, 273),
        criarRio(cena, mundo, 295, 311),
        criarRio(cena, mundo, 326, 338),

        // Rio do circuito da chave
        criarRio(cena, mundo, 410, 435)
    ];

    // =====================================
    // CROCODILOS
    // =====================================

    const crocodilos = [

        criarCrocodilo(
            cena, mundo,
            267, -4.04,
            1.1, 1.4
        ),

        criarCrocodilo(
            cena, mundo,
            303, -4.04,
            2, 1.1
        ),

        criarCrocodilo(
            cena, mundo,
            332, -4.04,
            1.2, 1.7
        ),

        // Crocodilos terrestres da zona central
        criarCrocodilo(
            cena, mundo,
            364, -2.72,
            1.8, 1.4
        ),

        criarCrocodilo(
            cena, mundo,
            386, -2.72,
            2.1, 1.15
        ),

        // Crocodilo do circuito da chave
        criarCrocodilo(
            cena, mundo,
            422.5, -4.04,
            2.3, 0.95
        )
    ];

    zonasPerigosas.push(...crocodilos);

    // =====================================
    // PLATAFORMAS
    // =====================================

    const plataformas = [

        // RIO 1
        criarPlataformaSelva(
            cena, mundo,
            263.5, -1.9, 2.7
        ),

        criarPlataformaSelva(
            cena, mundo,
            267.5, -1.45, 2.6, true
        ),

        criarPlataformaSelva(
            cena, mundo,
            271.2, -1.9, 2.7
        ),

        // RIO 2
        criarPlataformaSelva(
            cena, mundo,
            297, -2.0, 2.8
        ),

        criarPlataformaSelva(
            cena, mundo,
            300.8, -1.55, 2.4, true
        ),

        criarPlataformaSelva(
            cena, mundo,
            304.7, -1.7, 2.3
        ),

        criarPlataformaSelva(
            cena, mundo,
            308.6, -2, 3.2, true
        ),

        // RIO 3
        criarPlataformaSelva(
            cena, mundo,
            328, -2, 2.8
        ),

        criarPlataformaSelva(
            cena, mundo,
            332.2, -1.2, 2.3, true
        ),

        criarPlataformaSelva(
            cena, mundo,
            335.7, -2.05, 3.2
        ),

        // CIRCUITO DA CHAVE - PLATAFORMA 1
        criarPlataformaSelva(
            cena, mundo,
            417.5, -2.0, 6.0
        ),

        // CIRCUITO DA CHAVE - PLATAFORMA 2
        criarPlataformaSelva(
            cena, mundo,
            427.5, -1.3, 8.0
        )
    ];

    // =====================================
    // CHAVE DOURADA
    // =====================================

    const chaveSelva = criarChaveSelva(
        cena,
        427.5,
        -0.55
    );

    const chaves = [
        chaveSelva
    ];

    // Compatibilidade com o GameManager antigo.
    // O Nivel 2 ja nao utiliza runas nem marcadores visuais.
    function verificarRunas() {
        return false;
    }

    // =====================================
    // ESPINHOS
    // =====================================

    const espinhos = [];

    for (const x of [
        255,
        281, 285, 291,
        316, 322,
        344, 344.9, 353
    ]) {

        espinhos.push(
            criarEspinhoNatural(
                cena, mundo, x
            )
        );
    }

    // =====================================
    // RUINAS DA ZONA CENTRAL
    // =====================================

    criarRuinas(cena, 362);
    criarRuinas(cena, 384);

    // =====================================
    // TROFEU
    // =====================================

    const trofeu = criarTrofeuSelva(
        cena,
        468.5,
        -2.85
    );

    // =====================================
    // PORTA FINAL
    // =====================================

    const portaFinal = criarPortaFinalSelva(
        cena,
        478,
        -3
    );

    // =====================================
    // ANIMACOES
    // =====================================

    let tempoAnimacao = 0;

    function atualizar(delta) {

        tempoAnimacao += delta;

        // Crocodilos
        crocodilos.forEach(c => {
            c.atualizar(tempoAnimacao);
        });

        // Agua das cascatas
        for (const faixas of faixasCascata) {

            faixas.forEach((faixa, i) => {

                faixa.material.opacity =
                    0.45 +
                    0.15 * Math.sin(
                        tempoAnimacao * 4 + i * 0.8
                    );
            });
        }

        // Trofeu
        trofeu.atualizar(delta);

        // Porta
        portaFinal.atualizar(delta);
    }

    // =====================================
    // REINICIAR NIVEL 2
    // =====================================

    function reiniciar() {

        tempoAnimacao = 0;

        // Chave
        chaveSelva.reiniciar();

        // Porta
        portaFinal.reiniciar();

        // Trofeu
        trofeu.reiniciar();

        // Crocodilos
        crocodilos.forEach(c => {
            c.reiniciar();
        });
    }

    // =====================================
    // DEVOLVER NIVEL
    // =====================================

    return {

        plataformas,

        espinhos,

        zonasPerigosas,

        chaves,

        portaFinal,

        verificarRunas,

        chaveRecolhida() {
            return !chaveSelva.estaDisponivel();
        },

        atualizar,

        reiniciar,

        posicaoInicial: {
            ...INICIO_NIVEL_2
        }
    };
}
