import * as THREE from 'three';

const BLUE = 0x0663fc, CYAN = 0x16b9ed;

function boot(host, camZ) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(42, 1, .1, 100);
  cam.position.z = camZ;
  const size = () => { const w = host.clientWidth || 1, h = host.clientHeight || 1; renderer.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  const ro = new ResizeObserver(size); ro.observe(host); size();
  const mouse = { x: 0, y: 0 };
  const move = (e) => { mouse.x = e.clientX / innerWidth - .5; mouse.y = e.clientY / innerHeight - .5; };
  addEventListener('pointermove', move, { passive: true });
  let visible = true, raf;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(host);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clock = new THREE.Clock(); let t = 0;
  const run = (tick) => { const loop = () => { raf = requestAnimationFrame(loop); const dt = Math.min(.05, clock.getDelta()); if (!visible) return; if (!calm) t += dt; tick(t, mouse); renderer.render(scene, cam); }; loop(); };
  const dispose = () => {
    cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener('pointermove', move);
    scene.traverse((o) => { o.geometry?.dispose(); [].concat(o.material || []).forEach((m) => { m.map?.dispose(); m.dispose(); }); });
    renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove();
  };
  return { scene, cam, run, dispose };
}
function dot() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, '#fff'); r.addColorStop(.35, '#ffffffcc'); r.addColorStop(1, '#ffffff00');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
}

/* Hero: a rolling field of data points with floating glass solids. */
export function heroScene(host) {
  const k = boot(host, 14); const tex = dot();
  const NX = 90, NZ = 46, pos = new Float32Array(NX * NZ * 3), col = new Float32Array(NX * NZ * 3);
  const a = new THREE.Color(BLUE), b = new THREE.Color(CYAN), c = new THREE.Color();
  for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) { const n = i * NZ + j; pos[n * 3] = (i - NX / 2) * .42; pos[n * 3 + 2] = (j - NZ / 2) * .42; c.lerpColors(a, b, i / NX); col.set([c.r, c.g, c.b], n * 3); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const field = new THREE.Points(geo, new THREE.PointsMaterial({ size: .1, map: tex, vertexColors: true, transparent: true, opacity: .75, depthWrite: false }));
  field.position.y = -4; k.scene.add(field);
  k.scene.add(new THREE.AmbientLight(0xffffff, 1.6)); const sun = new THREE.DirectionalLight(0xffffff, 2); sun.position.set(3, 6, 8); k.scene.add(sun);
  const geos = [new THREE.BoxGeometry(1, 1, 1), new THREE.IcosahedronGeometry(.7, 0), new THREE.TorusGeometry(.55, .2, 16, 40), new THREE.OctahedronGeometry(.75)];
  const solids = [[-9, 2.6, -2], [9.2, 3.1, -3], [-10.5, -1.2, 0], [10.4, -.6, -1], [-6.5, 4.8, -7], [6.8, 5.2, -8]].map((p, i) => {
    const m = new THREE.Mesh(geos[i % 4], new THREE.MeshPhysicalMaterial({ color: i % 2 ? CYAN : BLUE, roughness: .15, metalness: .1, transparent: true, opacity: .55, clearcoat: 1 }));
    m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 20), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .7 })));
    m.position.set(...p); m.userData.y = p[1]; k.scene.add(m); return m;
  });
  k.run((t, mouse) => {
    for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) pos[(i * NZ + j) * 3 + 1] = Math.sin(i * .22 + t * .9) * .45 + Math.cos(j * .3 + t * .7) * .4;
    geo.attributes.position.needsUpdate = true;
    const narrow = k.cam.aspect < 1;
    solids.forEach((m, i) => { m.visible = !narrow; m.rotation.x = t * .25 + i; m.rotation.y = t * .32 + i * 2; m.position.y = m.userData.y + Math.sin(t * .8 + i * 1.7) * .3; });
    k.cam.position.x += (mouse.x * 2.4 - k.cam.position.x) * .04; k.cam.position.y += (-mouse.y * 1.4 + .6 - k.cam.position.y) * .04; k.cam.lookAt(0, 0, 0);
  });
  return k.dispose;
}

/* The loop: seven stations on a tilted ring with packets travelling between them. HTML labels follow. */
export function loopScene(host, count, getActive) {
  const k = boot(host, 15); const tex = dot();
  const ring = new THREE.Group(); k.scene.add(ring);
  k.scene.add(new THREE.AmbientLight(0xffffff, 1.2)); const sun = new THREE.PointLight(0x7fc4ff, 90); sun.position.set(0, 4, 4); k.scene.add(sun);
  const R = 6, ang = (i) => (i / count) * Math.PI * 2, at = (a, r = R) => new THREE.Vector3(Math.sin(a) * r, 0, Math.cos(a) * r);
  const torus = (r, tube, color, opacity) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 8, 220), new THREE.MeshBasicMaterial({ color, transparent: true, opacity })); m.rotation.x = Math.PI / 2; ring.add(m); };
  torus(R, .035, BLUE, .9); torus(R * .62, .012, 0xffffff, .12); torus(R * 1.32, .012, 0xffffff, .1);
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5, 1), new THREE.MeshStandardMaterial({ color: BLUE, roughness: .25, metalness: .4, flatShading: true, emissive: 0x022a70 }));
  const shell = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(2.15, 1)), new THREE.LineBasicMaterial({ color: CYAN, transparent: true, opacity: .35 }));
  ring.add(core, shell);
  const nodes = Array.from({ length: count }, (_, i) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(.48, .48, .3, 40), new THREE.MeshStandardMaterial({ color: 0x2b4170, roughness: .35, metalness: .5 })); m.position.copy(at(ang(i))); ring.add(m);
    ring.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), at(ang(i))]), new THREE.LineBasicMaterial({ color: CYAN, transparent: true, opacity: .14 })));
    return m;
  });
  const P = 140, pp = new Float32Array(P * 3), pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  ring.add(new THREE.Points(pg, new THREE.PointsMaterial({ size: .3, map: tex, color: 0x8fdcff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })));
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: BLUE, transparent: true, opacity: .9, depthWrite: false, blending: THREE.AdditiveBlending })); halo.scale.setScalar(3.4); ring.add(halo);
  const v = new THREE.Vector3(); let spin = 0;
  k.run((t, mouse) => {
    const active = getActive(), narrow = k.cam.aspect < 1;
    k.cam.position.set(mouse.x * 1.6, narrow ? 15 : 7.4 - mouse.y, narrow ? 23 : 13.8); k.cam.lookAt(0, -.4, 0); k.cam.updateMatrixWorld();
    let d = -ang(active) - spin; d = Math.atan2(Math.sin(d), Math.cos(d)); spin += d * .05; ring.rotation.y = spin;
    for (let i = 0; i < P; i++) { const p = at((i / P + t * .05) * Math.PI * 2, R + Math.sin(i * 7.3) * .14); pp.set([p.x, Math.cos(i * 3.1) * .14, p.z], i * 3); }
    pg.attributes.position.needsUpdate = true;
    core.rotation.y = t * .4; shell.rotation.y = -t * .2; shell.rotation.x = t * .12;
    halo.position.copy(nodes[active].position); ring.updateMatrixWorld();
    nodes.forEach((m, i) => {
      const on = i === active; m.material.color.setHex(on ? BLUE : 0x2b4170); m.scale.setScalar(m.scale.x + ((on ? 1.55 : 1) - m.scale.x) * .12);
      m.getWorldPosition(v); v.y += 1.05; v.project(k.cam);
      const el = host.parentElement?.querySelector(`[data-node="${i}"]`);
      if (el) el.style.transform = `translate(${(v.x * .5 + .5) * host.clientWidth}px,${(-v.y * .5 + .5) * host.clientHeight}px) translate(-50%,-50%)`;
    });
  });
  return k.dispose;
}
