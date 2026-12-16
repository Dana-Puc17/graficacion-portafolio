
import * as THREE from 'three';
import './style.css';

// ESCENA
const contenedor = document.getElementById('escena');

if (!contenedor) {
    throw new Error('No se encontró el contenedor escena');
}

const escena = new THREE.Scene();
escena.background = new THREE.Color(0x101827);

// CÁMARA
const camara = new THREE.PerspectiveCamera(
    45,
    contenedor.clientWidth / contenedor.clientHeight,
    0.1,
    1000
);

camara.position.set(0, 5, 15);
camara.lookAt(0, 2, 0);

// RENDERIZADOR
const renderizador = new THREE.WebGLRenderer({
    antialias: true
});

renderizador.setSize(
    contenedor.clientWidth,
    contenedor.clientHeight
);

renderizador.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderizador.shadowMap.enabled = true;
renderizador.shadowMap.type = THREE.PCFSoftShadowMap;

contenedor.appendChild(renderizador.domElement);

// ILUMINACIÓN
const luzAmbiente = new THREE.AmbientLight(0xffffff, 2);
escena.add(luzAmbiente);

const luzPrincipal = new THREE.DirectionalLight(0xffffff, 3);
luzPrincipal.position.set(5, 10, 8);
luzPrincipal.castShadow = true;
escena.add(luzPrincipal);

// PISO
const piso = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 30),
    new THREE.MeshStandardMaterial({
        color: 0x26374d,
        roughness: 0.8
    })
);

piso.rotation.x = -Math.PI / 2;
piso.position.y = -0.1;
piso.receiveShadow = true;
escena.add(piso);

// GRUPO DEL SEMÁFORO
const semaforo = new THREE.Group();
semaforo.position.x = -3.5;
escena.add(semaforo);

// POSTE
const poste = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.12, 4, 24),
    new THREE.MeshStandardMaterial({ color: 0x777777 })
);

poste.position.y = 2;
poste.castShadow = true;
semaforo.add(poste);

// CUERPO DEL SEMÁFORO
const cuerpo = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 3.5, 0.9),
    new THREE.MeshStandardMaterial({ color: 0x151515 })
);

cuerpo.position.y = 4.5;
cuerpo.castShadow = true;
semaforo.add(cuerpo);

// LUCES DEL SEMÁFORO
const luces = [];

const colores = [
    0xff2020,
    0xffcc00,
    0x00ff55
];

for (let i = 0; i < 3; i++) {

    const luz = new THREE.Mesh(
        new THREE.SphereGeometry(0.38, 32, 32),
        new THREE.MeshStandardMaterial({
            color: colores[i],
            emissive: colores[i],
            emissiveIntensity: 1.5
        })
    );

    luz.position.set(0, 5.5 - i * 1.05, 0.5);

    semaforo.add(luz);
    luces.push(luz);
}

// GRUPO DEL CORAZÓN
const corazon = new THREE.Group();
corazon.position.x = 3.5;
corazon.position.y = 3;
escena.add(corazon);

// FORMA DEL CORAZÓN
const forma = new THREE.Shape();

forma.moveTo(0, 0.4);
forma.bezierCurveTo(-1.5, 1.8, -2.5, 0.5, 0, -1.7);
forma.bezierCurveTo(2.5, 0.5, 1.5, 1.8, 0, 0.4);

const geometriaCorazon = new THREE.ExtrudeGeometry(forma, {
    depth: 0.6,
    bevelEnabled: true,
    bevelSegments: 5,
    steps: 2,
    bevelSize: 0.12,
    bevelThickness: 0.12,
    curveSegments: 24
});

geometriaCorazon.center();

const materialCorazon = new THREE.MeshStandardMaterial({
    color: 0xff1744,
    metalness: 0.25,
    roughness: 0.3
});

const objetoCorazon = new THREE.Mesh(
    geometriaCorazon,
    materialCorazon
);

objetoCorazon.scale.set(1.1, 1.1, 1.1);
objetoCorazon.castShadow = true;

corazon.add(objetoCorazon);

// BASES
function crearBase(x) {

    const base = new THREE.Mesh(
        new THREE.CylinderGeometry(1.2, 1.4, 0.25, 32),
        new THREE.MeshStandardMaterial({
            color: 0x52677e,
            metalness: 0.5,
            roughness: 0.4
        })
    );

    base.position.set(x, 0.05, 0);
    base.castShadow = true;
    escena.add(base);
}

crearBase(-3.5);
crearBase(3.5);

// RELOJ DE ANIMACIÓN
const reloj = new THREE.Clock();

// ANIMACIÓN
function animar() {

    requestAnimationFrame(animar);

    const tiempo = reloj.getElapsedTime();

    // Rotación del semáforo
    semaforo.rotation.y = tiempo * 0.7;

    // Rotación del corazón
    corazon.rotation.y = tiempo * 0.8;
    corazon.rotation.x = Math.sin(tiempo) * 0.15;

    // Parpadeo de luces
    luces.forEach((luz, i) => {

        const parpadeo = Math.sin(tiempo * 3 + i * 2) > 0;

        luz.material.emissiveIntensity =
            parpadeo ? 2.5 : 0.3;

        luz.scale.setScalar(parpadeo ? 1.1 : 0.9);
    });

    renderizador.render(escena, camara);
}

animar();

// AJUSTAR TAMAÑO
window.addEventListener('resize', () => {

    const ancho = contenedor.clientWidth;
    const alto = contenedor.clientHeight;

    camara.aspect = ancho / alto;
    camara.updateProjectionMatrix();

    renderizador.setSize(ancho, alto);
});
