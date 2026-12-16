
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import './style.css';

// =====================================
// CANVAS
// =====================================

const canvas = document.querySelector('#canvas');

// =====================================
// ESCENA
// =====================================

const escena = new THREE.Scene();
escena.background = new THREE.Color(0x3cb371);

// =====================================
// CÁMARA
// =====================================

const camara = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camara.position.set(0, 5, 12);

// =====================================
// RENDERIZADOR
// =====================================

const renderizador = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true
});

renderizador.setSize(window.innerWidth, window.innerHeight);
renderizador.setPixelRatio(Math.min(window.devicePixelRatio, 2));

renderizador.shadowMap.enabled = true;
renderizador.shadowMap.type = THREE.PCFSoftShadowMap;

renderizador.outputColorSpace = THREE.SRGBColorSpace;
renderizador.toneMapping = THREE.ACESFilmicToneMapping;
renderizador.toneMappingExposure = 1.2;

// =====================================
// ILUMINACIÓN
// =====================================

const luzAmb = new THREE.AmbientLight(0xffffff, 0.6);
escena.add(luzAmb);

const luzSol = new THREE.DirectionalLight(0xffffff, 1.5);

luzSol.position.set(5, 10, 5);
luzSol.castShadow = true;

luzSol.shadow.mapSize.width = 2048;
luzSol.shadow.mapSize.height = 2048;

luzSol.shadow.camera.left = -10;
luzSol.shadow.camera.right = 10;
luzSol.shadow.camera.top = 10;
luzSol.shadow.camera.bottom = -10;

escena.add(luzSol);

// =====================================
// CONTROLES DE CÁMARA
// =====================================

const controls = new OrbitControls(
    camara,
    renderizador.domElement
);

controls.enableDamping = true;
controls.dampingFactor = 0.05;

controls.minDistance = 4;
controls.maxDistance = 25;

// =====================================
// SUELO
// =====================================

const geometriaSuelo = new THREE.PlaneGeometry(30, 30);

const materialSuelo = new THREE.MeshStandardMaterial({
    color: 0x267b48,
    roughness: 0.9
});

const suelo = new THREE.Mesh(
    geometriaSuelo,
    materialSuelo
);

suelo.rotation.x = -Math.PI / 2;
suelo.position.y = -0.12;
suelo.receiveShadow = true;

escena.add(suelo);

// =====================================
// PEDESTAL
// =====================================

const pedestalArriba = 0.8;
const pedestalFondo = 1.0;
const pedestalAltura = 0.2;
const pedestalSegmentos = 6;

const geometriaPedestal = new THREE.CylinderGeometry(
    pedestalArriba,
    pedestalFondo,
    pedestalAltura,
    pedestalSegmentos
);

const materialPedestal = new THREE.MeshStandardMaterial({
    color: 0x8B4513,
    roughness: 0.7
});

const pedestal = new THREE.Mesh(
    geometriaPedestal,
    materialPedestal
);

pedestal.position.y = 0;
pedestal.castShadow = true;
pedestal.receiveShadow = true;

escena.add(pedestal);

// =====================================
// CUBO 3D
// =====================================

const geometriaCubo = new THREE.BoxGeometry(1, 1, 1);

const materialCubo = new THREE.MeshStandardMaterial({
    color: 0x00ff00,
    roughness: 0.7,
    metalness: 0.1
});

const cubo = new THREE.Mesh(
    geometriaCubo,
    materialCubo
);

cubo.position.y = 0.7;
cubo.castShadow = true;
cubo.receiveShadow = true;

escena.add(cubo);

// =====================================
// ESFERA 3D
// =====================================

const esferaRadio = 0.3;
const esferaSegmentos = 32;

const geometriaEsfera = new THREE.SphereGeometry(
    esferaRadio,
    esferaSegmentos,
    esferaSegmentos
);

const materialEsfera = new THREE.MeshStandardMaterial({
    color: 0xff0000,
    roughness: 0.4
});

const esfera = new THREE.Mesh(
    geometriaEsfera,
    materialEsfera
);

esfera.position.set(0, 2.5, 0);

esfera.castShadow = true;
esfera.receiveShadow = true;

escena.add(esfera);

// =====================================
// REDIMENSIONAR VENTANA
// =====================================

window.addEventListener('resize', () => {

    camara.aspect = window.innerWidth / window.innerHeight;

    camara.updateProjectionMatrix();

    renderizador.setSize(
        window.innerWidth,
        window.innerHeight
    );

    renderizador.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

});

// =====================================
// ANIMACIÓN
// =====================================

function animar() {

    // Girar cubo
    cubo.rotation.y += 0.01;
    cubo.rotation.x += 0.005;

    // Girar esfera
    esfera.rotation.x += 0.01;
    esfera.rotation.y += 0.01;

    controls.update();

    renderizador.render(escena, camara);

}

renderizador.setAnimationLoop(animar);
