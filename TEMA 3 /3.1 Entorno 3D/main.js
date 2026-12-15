

import * as THREE from 'three';

// =====================================
// 1. CONFIGURACIÓN DE LA ESCENA
// =====================================

const contenedor = document.getElementById('escena');

const escena = new THREE.Scene();
escena.background = new THREE.Color(0x101522);

const camara = new THREE.PerspectiveCamera(
    45,
    contenedor.clientWidth / contenedor.clientHeight,
    0.1,
    1000
);

camara.position.set(0, 2, 12);
camara.lookAt(0, 0, 0);

const renderizador = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false
});

renderizador.setSize(
    contenedor.clientWidth,
    contenedor.clientHeight
);

renderizador.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

renderizador.shadowMap.enabled = true;
renderizador.shadowMap.type = THREE.PCFSoftShadowMap;

renderizador.outputColorSpace = THREE.SRGBColorSpace;
renderizador.toneMapping = THREE.ACESFilmicToneMapping;

contenedor.appendChild(renderizador.domElement);

// =====================================
// 2. ILUMINACIÓN
// =====================================

const luzAmbiental = new THREE.AmbientLight(
    0xffffff,
    2
);

escena.add(luzAmbiental);

const luzPrincipal = new THREE.DirectionalLight(
    0xffffff,
    3
);

luzPrincipal.position.set(3, 7, 8);
luzPrincipal.castShadow = true;

escena.add(luzPrincipal);

const luzAzul = new THREE.PointLight(
    0x397bff,
    25,
    15
);

luzAzul.position.set(-5, 2, 3);
escena.add(luzAzul);

// =====================================
// 3. MATERIALES
// =====================================

const materialNegro = new THREE.MeshStandardMaterial({
    color: 0x151515,
    metalness: 0.5,
    roughness: 0.35
});

const materialMetal = new THREE.MeshStandardMaterial({
    color: 0x687386,
    metalness: 0.8,
    roughness: 0.25
});

const materialRojo = new THREE.MeshStandardMaterial({
    color: 0xff0000,
    emissive: 0xff0000,
    emissiveIntensity: 2
});

const materialAmarillo = new THREE.MeshStandardMaterial({
    color: 0xffff00,
    emissive: 0xffff00,
    emissiveIntensity: 2
});

const materialVerde = new THREE.MeshStandardMaterial({
    color: 0x00ff00,
    emissive: 0x00ff00,
    emissiveIntensity: 2
});

// =====================================
// 4. CREAR SEMÁFORO 3D
// =====================================

const semaforo = new THREE.Group();

escena.add(semaforo);

// Caja principal

const caja = new THREE.Mesh(
    new THREE.BoxGeometry(1.35, 3.5, 0.9),
    materialNegro
);

caja.castShadow = true;
caja.receiveShadow = true;

semaforo.add(caja);

// Posición de las luces

const posiciones = [1.05, 0, -1.05];

const materialesLuces = [
    materialRojo,
    materialAmarillo,
    materialVerde
];

const luces = [];

for (let i = 0; i < 3; i++) {

    // Aro exterior

    const aro = new THREE.Mesh(
        new THREE.TorusGeometry(0.43, 0.07, 16, 48),
        materialMetal
    );

    aro.position.set(0, posiciones[i], 0.49);
    semaforo.add(aro);

    // Luz interior

    const luz = new THREE.Mesh(
        new THREE.SphereGeometry(0.34, 32, 32),
        materialesLuces[i]
    );

    luz.position.set(0, posiciones[i], 0.52);

    semaforo.add(luz);

    luces.push(luz);
}

// Soporte del semáforo

const poste = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.12, 2.5, 24),
    materialMetal
);

poste.position.set(0, -3, 0);
semaforo.add(poste);

// Base del poste

const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.65, 0.65, 0.25, 32),
    materialMetal
);

base.position.set(0, -4.25, 0);
semaforo.add(base);

// Ubicación del semáforo

semaforo.position.set(-3, 0, 0);

// =====================================
// 5. CREAR CORAZÓN 3D
// =====================================

const corazonGrupo = new THREE.Group();

escena.add(corazonGrupo);

// Forma del corazón

const formaCorazon = new THREE.Shape();

formaCorazon.moveTo(0, -1);

formaCorazon.bezierCurveTo(
    -0.2, -0.5,
    -1.8, 0.3,
    -1.4, 1.2
);

formaCorazon.bezierCurveTo(
    -1.1, 2.1,
    -0.1, 2.1,
    0, 1.35
);

formaCorazon.bezierCurveTo(
    0.1, 2.1,
    1.1, 2.1,
    1.4, 1.2
);

formaCorazon.bezierCurveTo(
    1.8, 0.3,
    0.2, -0.5,
    0, -1
);

// Extrusión para darle volumen

const geometriaCorazon = new THREE.ExtrudeGeometry(
    formaCorazon,
    {
        depth: 0.65,
        bevelEnabled: true,
        bevelSegments: 5,
        steps: 2,
        bevelSize: 0.12,
        bevelThickness: 0.12,
        curveSegments: 24
    }
);

geometriaCorazon.center();

const materialCorazon = new THREE.MeshPhysicalMaterial({
    color: 0xff1744,
    metalness: 0.25,
    roughness: 0.2,
    clearcoat: 1,
    clearcoatRoughness: 0.1
});

const corazon = new THREE.Mesh(
    geometriaCorazon,
    materialCorazon
);

corazon.castShadow = true;
corazon.receiveShadow = true;

corazonGrupo.add(corazon);

corazonGrupo.position.set(3, 0, 0);

// =====================================
// 6. SUELO
// =====================================

const suelo = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 30),
    new THREE.MeshStandardMaterial({
        color: 0x182238,
        roughness: 0.8
    })
);

suelo.rotation.x = -Math.PI / 2;
suelo.position.y = -4.5;
suelo.receiveShadow = true;

escena.add(suelo);

// =====================================
// 7. ANIMACIÓN DE LAS LUCES
// =====================================

let tiempoLuces = 0;
let estadoLuz = 0;

function actualizarLuces(delta) {

    tiempoLuces += delta;

    if (tiempoLuces >= 2) {

        tiempoLuces = 0;

        estadoLuz = (estadoLuz + 1) % 3;

        luces.forEach((luz, indice) => {

            luz.material = indice === estadoLuz
                ? materialesLuces[indice]
                : materialNegro;

        });
    }
}

// =====================================
// 8. ANIMACIÓN GENERAL
// =====================================

const reloj = new THREE.Clock();

function animar() {

    requestAnimationFrame(animar);

    const delta = reloj.getDelta();

    // Giro del semáforo

    semaforo.rotation.y += delta * 0.65;

    // Giro del corazón

    corazonGrupo.rotation.y += delta * 0.8;

    // Movimiento suave del corazón

    corazonGrupo.position.y =
        Math.sin(reloj.elapsedTime * 2) * 0.15;

    // Parpadeo y cambio de luces

    actualizarLuces(delta);

    renderizador.render(escena, camara);
}

animar();

// =====================================
// 9. ADAPTACIÓN A LA PANTALLA
// =====================================

window.addEventListener('resize', () => {

    const ancho = contenedor.clientWidth;
    const alto = contenedor.clientHeight;

    camara.aspect = ancho / alto;
    camara.updateProjectionMatrix();

    renderizador.setSize(ancho, alto);

    renderizador.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

});
