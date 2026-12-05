import * as THREE from 'three';

// Configura a cena, a câmara ortográfica e o renderizador Three.js.
export function criarCena() {
    const cena = new THREE.Scene();
    cena.background = new THREE.Color(0x080818);

    const camera = new THREE.OrthographicCamera(-8, 8, 4.5, -4.5, 0.1, 100);
    camera.position.z = 10;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const app = document.querySelector('#app');
    if (!app) throw new Error('Falta o elemento #app no index.html');
    app.appendChild(renderer.domElement);

    function ajustarJanela() {
        const aspeto = window.innerWidth / window.innerHeight;
        camera.left = -4.5 * aspeto;
        camera.right = 4.5 * aspeto;
        camera.top = 4.5;
        camera.bottom = -4.5;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }

    window.addEventListener('resize', ajustarJanela);
    ajustarJanela();

    return { cena, camera, renderer };
}
