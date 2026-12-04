import * as THREE from 'three';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x080d1c);
scene.fog = new THREE.Fog(0x080d1c, 13, 30);

const camera = new THREE.PerspectiveCamera(
  55,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(0, 0, 10);
camera.lookAt(0, 0, 0);

const canvasElement = document.querySelector('#mi-canvas');
const renderer = new THREE.WebGLRenderer({
  canvas: canvasElement,
  antialias: true,
  alpha: false
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

const materialTurquesa = new THREE.MeshBasicMaterial({ color: 0x55e0d0 });
const materialMorado = new THREE.MeshBasicMaterial({ color: 0x9875ff });
const materialRosa = new THREE.MeshBasicMaterial({ color: 0xff78b7 });
const materialAzul = new THREE.MeshBasicMaterial({ color: 0x568dff });
const materialDorado = new THREE.MeshBasicMaterial({ color: 0xffca70 });
const materialOscuro = new THREE.MeshBasicMaterial({
  color: 0x101b35,
  wireframe: true,
  transparent: true,
  opacity: 0.55
});

const grupoCentral = new THREE.Group();
scene.add(grupoCentral);

const geometriaCaja = new THREE.BoxGeometry(1.65, 1.65, 1.65);
const cubo = new THREE.Mesh(geometriaCaja, materialTurquesa);
grupoCentral.add(cubo);

const geometriaBorde = new THREE.BoxGeometry(1.82, 1.82, 1.82);
const borde = new THREE.Mesh(geometriaBorde, materialOscuro);
grupoCentral.add(borde);

const esfera = new THREE.Mesh(new THREE.IcosahedronGeometry(0.58, 1), materialRosa);
esfera.position.set(0, 2.05, 0);
grupoCentral.add(esfera);

const octaedro = new THREE.Mesh(new THREE.OctahedronGeometry(0.72), materialMorado);
octaedro.position.set(-2.45, -0.15, 0);
grupoCentral.add(octaedro);

const torus = new THREE.Mesh(
  new THREE.TorusGeometry(0.72, 0.16, 16, 80),
  materialDorado
);
torus.position.set(2.35, 0.15, 0);
grupoCentral.add(torus);

const tetraedro = new THREE.Mesh(new THREE.TetrahedronGeometry(0.52), materialAzul);
tetraedro.position.set(1.8, -1.65, -0.4);
grupoCentral.add(tetraedro);

const aro = new THREE.Mesh(
  new THREE.TorusGeometry(3.25, 0.012, 8, 120),
  new THREE.MeshBasicMaterial({ color: 0x40547e, transparent: true, opacity: 0.8 })
);
aro.rotation.x = 1.12;
grupoCentral.add(aro);

const puntosGeometria = new THREE.BufferGeometry();
const posiciones = [];
for (let i = 0; i < 180; i++) {
  posiciones.push(
    (Math.random() - 0.5) * 15,
    (Math.random() - 0.5) * 9,
    (Math.random() - 0.5) * 7 - 2
  );
}
puntosGeometria.setAttribute('position', new THREE.Float32BufferAttribute(posiciones, 3));
const puntos = new THREE.Points(
  puntosGeometria,
  new THREE.PointsMaterial({ color: 0x8da8dc, size: 0.025, transparent: true, opacity: 0.7 })
);
scene.add(puntos);

const reloj = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);

  const tiempo = reloj.getElapsedTime();
  cubo.rotation.x += 0.004;
  cubo.rotation.y += 0.006;
  borde.rotation.x = cubo.rotation.x;
  borde.rotation.y = cubo.rotation.y;
  esfera.rotation.y += 0.009;
  esfera.position.y = 2.05 + Math.sin(tiempo * 1.4) * 0.13;
  octaedro.rotation.x += 0.007;
  octaedro.rotation.y += 0.008;
  torus.rotation.x += 0.006;
  torus.rotation.y += 0.004;
  tetraedro.rotation.x += 0.009;
  tetraedro.rotation.y += 0.006;
  aro.rotation.z += 0.0015;
  puntos.rotation.y = tiempo * 0.012;

  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});
