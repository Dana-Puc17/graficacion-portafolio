import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// =====================================================
// 1. CONFIGURACIÓN GENERAL
// =====================================================

const canvas = document.querySelector('#canvas');

if (!canvas) {
    throw new Error('No se encontró el canvas #canvas en index.html');
}

const escena = new THREE.Scene();
escena.background = new THREE.Color(0x080d1c);
escena.fog = new THREE.Fog(0x080d1c, 30, 55);

const camara = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camara.position.set(0, 8, 19);

// =====================================================
// 2. RENDERIZADOR
// =====================================================

const renderizador = new THREE.WebGLRenderer({
    canvas,
    antialias: true
});

renderizador.setSize(window.innerWidth, window.innerHeight);
renderizador.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderizador.shadowMap.enabled = true;
renderizador.shadowMap.type = THREE.PCFSoftShadowMap;
renderizador.outputColorSpace = THREE.SRGBColorSpace;

// =====================================================
// 3. CONTROLES
// =====================================================

const controls = new OrbitControls(camara, renderizador.domElement);

controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.target.set(0, 2, 0);
controls.minDistance = 5;
controls.maxDistance = 30;
controls.maxPolarAngle = Math.PI / 2.05;

// =====================================================
// 4. ILUMINACIÓN
// =====================================================

escena.add(new THREE.AmbientLight(0x9bbcff, 1.2));

const luzPrincipal = new THREE.DirectionalLight(0xffffff, 2);
luzPrincipal.position.set(5, 12, 8);
luzPrincipal.castShadow = true;
luzPrincipal.shadow.mapSize.set(2048, 2048);
escena.add(luzPrincipal);

const luzAzul = new THREE.PointLight(0x008cff, 30, 25);
luzAzul.position.set(-8, 5, 0);
escena.add(luzAzul);

const luzMorada = new THREE.PointLight(0x8a35ff, 30, 25);
luzMorada.position.set(8, 5, 0);
escena.add(luzMorada);

const luzCian = new THREE.PointLight(0x00e5ff, 25, 20);
luzCian.position.set(0, 5, -5);
escena.add(luzCian);

function crearLuz(color, intensidad, x, y, z) {
    const luz = new THREE.PointLight(color, intensidad, 12);
    luz.position.set(x, y, z);
    escena.add(luz);
    return luz;
}

// =====================================================
// 5. MATERIALES
// =====================================================

const materiales = {
    piso: new THREE.MeshStandardMaterial({
        color: 0x111b30,
        roughness: 0.3,
        metalness: 0.6
    }),

    pared: new THREE.MeshStandardMaterial({
        color: 0x18243c,
        roughness: 0.7,
        metalness: 0.3
    }),

    metal: new THREE.MeshStandardMaterial({
        color: 0x283c58,
        roughness: 0.3,
        metalness: 0.85
    }),

    azul: new THREE.MeshStandardMaterial({
        color: 0x0878c9,
        emissive: 0x003d78,
        emissiveIntensity: 0.8
    }),

    cian: new THREE.MeshStandardMaterial({
        color: 0x00d9ff,
        emissive: 0x00aaff,
        emissiveIntensity: 2
    }),

    morado: new THREE.MeshStandardMaterial({
        color: 0x7540db,
        emissive: 0x4010aa,
        emissiveIntensity: 1
    }),

    negro: new THREE.MeshStandardMaterial({
        color: 0x050a15,
        metalness: 0.6,
        roughness: 0.4
    }),

    verde: new THREE.MeshStandardMaterial({
        color: 0x00ff91,
        emissive: 0x00bb66,
        emissiveIntensity: 1.5
    })
};

// =====================================================
// 6. FUNCIONES GENERALES
// =====================================================

const objetosInteractivos = [];
const objetosAnimados = [];
const paquetesDatos = [];

function crearCaja(
    ancho,
    alto,
    profundidad,
    material,
    x,
    y,
    z
) {
    const objeto = new THREE.Mesh(
        new THREE.BoxGeometry(ancho, alto, profundidad),
        material
    );

    objeto.position.set(x, y, z);
    objeto.castShadow = true;
    objeto.receiveShadow = true;

    escena.add(objeto);

    return objeto;
}

function agregarObjetoInteractivo(objeto, titulo, texto) {
    objeto.userData.informacion = { titulo, texto };
    objetosInteractivos.push(objeto);
    return objeto;
}

// =====================================================
// 7. ESTRUCTURA DEL CENTRO DE DATOS
// =====================================================

// Piso
crearCaja(26, 0.4, 15, materiales.piso, 0, -0.3, 0);

// Pared trasera
crearCaja(26, 8, 0.4, materiales.pared, 0, 3.7, -7.5);

// Paredes laterales
crearCaja(0.4, 8, 15, materiales.pared, -13, 3.7, 0);
crearCaja(0.4, 8, 15, materiales.pared, 13, 3.7, 0);

// =====================================================
// 8. PISO TECNOLÓGICO
// =====================================================

for (let x = -12; x <= 12; x += 2) {
    crearCaja(
        0.025, 0.025, 14,
        materiales.azul,
        x, -0.07, 0
    );
}

for (let z = -6; z <= 6; z += 2) {
    crearCaja(
        26, 0.025, 0.025,
        materiales.azul,
        0, -0.07, z
    );
}

// =====================================================
// 9. TECHO Y LÁMPARAS
// =====================================================

crearCaja(26, 0.25, 15, materiales.negro, 0, 7.8, 0);

for (let x = -10; x <= 10; x += 5) {
    crearCaja(
        3, 0.08, 0.2,
        materiales.cian,
        x, 7.5, -2
    );

    crearLuz(0x00bfff, 8, x, 7, -2);
}

// =====================================================
// 10. LETREROS CORREGIDOS
// =====================================================

function crearTexto(texto, x, y, z, color = '#55dcff') {

    const lienzo = document.createElement('canvas');
    const ctx = lienzo.getContext('2d');

    lienzo.width = 1024;
    lienzo.height = 256;

    ctx.clearRect(0, 0, lienzo.width, lienzo.height);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Ajustar automáticamente el tamaño
    let tamaño = 90;

    do {
        ctx.font = `bold ${tamaño}px Arial`;
        tamaño--;
    } while (
        ctx.measureText(texto).width > 950 &&
        tamaño > 25
    );

    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 12;

    ctx.fillText(texto, 512, 128);

    const textura = new THREE.CanvasTexture(lienzo);
    textura.colorSpace = THREE.SRGBColorSpace;

    const material = new THREE.MeshBasicMaterial({
        map: textura,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false
    });

    const letrero = new THREE.Mesh(
        new THREE.PlaneGeometry(6.5, 1.55),
        material
    );

    letrero.position.set(x, y, z);

    escena.add(letrero);

    return letrero;
}

// Los tres títulos completos
crearTexto('CENTRO DE DATOS', -8, 6.4, -7.22);
crearTexto('INFRAESTRUCTURA DE RED', 0, 6.4, -7.22);
crearTexto('CIBERSEGURIDAD', 8, 6.4, -7.22);

// =====================================================
// 11. PANEL INSTITUCIONAL DELANTERO
// =====================================================

function cargarImagen(ruta) {

    return new Promise((resolve, reject) => {

        const imagen = new Image();

        imagen.onload = () => resolve(imagen);

        imagen.onerror = () => reject(
            new Error('No se pudo encontrar la imagen: ' + ruta)
        );

        imagen.src = ruta;
    });
}

function dibujarLogo(ctx, imagen, x, y, ancho, alto) {

    const escala = Math.min(
        ancho / imagen.width,
        alto / imagen.height
    );

    const nuevoAncho = imagen.width * escala;
    const nuevoAlto = imagen.height * escala;

    ctx.drawImage(
        imagen,
        x + (ancho - nuevoAncho) / 2,
        y + (alto - nuevoAlto) / 2,
        nuevoAncho,
        nuevoAlto
    );
}

async function crearPanelInstitucional() {

    const lienzo = document.createElement('canvas');

    lienzo.width = 1800;
    lienzo.height = 700;

    const ctx = lienzo.getContext('2d');

    // Fondo
    const fondo = ctx.createLinearGradient(0, 0, 1800, 700);

    fondo.addColorStop(0, '#07152b');
    fondo.addColorStop(0.5, '#142c50');
    fondo.addColorStop(1, '#07152b');

    ctx.fillStyle = fondo;
    ctx.fillRect(0, 0, 1800, 700);

    // Marco luminoso
    ctx.strokeStyle = '#35d5ff';
    ctx.lineWidth = 12;
    ctx.strokeRect(12, 12, 1776, 676);

    // Título
    ctx.textAlign = 'center';
    ctx.fillStyle = '#54ddff';
    ctx.font = 'bold 55px Arial';

    ctx.fillText(
        'CENTRO DE DATOS Y CIBERSEGURIDAD',
        900, 95
    );

    ctx.fillStyle = '#ffffff';
    ctx.font = '30px Arial';

    ctx.fillText(
        'ENTORNO VIRTUAL INTERACTIVO 3D',
        900, 145
    );

    // Espacios de logotipos
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(65, 190, 340, 350);
    ctx.fillRect(1395, 190, 340, 350);

    // Cargar ambos logotipos
    const resultados = await Promise.allSettled([
        cargarImagen('/logos/logo-institucion.png'),
        cargarImagen('/logos/logo-carrera..png')
    ]);

    // Logotipo institucional
    if (resultados[0].status === 'fulfilled') {

        dibujarLogo(
            ctx,
            resultados[0].value,
            80, 205, 310, 320
        );

    } else {

        console.error(resultados[0].reason);

        ctx.fillStyle = '#152b4b';
        ctx.font = 'bold 25px Arial';

        ctx.fillText(
            'LOGO INSTITUCIONAL',
            235, 365
        );
    }

    // Logotipo de la carrera
    if (resultados[1].status === 'fulfilled') {

        dibujarLogo(
            ctx,
            resultados[1].value,
            1410, 205, 310, 320
        );

    } else {

        console.error(resultados[1].reason);

        ctx.fillStyle = '#152b4b';
        ctx.font = 'bold 25px Arial';

        ctx.fillText(
            'LOGO DE LA CARRERA',
            1565, 365
        );
    }

    // Datos académicos
    ctx.textAlign = 'left';

    ctx.fillStyle = '#54ddff';
    ctx.font = 'bold 42px Arial';

    ctx.fillText('DATOS DEL PROYECTO', 475, 230);

    ctx.fillRect(475, 255, 850, 4);

    const datos = [
        ['ALUMNA:', 'Dana Maria Puc Cauich'],
        ['ASIGNATURA:', 'Graficación'],
        ['SEMESTRE:', '3'],
        ['GRUPO:', 'A'],
        ['CARRERA:', 'Ing. en Sistemas Computacionales'],
        ['DOCENTE:', 'MTI. Paloma Gongora Sabido']
    ];

    datos.forEach((dato, indice) => {

        const y = 315 + indice * 55;

        ctx.font = 'bold 27px Arial';
        ctx.fillStyle = '#54ddff';
        ctx.fillText(dato[0], 475, y);

        ctx.font = '29px Arial';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(dato[1], 720, y);
    });

    // Texto inferior
    ctx.textAlign = 'center';
    ctx.fillStyle = '#54ddff';
    ctx.font = 'bold 26px Arial';

    ctx.fillText(
        'INGENIERÍA EN SISTEMAS COMPUTACIONALES',
        900, 640
    );

    // Crear textura
    const textura = new THREE.CanvasTexture(lienzo);
    textura.colorSpace = THREE.SRGBColorSpace;
    textura.anisotropy = renderizador.capabilities.getMaxAnisotropy();

    const materialPanel = new THREE.MeshBasicMaterial({
        map: textura,
        side: THREE.DoubleSide
    });

    // ==========================================
    // ÚNICO PANEL DELANTERO
    // ==========================================

    const marco = new THREE.Mesh(
        new THREE.BoxGeometry(7.5, 3.1, 0.22),
        materiales.metal
    );

    marco.position.set(-8.7, 3.15, 5.4);
    marco.castShadow = true;

    escena.add(marco);

    const pantalla = new THREE.Mesh(
        new THREE.PlaneGeometry(7.25, 2.85),
        materialPanel
    );

    pantalla.position.set(-8.7, 3.15, 5.525);

    escena.add(pantalla);

    // Soporte
    crearCaja(
        0.22, 1.85, 0.22,
        materiales.metal,
        -8.7, 0.95, 5.4
    );

    // Base
    crearCaja(
        1.5, 0.16, 0.9,
        materiales.metal,
        -8.7, -0.02, 5.4
    );

    // Iluminación
    crearLuz(0x00cfff, 16, -10.5, 3.2, 5);
    crearLuz(0x7540ff, 16, -6.9, 3.2, 5);

    console.log('Panel institucional frontal creado');

}

// =====================================================
// 12. ESTACIÓN 1: CENTRO DE DATOS
// =====================================================

function crearServidor(x, z) {

    const rack = new THREE.Group();

    const estructura = new THREE.Mesh(
        new THREE.BoxGeometry(1.6, 4.5, 1.2),
        materiales.metal
    );

    estructura.position.y = 2.25;
    rack.add(estructura);

    const puerta = new THREE.Mesh(
        new THREE.BoxGeometry(1.35, 4.2, 0.06),
        materiales.negro
    );

    puerta.position.set(0, 2.25, 0.63);
    rack.add(puerta);

    for (let i = 0; i < 5; i++) {

        const servidor = new THREE.Mesh(
            new THREE.BoxGeometry(1.15, 0.55, 0.08),
            materiales.azul
        );

        servidor.position.set(0, 0.65 + i * 0.78, 0.7);
        rack.add(servidor);

        const led = new THREE.Mesh(
            new THREE.SphereGeometry(0.06, 12, 12),
            materiales.verde
        );

        led.position.set(0.4, 0.65 + i * 0.78, 0.77);

        rack.add(led);
        objetosAnimados.push(led);
    }

    rack.position.set(x, 0, z);
    escena.add(rack);

    return rack;
}

crearServidor(-10, -3);
crearServidor(-8, -3);
crearServidor(-6, -3);

const servidorInfo = crearCaja(
    0.8, 0.8, 0.8,
    materiales.cian,
    -8, 5, -3
);

agregarObjetoInteractivo(
    servidorInfo,
    'Centro de Datos',
    'Un centro de datos es una instalación que almacena, procesa y administra información mediante servidores y sistemas de almacenamiento. Permite mantener disponibles los servicios digitales.'
);

// =====================================================
// 13. ESTACIÓN 2: INFRAESTRUCTURA DE RED
// =====================================================

crearCaja(
    5, 0.2, 2,
    materiales.metal,
    0, 1.5, -2
);

for (const x of [-2.2, 2.2]) {

    for (const z of [-2.7, -1.3]) {

        crearCaja(
            0.15, 1.5, 0.15,
            materiales.metal,
            x, 0.75, z
        );
    }
}

// Monitores
for (let i = 0; i < 3; i++) {

    const monitor = new THREE.Group();

    const pantallaMonitor = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 0.8, 0.1),
        materiales.azul
    );

    pantallaMonitor.position.y = 0.55;
    monitor.add(pantallaMonitor);

    const soporte = new THREE.Mesh(
        new THREE.BoxGeometry(0.1, 0.5, 0.1),
        materiales.metal
    );

    monitor.add(soporte);

    monitor.position.set(-1.5 + i * 1.5, 1.7, -2.2);

    escena.add(monitor);
}

// Router
const router = crearCaja(
    1.5, 0.35, 0.8,
    materiales.morado,
    0, 1.9, -4
);

agregarObjetoInteractivo(
    router,
    'Infraestructura de Red',
    'La infraestructura de red está formada por routers, switches, cables y dispositivos que permiten la comunicación y transferencia de información entre computadoras y servidores.'
);

// Antenas
for (let i = -1; i <= 1; i++) {

    const antena = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.035, 0.8, 12),
        materiales.negro
    );

    antena.position.set(i * 0.45, 2.45, -4);
    escena.add(antena);
}

// =====================================================
// 14. ESTACIÓN 3: CIBERSEGURIDAD
// =====================================================

crearCaja(
    4, 1.2, 1.2,
    materiales.metal,
    8, 0.8, -3
);

const pantallaCyber = crearCaja(
    3, 1.7, 0.15,
    materiales.negro,
    8, 3, -3
);

agregarObjetoInteractivo(
    pantallaCyber,
    'Laboratorio de Ciberseguridad',
    'La ciberseguridad protege sistemas, redes y datos frente a accesos no autorizados, ataques y amenazas digitales. Utiliza monitoreo, autenticación, cifrado y herramientas de prevención.'
);

// Paneles laterales
for (let i = 0; i < 2; i++) {

    crearCaja(
        1.1, 1.1, 0.12,
        materiales.morado,
        6.8 + i * 2.4, 2, -3.5
    );
}

// Escudo digital
const escudo = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.9),
    materiales.cian
);

escudo.position.set(8, 4.5, -3);
escena.add(escudo);

agregarObjetoInteractivo(
    escudo,
    'Protección Digital',
    'Los mecanismos de protección digital ayudan a mantener la confidencialidad, integridad y disponibilidad de la información.'
);

objetosAnimados.push(escudo);

// =====================================================
// 15. PAQUETES DE DATOS
// =====================================================

for (let i = 0; i < 12; i++) {

    const paquete = new THREE.Mesh(
        new THREE.SphereGeometry(0.09, 12, 12),
        materiales.cian
    );

    paquete.position.set(
        -8 + Math.random() * 16,
        2.5,
        -2
    );

    escena.add(paquete);
    paquetesDatos.push(paquete);
}

// =====================================================
// 16. PARTÍCULAS
// =====================================================

const posiciones = [];

for (let i = 0; i < 250; i++) {

    posiciones.push(
        (Math.random() - 0.5) * 30,
        Math.random() * 8,
        (Math.random() - 0.5) * 18
    );
}

const geometriaParticulas = new THREE.BufferGeometry();

geometriaParticulas.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(posiciones, 3)
);

const particulas = new THREE.Points(
    geometriaParticulas,
    new THREE.PointsMaterial({
        color: 0x55baff,
        size: 0.035,
        transparent: true,
        opacity: 0.7
    })
);

escena.add(particulas);

// =====================================================
// 17. INFORMACIÓN INTERACTIVA
// =====================================================

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

const panelInfo = document.querySelector('#panel-informacion');
const tituloInfo = document.querySelector('#titulo-info');
const textoInfo = document.querySelector('#texto-info');
const cerrarInfo = document.querySelector('#cerrar-info');

window.addEventListener('click', evento => {

    if (evento.target.closest(
        '.panel-lateral, .panel-informacion, .encabezado, .pie-pantalla'
    )) {
        return;
    }

    mouse.x = (evento.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(evento.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camara);

    const intersecciones = raycaster.intersectObjects(
        objetosInteractivos,
        true
    );

    if (!intersecciones.length) return;

    let objeto = intersecciones[0].object;

    while (objeto && !objeto.userData.informacion) {
        objeto = objeto.parent;
    }

    if (!objeto || !objeto.userData.informacion) return;

    if (panelInfo && tituloInfo && textoInfo) {

        tituloInfo.textContent = objeto.userData.informacion.titulo;
        textoInfo.textContent = objeto.userData.informacion.texto;

        panelInfo.classList.remove('oculto');
    }
});

if (cerrarInfo && panelInfo) {

    cerrarInfo.addEventListener('click', () => {
        panelInfo.classList.add('oculto');
    });
}

// =====================================================
// 18. MOVIMIENTO DE CÁMARA
// =====================================================

const teclas = {};

window.addEventListener('keydown', evento => {

    teclas[evento.key.toLowerCase()] = true;
});

window.addEventListener('keyup', evento => {

    teclas[evento.key.toLowerCase()] = false;
});

function moverCamara() {

    const velocidad = 0.12;

    const direccion = new THREE.Vector3();

    camara.getWorldDirection(direccion);
    direccion.y = 0;
    direccion.normalize();

    const derecha = new THREE.Vector3()
        .crossVectors(direccion, camara.up)
        .normalize();

    const movimiento = new THREE.Vector3();

    if (teclas.w || teclas.arrowup) movimiento.add(direccion);
    if (teclas.s || teclas.arrowdown) movimiento.sub(direccion);
    if (teclas.a || teclas.arrowleft) movimiento.add(derecha);
    if (teclas.d || teclas.arrowright) movimiento.sub(derecha);

    if (movimiento.lengthSq() > 0) {

        movimiento.normalize().multiplyScalar(velocidad);

        camara.position.add(movimiento);
        controls.target.add(movimiento);
    }
}

// =====================================================
// 19. RECORRIDO GUIADO
// =====================================================

const estaciones = [

    {
        posicion: new THREE.Vector3(-8, 6, 7),
        objetivo: new THREE.Vector3(-8, 2, -3)
    },

    {
        posicion: new THREE.Vector3(0, 6, 7),
        objetivo: new THREE.Vector3(0, 2, -3)
    },

    {
        posicion: new THREE.Vector3(8, 6, 7),
        objetivo: new THREE.Vector3(8, 2, -3)
    }

];

let recorridoActivo = false;
let estacionActual = 0;

function visitarEstacion(indice) {

    if (!estaciones[indice]) return;

    estacionActual = indice;
    recorridoActivo = true;

    document.querySelectorAll('.boton-estacion').forEach(
        (boton, i) => {
            boton.classList.toggle(
                'seleccionado',
                i === indice
            );
        }
    );
}

document.querySelectorAll('.boton-estacion').forEach(boton => {

    boton.addEventListener('click', () => {
        visitarEstacion(Number(boton.dataset.station));
    });
});

const botonLibre = document.querySelector('#modo-libre');
const botonGuiado = document.querySelector('#modo-guiado');

if (botonLibre) {

    botonLibre.addEventListener('click', () => {

        recorridoActivo = false;

        botonLibre.classList.add('activo');

        if (botonGuiado) botonGuiado.classList.remove('activo');

        document.querySelectorAll('.boton-estacion').forEach(boton => {
            boton.classList.remove('seleccionado');
        });
    });
}

if (botonGuiado) {

    botonGuiado.addEventListener('click', () => {

        if (botonLibre) botonLibre.classList.remove('activo');

        botonGuiado.classList.add('activo');

        visitarEstacion(0);
    });
}

function actualizarRecorrido() {

    if (!recorridoActivo) return;

    const estacion = estaciones[estacionActual];

    camara.position.lerp(estacion.posicion, 0.025);
    controls.target.lerp(estacion.objetivo, 0.025);
}

// =====================================================
// 20. ANIMACIONES
// =====================================================

const reloj = new THREE.Clock();

function animar() {

    const tiempo = reloj.getElapsedTime();

    objetosAnimados.forEach((objeto, indice) => {

        if (objeto === escudo) {

            objeto.rotation.y = tiempo * 0.6;

        } else {

            objeto.material.emissiveIntensity =
                1 + Math.sin(tiempo * 3 + indice) * 0.4;
        }
    });

    paquetesDatos.forEach((paquete, indice) => {

        paquete.position.x =
            -8 + ((tiempo * 1.5 + indice * 1.5) % 16);

        paquete.position.y =
            2.5 + Math.sin(tiempo * 2 + indice) * 0.4;
    });

    particulas.rotation.y = tiempo * 0.015;

    luzAzul.intensity = 25 + Math.sin(tiempo * 2) * 5;
    luzMorada.intensity = 30 + Math.sin(tiempo * 1.5) * 5;

    moverCamara();
    actualizarRecorrido();

    controls.update();

    renderizador.render(escena, camara);
}

// =====================================================
// 21. AJUSTE DE PANTALLA
// =====================================================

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

// =====================================================
// 22. INICIAR EL PROYECTO
// =====================================================

async function iniciarProyecto() {

    const pantallaCarga = document.querySelector('#pantalla-carga');

    try {

        // Crear panel y esperar la respuesta de las imágenes
        await crearPanelInstitucional();

        console.log('Panel institucional listo');

    } catch (error) {

        console.error('Error al crear el panel:', error);

    } finally {

        // Nunca dejar la pantalla de carga bloqueada
        if (pantallaCarga) {
            pantallaCarga.classList.add('oculto');
        }
    }
}

// Iniciar animación
renderizador.setAnimationLoop(animar);

// Iniciar panel
iniciarProyecto();

console.log('CENTRO DE DATOS Y CIBERSEGURIDAD INICIADO');