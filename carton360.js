// A Tetra Prisma style carton for the Cabify carton project, built with three.js.
// buildCarton(THREE, wrapUrl) returns a group: eight-sided body with slightly bulging panels,
// a flat square top with a soft folded edge, a sealed fin and a wide ribbed cap, a folded ear
// on the top left corner, tucked-in base folds and a ribbed white cap.
window.buildCarton = function (T, wrapUrl) {
  const purple = 0x7145D6;
  const W = 1.24, D = 1.14;                    // footprint
  const yB = -1.36, yK = -1.18, yT = 1.08;      // base, base fold, front top edge
  const N = 24;                               // samples per side

  // footprint (eight sides) for a given corner cut; the main panels bulge out a little.
  // On a Prisma the corner bevels are narrow in the middle and open into wide triangles at the top and the base.
  const ringAt = c => {
    const C = [[-W / 2 + c, D / 2], [W / 2 - c, D / 2], [W / 2, D / 2 - c], [W / 2, -D / 2 + c],
               [W / 2 - c, -D / 2], [-W / 2 + c, -D / 2], [-W / 2, -D / 2 + c], [-W / 2, D / 2 - c]], out = [];
    for (let s = 0; s < 8; s++) {
      const a = C[s], b = C[(s + 1) % 8], main = s % 2 === 0;
      for (let i = 0; i < N; i++) {
        const t = i / N, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t;
        const bulge = main ? Math.sin(Math.PI * t) * .006 : 0;
        const len = Math.hypot(x, z); out.push([x + x / len * bulge, z + z / len * bulge]);
      }
    }
    return out;
  };
  const GW = 234 / 1904, CH = GW * 2 * (W + D) / (Math.SQRT2 + GW * (8 - 4 * Math.SQRT2)), ring = ringAt(CH);            // widest chamfer, in the middle of the body
  const M = ring.length;
  const arc = [0]; for (let i = 1; i <= M; i++) { const p = ring[i - 1], q = ring[i % M]; arc.push(arc[i - 1] + Math.hypot(q[0] - p[0], q[1] - p[1])); }
  const per = arc[M];

  // top edge: flat and square, like the Prisma Square top panel
  const topY = () => yT;
  // profile of the body from the base up: [y(x,z), scale]
  // [y(x,z), scale, corner cut]
  const levels = [[() => yB, .94, .02], [() => -1.26, 1, .02], [() => -.707, 1, CH], [() => .537, 1, CH], [(x, z) => topY(x, z), 1, .02]];
  const rings = levels.map(l => ringAt(l[2])), topRing = rings[rings.length - 1];
  const vOf = y => (y - yB) / (1.25 - yB);
  // texture across: at every height the drawing keeps its real proportions, and the city opening (the gem) is centred on the front right chamfer and exactly as wide
  const GEM_U = 433 / 1904, GEM_W = 234 / 1904, FC = N + N / 2;   // measured on wrap.jpg (1904 px wide)
  const S = GEM_W / (CH * Math.SQRT2 / per);
  const arcs = levels.map((l, L) => { const k = l[1], rg = rings[L], a = [0]; for (let i = 1; i <= M; i++) { const p = rg[i - 1], q = rg[i % M]; a.push(a[i - 1] + Math.hypot(q[0] - p[0], q[1] - p[1]) * k); } return a; });
  const uOf = (L, i) => { const a = arcs[L], pl = a[M]; return GEM_U + (a[i] - a[FC]) / pl * S; };
  const P = (L, i) => { const [x, z] = rings[L][i % M], [fy, k] = levels[L]; return [x * k, fy(x, z), z * k]; };
  const geo = (p, u) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); if (u) g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return g; };

  const tex = new T.TextureLoader().load(wrapUrl); tex.encoding = T.sRGBEncoding; tex.anisotropy = 8; tex.wrapS = T.RepeatWrapping;
  const skin = new T.MeshStandardMaterial({ map: tex, roughness: .36, side: T.DoubleSide });
  const plain = new T.MeshStandardMaterial({ color: purple, roughness: .62, side: T.DoubleSide });
  const lid = new T.MeshStandardMaterial({ vertexColors: true, roughness: .45, side: T.DoubleSide });
  const ear = new T.MeshStandardMaterial({ color: 0x6338c8, roughness: .5, side: T.DoubleSide });
  const shade = new T.MeshStandardMaterial({ color: 0x5d36b8, roughness: .62, side: T.DoubleSide });
  const g = new T.Group();
  for (let side = 0; side < 8; side++) {
    const pos = [], uv = [], idx = [], cols = N + 1;
    for (let L = 0; L < levels.length; L++) for (let j = 0; j <= N; j++) {
      const i = side * N + j, p = P(L, i); pos.push(...p); uv.push(uOf(L, i), vOf(p[1]));
    }
    for (let L = 0; L < levels.length - 1; L++) for (let j = 0; j < N; j++) {
      const a = L * cols + j, b = a + 1, d = a + cols + 1, e = a + cols; idx.push(a, b, d, a, d, e);
    }
    const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); pg.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); pg.setIndex(idx); pg.computeVertexNormals();
    g.add(new T.Mesh(pg, skin));
  }


  // top: flat panel with a softly rounded edge (rings turning in over a quarter round), then a flat fan
  const R = .014, tp = [], ti = [], bot = [];
  const ins = ([x, z], d) => [x - Math.sign(x) * d, z - Math.sign(z) * d];
  const steps = [[0, 0], [.38, .55], [.71, .85], [1, 1]];          // [inset share, height share]
  steps.forEach(([a, b]) => { topRing.forEach(p => { const [x, z] = ins(p, R * a); tp.push(x, yT + R * b, z); }); });
  for (let k = 0; k < steps.length - 1; k++) for (let i = 0; i < M; i++) {
    const a = k * M + i, b = k * M + (i + 1) % M, d = (k + 1) * M + (i + 1) % M, e = (k + 1) * M + i; ti.push(a, d, b, a, e, d);
  }
  const c0 = tp.length / 3, last = (steps.length - 1) * M; tp.push(0, yT + R, 0);
  for (let i = 0; i < M; i++) ti.push(last + i, c0, last + (i + 1) % M);
  const topG = new T.BufferGeometry(); topG.setAttribute('position', new T.Float32BufferAttribute(tp, 3)); topG.setIndex(ti); topG.computeVertexNormals();
  for (let i = 0; i < M; i++) { const [x1, z1] = rings[0][i], [x2, z2] = rings[0][(i + 1) % M]; bot.push(x2 * .94, yB, z2 * .94, x1 * .94, yB, z1 * .94, 0, yB, 0); }
  const lidM = new T.MeshStandardMaterial({ color: 0x6a40cc, roughness: .55, side: T.DoubleSide });
  g.add(new T.Mesh(topG, lidM), new T.Mesh(geo(bot), shade));
  const yTop = yT + R;

  // the folded ears: on a Prisma the top corners are folded down flat onto both side panels as triangles,
  // wide along the top edge with the point down. They are a double layer of board, so their edges catch the light.
  const sideUV = (x, y, z) => {
    let L = 0; while (L < levels.length - 2 && levels[L + 1][0]() < y) L++;
    const y0 = levels[L][0](), y1 = levels[L + 1][0](), t = Math.min(1, Math.max(0, (y - y0) / (y1 - y0)));
    const at = LL => { const c = levels[LL][2], f = Math.min(1, Math.max(0, (x > 0 ? (D / 2 - c - z) : (z + D / 2 - c)) / (D - 2 * c))); return uOf(LL, Math.round((x > 0 ? 2 : 6) * N + f * N)); };
    return [at(L) + (at(L + 1) - at(L)) * t, vOf(y)];
  };
  const EH = .5, ET = .014, ew = D / 2 - .03;
  [1, -1].forEach(sx => {
    const es = new T.Shape(); es.moveTo(-ew, 0); es.lineTo(ew, 0); es.lineTo(0, -EH); es.lineTo(-ew, 0);
    const eg = new T.ExtrudeGeometry(es, { depth: ET, bevelEnabled: true, bevelThickness: .004, bevelSize: .006, bevelSegments: 2 });
    const ep = eg.attributes.position, eu = eg.attributes.uv;
    // local shape x runs along z, shape y is height; extrusion goes out from the side panel
    for (let i = 0; i < ep.count; i++) { const z = -sx * ep.getX(i), y = yT + ep.getY(i); const [u, v] = sideUV(sx * W / 2, y, z); eu.setXY(i, u, v); }
    // hinged at the top edge and standing a little off the panel at the point, like a real folded ear
    const earM = new T.Mesh(eg, skin); earM.rotation.x = -.06; const hinge = new T.Group(); hinge.add(earM);
    hinge.rotation.y = sx * Math.PI / 2; hinge.position.set(sx * (W / 2 + .002), yT - .002, 0); g.add(hinge);
  });

  // DreamCap: the white plastic base round the cap folds over the front top edge and runs down the front panel
  // as a rounded U tongue, the fold of the real pack. The cap sits near the front.
  const white = new T.MeshStandardMaterial({ color: 0xf5f5f5, roughness: .35, side: T.DoubleSide });
  const baseM = new T.MeshStandardMaterial({ color: 0xebebeb, roughness: .4, side: T.DoubleSide });
  const capR = .3, cx = 0, cz = D / 2 - capR - .07, tw = .27, rr = capR + .045, t = .028, L = .3;
  // flat part on the top: round behind the cap, straight sides to the front edge (shape y = -z)
  const sh = new T.Shape(); const fz = D / 2 - R;
  sh.moveTo(-tw, -fz); sh.lineTo(-tw, -cz); sh.absarc(0, -cz, rr, Math.PI + Math.asin(0), 0, true); sh.lineTo(tw, -fz); sh.lineTo(-tw, -fz);
  const plate = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: t, bevelEnabled: true, bevelThickness: .006, bevelSize: .008, bevelSegments: 2, curveSegments: 40 }), baseM);
  plate.rotation.x = -Math.PI / 2; plate.position.set(cx, yTop - .002, 0); g.add(plate);
  // the fold: a quarter round over the soft top edge
  const fold = new T.CylinderGeometry(R + t, R + t, 2 * tw + .016, 24, 1, true, 0, Math.PI / 2);
  const foldM = new T.Mesh(fold, baseM); foldM.rotation.z = Math.PI / 2; foldM.rotation.x = 0;
  foldM.position.set(cx, yT, D / 2 - R); g.add(foldM);
  // the tongue down the front panel, rounded at the bottom
  const tg = new T.Shape(); tg.moveTo(-tw, 0); tg.lineTo(-tw, -L + tw); tg.absarc(0, -L + tw, tw, Math.PI, 2 * Math.PI, false); tg.lineTo(tw, 0); tg.lineTo(-tw, 0);
  const tongue = new T.Mesh(new T.ExtrudeGeometry(tg, { depth: t, bevelEnabled: true, bevelThickness: .006, bevelSize: .008, bevelSegments: 2, curveSegments: 40 }), baseM);
  tongue.position.set(cx, yT, D / 2 + .002); g.add(tongue);
  // flange, tamper ring and a short ribbed cap
  const y0 = yTop + t;
  const flange = new T.Mesh(new T.CylinderGeometry(capR + .03, capR + .045, .03, 64), baseM); flange.position.set(cx, y0 + .015, cz);
  const ringM = new T.Mesh(new T.CylinderGeometry(capR + .004, capR + .008, .04, 64), new T.MeshStandardMaterial({ color: 0xdedede, roughness: .45 })); ringM.position.set(cx, y0 + .03 + .02, cz);
  const capH = .17, capG = new T.CylinderGeometry(capR, capR, capH, 120, 1), cp = capG.attributes.position;
  for (let i = 0; i < cp.count; i++) { const x = cp.getX(i), z = cp.getZ(i), r = Math.hypot(x, z); if (r > capR - .06) { const a = Math.atan2(z, x), k = 1 + .016 * (Math.cos(a * 44) > 0 ? 1 : 0); cp.setX(i, x * k); cp.setZ(i, z * k); } }
  capG.computeVertexNormals();
  const capM = new T.Mesh(capG, white); capM.position.set(cx, y0 + .07 + capH / 2, cz);
  const capTop = new T.Mesh(new T.CylinderGeometry(capR - .015, capR, .02, 64), white); capTop.position.set(cx, capM.position.y + capH / 2 + .01, cz);
  g.add(flange, ringM, capM, capTop);
  return g;
};
// the same light everywhere the carton is shown
window.lightCarton = function (T, scene) {
  scene.add(new T.HemisphereLight(0xffffff, 0x1a1a2a, .22));
  const key = new T.DirectionalLight(0xffffff, 1.35); key.position.set(-5, 3, 3.2); scene.add(key);
  const fill = new T.DirectionalLight(0xffffff, .22); fill.position.set(5, 0, 2.5); scene.add(fill);
  const rim = new T.DirectionalLight(0xffffff, .45); rim.position.set(2, 3, -5); scene.add(rim);
};
