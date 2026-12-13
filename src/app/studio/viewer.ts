import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

export type Viewer = Awaited<ReturnType<typeof mount>>;

// This mesh has two iris UV islands centered at (0.25, 0.5) and (0.75, 0.5).
function irisMap() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  for (const x of [128, 384]) {
    const gradient = ctx.createLinearGradient(0, 121, 0, 391);
    gradient.addColorStop(0, "#1b122e");
    gradient.addColorStop(0.36, "#513e85");
    gradient.addColorStop(0.75, "#b896fb");
    gradient.addColorStop(1, "#89eaff");
    ctx.fillStyle = gradient;
    ctx.fillRect(x - 128, 0, 256, 512);
    ctx.beginPath();
    ctx.ellipse(x, 256, 117, 127, 0, 0, 2 * Math.PI);
    ctx.strokeStyle = "#332147";
    ctx.lineWidth = 12;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(x, 252, 45, 65, 0, 0, 2 * Math.PI);
    ctx.fillStyle = "#271f43";
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x, 272, 27, 21, 0, 0, 2 * Math.PI);
    ctx.fillStyle = "#66559c";
    ctx.fill();
  }
  const texture = new T.CanvasTexture(canvas);
  texture.flipY = false;
  texture.colorSpace = T.SRGBColorSpace;
  return texture;
}

export async function mount(host: HTMLDivElement, data: ArrayBuffer) {
  const manager = new T.LoadingManager();
  manager.setURLModifier(() => {
    throw new Error("预览只支持内嵌资源。");
  });
  const { scene: model } = await new GLTFLoader(manager).parseAsync(data, "");
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context)
    throw new Error("浏览器未启用 WebGL 2，请使用支持硬件加速的浏览器。");
  const renderer = new T.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor(0, 0);
  host.appendChild(canvas);
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(29, 1, 0.01, 60);
  const controls = new OrbitControls(camera, canvas);
  controls.minDistance = 0.34;
  controls.maxDistance = 10;
  controls.minPolarAngle = 0.12;
  controls.maxPolarAngle = Math.PI - 0.12;
  controls.zoomSpeed = 0.85;
  const meshes: { mesh: T.Mesh; original: T.Material }[] = [];
  const clay = new T.MeshStandardMaterial({
    color: 0xdde6f2,
    roughness: 0.72,
    side: T.DoubleSide,
  });
  const wire = new T.MeshBasicMaterial({
    color: 0x64ddff,
    wireframe: true,
    transparent: true,
    opacity: 0.35,
  });
  const eyes = irisMap();
  model.traverse((obj) => {
    if (obj instanceof T.Mesh) {
      meshes.push({ mesh: obj, original: obj.material });
      if (obj.material.name === "Glints") {
        obj.material.emissive.setHex(0xf4faff);
      }
      if (obj.material.name === "Iris") {
        obj.material.color.setHex(0xffffff);
        obj.material.map = eyes;
        obj.material.roughness = 0.72;
      }
      if (obj.material.name === "Face") {
        obj.material.emissive.setHex(0xffd4cc);
        obj.material.emissiveIntensity = 0.27;
        obj.material.color.multiplyScalar(0.78);
      }
    }
  });
  scene.add(model);
  const light = (
    x: number,
    y: number,
    z: number,
    color: number,
    power: number,
  ) => {
    const sun = new T.DirectionalLight(color, power);
    sun.position.set(x, y, z);
    scene.add(sun);
  };
  scene.add(new T.HemisphereLight(0xdceaff, 0xcabaff, 1.1));
  light(-3, 5, 4, 0xfff5ec, 2.05);
  light(3, 1, -3, 0x60cdff, 3.3);
  light(-2, 1, -3, 0x9d78ff, 2.2);
  const base = new T.Group();
  for (const radius of [0.54, 0.57, 0.74]) {
    const ring = new T.Mesh(
      new T.RingGeometry(radius, radius + 0.003, 144),
      new T.MeshBasicMaterial({
        color: 0x87dfff,
        side: T.DoubleSide,
        transparent: true,
        opacity: radius === 0.54 ? 0.7 : 0.25,
      }),
    );
    ring.rotation.x = -Math.PI / 2;
    base.add(ring);
  }
  base.position.y = -0.004;
  scene.add(base);
  const render = () => renderer.render(scene, camera);
  controls.addEventListener("change", render);
  let portrait = false;
  function frame(near = false) {
    portrait = near;
    const distance = near
      ? Math.max(1.22, 0.88 / camera.aspect)
      : Math.max(4.75, 2.65 / camera.aspect);
    controls.target.set(0, near ? 1.48 : 0.84, 0);
    camera.position
      .copy(controls.target)
      .add(
        new T.Vector3(0.19, near ? 0.03 : 0.1, 1)
          .normalize()
          .multiplyScalar(distance),
      );
    controls.update();
    render();
  }
  function resize() {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    frame(portrait);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  return {
    frame,
    zoom(factor: number) {
      const r = T.MathUtils.clamp(
        controls.getDistance() * factor,
        controls.minDistance,
        controls.maxDistance,
      );
      camera.position.sub(controls.target).setLength(r).add(controls.target);
      controls.update();
      render();
    },
    mode(index: number) {
      for (const { mesh, original } of meshes) {
        mesh.material = index === 0 ? original : index === 1 ? clay : wire;
        mesh.visible = index === 0 || original.name !== "Lenses";
      }
      render();
    },
    dispose() {
      observer.disconnect();
      controls.removeEventListener("change", render);
      controls.dispose();
      eyes.dispose();
      for (const { mesh, original } of meshes) {
        mesh.geometry.dispose();
        original.dispose();
      }
      clay.dispose();
      wire.dispose();
      base.children.forEach((obj) => {
        if (obj instanceof T.Mesh) {
          obj.geometry.dispose();
          obj.material.dispose();
        }
      });
      renderer.dispose();
      canvas.remove();
    },
  };
}
