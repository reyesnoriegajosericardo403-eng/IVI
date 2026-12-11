// Set «deal»: prestar dinero. Tú (izquierda) ↔ Gobierno o Empresa (derecha).
// S.who: 0 gobierno · 1 empresa · S.give: el capital viaja · S.cert: regresa el título · S.cal: pasa el tiempo (0..4)
// S.back: regresa capital + rendimiento · S.coupon: cupones periódicos · S.income: la tiendita genera ingresos (empresa).
import { THREE, makeSet, nightSpot, canvasTex, roundRectPath, std, phys, clamp, smooth, back, addLabel } from './kit.js';
import { miniValu } from './valuModel.js';
import { govBuilding, tower, shops, certificate, coinStack, coin, FT, FS } from './props.js';

const A = new THREE.Vector3(-5.2, 1.5, 0.6), B = new THREE.Vector3(5.0, 1.8, 0.4);
const bez = (a, c, b, t, out) => out.set(0, 0, 0).addScaledVector(a, (1 - t) * (1 - t)).addScaledVector(c, 2 * (1 - t) * t).addScaledVector(b, t * t);
const C1 = new THREE.Vector3(0, 6.2, 1.6), C2 = new THREE.Vector3(0, 3.6, 3.2);

export function makeDeal() {
  const set = makeSet('deal', { fov: 32, shadow: 12, key: 1.8, keyPos: [4, 13, 9], hemi: 1.1, sky: '#ffffff', ground: '#c9d6e0', rim: 1.0, S: { az: 0, el: 9, dist: 22, tx: 0, ty: 2.6, drift: 0.6 }, dragK: 0.35 });
  const S = set.S; Object.assign(S, { who: 0, give: 0, cert: 0, cal: 0, back: 0, coupon: 0, income: 0, path: 0, calOn: 0 });
  const sc = set.scene;
  nightSpot(set, -5.2, 0.6, { r: 3.2, h: 11 }); nightSpot(set, 5.0, 0.2, { r: 3.6, h: 11 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), std('#f3f6f9', { roughness: 0.6 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const plat = (x, col) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.7, 0.22, 64), phys('#ffffff', { roughness: 0.3, clearcoat: 0.6 })); p.position.set(x, 0.11, 0); p.receiveShadow = true; sc.add(p); const r = new THREE.Mesh(new THREE.TorusGeometry(2.62, 0.05, 8, 64), std(col, { emissive: col, emissiveIntensity: 0.8 })); r.rotation.x = Math.PI / 2; r.position.set(x, 0.23, 0); sc.add(r); };
  plat(A.x, '#24C5CB'); plat(B.x + 0.2, '#3FA9F5');
  // tú
  const you = miniValu({ seg: 36 }); you.root.scale.setScalar(3.0 / 4.82); you.root.position.set(A.x - 0.4, 0.22, 0); you.root.rotation.y = 0.55; sc.add(you.root);
  // gobierno / empresa
  const gov = govBuilding(); gov.scale.setScalar(1.75); gov.position.set(B.x + 0.2, 0.22, -0.4); gov.rotation.y = -0.35; sc.add(gov);
  const corp = new THREE.Group(); corp.position.set(B.x + 0.2, 0.22, -0.4); corp.rotation.y = -0.35; sc.add(corp);
  const t1 = tower({ h: 4.6, w: 1.5, sign: 'EMPRESA', signBg: '#2F8FD8' }); t1.position.set(0.3, 0, -0.2); corp.add(t1);
  const t2 = tower({ h: 3.0, w: 1.1, base: '#3b4f6a' }); t2.position.set(-1.3, 0, -0.5); corp.add(t2);
  const shop = shops(); shop.position.set(B.x + 3.3, 0.22, 2.4); shop.rotation.y = -0.6; shop.scale.setScalar(1.2); sc.add(shop);
  // ruta
  const curve = new THREE.QuadraticBezierCurve3(A.clone().add(new THREE.Vector3(0.6, 0.4, 0)), C1, B.clone().add(new THREE.Vector3(-0.8, 0.6, 0)));
  const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.05, 8), new THREE.MeshBasicMaterial({ color: '#24C5CB', transparent: true, opacity: 0 })); sc.add(tube);
  tube.geometry.setDrawRange(0, 0);
  // objetos que viajan
  const cap = coinStack(6); cap.scale.setScalar(1.35); sc.add(cap);
  const cert = certificate(); cert.scale.setScalar(1.25); sc.add(cert);
  const certC = certificate({ kick: 'BONO CORPORATIVO', title: 'Empresa S.A.', color: '#2F8FD8', seal: 'A' }); certC.scale.setScalar(1.25); sc.add(certC);
  const ret = new THREE.Group(); const rc = coinStack(6); rc.scale.setScalar(1.35); ret.add(rc); const bonus = coinStack(3, { seed: 9, sym: '+' }); bonus.scale.setScalar(1.1); bonus.position.set(0.9, 0, 0.2); ret.add(bonus); sc.add(ret);
  const cps = [0, 1, 2].map(() => { const c = coin('%', { r: 0.32, th: 0.08, bg: '#5BD38B', ink: '#14532d', edge: '#2E8B57' }); c.rotation.x = Math.PI / 2; sc.add(c); return c; });
  const inc = [0, 1, 2, 3].map(() => { const c = coin('$', { r: 0.26, th: 0.07 }); c.rotation.x = Math.PI / 2; sc.add(c); return c; });
  // calendario
  const calT = canvasTex(256, 256, (c, w, h, k = 0) => {
    c.fillStyle = '#ffffff'; roundRectPath(c, 6, 6, w - 12, h - 12, 26); c.fill();
    c.fillStyle = k >= 4 ? '#2E8B57' : '#E0457E'; roundRectPath(c, 6, 6, w - 12, 70, 26); c.fill(); c.fillRect(6, 50, w - 12, 26);
    c.fillStyle = '#fff'; c.font = FS(30, 800); c.textAlign = 'center'; c.fillText(k >= 4 ? 'VENCIMIENTO' : 'PLAZO', w / 2, 54);
    c.fillStyle = '#0B2236'; c.font = FT(k >= 4 ? 64 : 86); c.fillText(['Hoy', '+3 m', '+6 m', '+9 m', '¡Ya!'][k], w / 2, 172);
  }, { key: 0 });
  const cal = new THREE.Group(); cal.position.set(0, 0.22, -2.2); sc.add(cal);
  const calB = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.0, 0.18), std('#e9eef2')); calB.position.y = 1.2; cal.add(calB);
  const calF = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.9), new THREE.MeshBasicMaterial({ map: calT, toneMapped: false })); calF.position.set(0, 1.2, 0.1); cal.add(calF);
  const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.2, 0.12), std('#9aa9b6')); leg.position.set(0, 0.3, -0.2); cal.add(leg);
  // etiquetas
  addLabel(set, 'Tú', () => new THREE.Vector3(A.x - 0.4, 3.6, 0), 'l_you', 'light');
  addLabel(set, 'Gobierno<small>financia necesidades públicas</small>', () => new THREE.Vector3(B.x + 0.2, 6.0, -0.4), 'l_gov', 'light');
  addLabel(set, 'Empresa emisora<small>quién debe pagar</small>', () => new THREE.Vector3(B.x + 0.6, 6.0, -0.4), 'l_corp', 'light');
  addLabel(set, 'Capital', () => cap.position.clone().add(new THREE.Vector3(0, 1.4, 0)), 'l_cap', 'light');
  addLabel(set, 'Título de deuda<small>derecho de cobro</small>', () => cert.position.clone().add(new THREE.Vector3(0, 1.0, 0)), 'l_cert', 'light');
  addLabel(set, 'Capital + rendimiento', () => ret.position.clone().add(new THREE.Vector3(0.3, 1.5, 0)), 'l_back', 'light');
  addLabel(set, 'Ingresos del negocio', () => new THREE.Vector3(B.x + 3.3, 2.0, 2.4), 'l_inc', 'light');
  addLabel(set, 'Capacidad de pago', () => new THREE.Vector3(B.x - 0.6, 3.2, 1.2), 'l_pay', 'light');
  const tmp = new THREE.Vector3();
  set.update = (time) => {
    const corpOn = S.who > 0.5;
    gov.visible = !corpOn; corp.visible = corpOn; shop.visible = corpOn && S.income > 0.01;
    shop.scale.setScalar(1.2 * Math.max(0.001, back(clamp(S.income * 2))));
    tube.material.opacity = 0.55 * clamp(S.path); tube.geometry.setDrawRange(0, Math.floor(clamp(S.path) * 80 * 8 * 6));
    // capital: de ti hacia el emisor
    const g = clamp(S.give); cap.visible = g > 0.001 && g < 0.999;
    bez(A.clone().add(new THREE.Vector3(0.9, 0.2, 0.6)), C1, B.clone().add(new THREE.Vector3(-0.8, 0.4, 0.6)), smooth(0, 1, g), cap.position); cap.rotation.y = g * 6;
    cap.scale.setScalar(1.35 * (g > 0.9 ? 1 - (g - 0.9) * 9 : Math.min(1, g * 8)));
    // título: del emisor hacia ti
    const c = clamp(S.cert); cert.visible = c > 0.001;
    bez(B.clone().add(new THREE.Vector3(-1.0, 0.6, 1.0)), C2, A.clone().add(new THREE.Vector3(1.6, 0.6, 1.4)), smooth(0, 1, c), cert.position);
    cert.rotation.set(-0.15, 0.35 + (1 - c) * 3, Math.sin(time * 1.4) * 0.05);
    cert.position.y += Math.sin(time * 1.6) * 0.05 * c;
    cert.scale.setScalar(1.25 * Math.min(1, c * 6) * (1 - clamp(S.back) * 0.25));
    certC.position.copy(cert.position); certC.rotation.copy(cert.rotation); certC.scale.copy(cert.scale);
    certC.visible = cert.visible && corpOn; cert.visible = cert.visible && !corpOn;
    // calendario
    cal.visible = S.calOn > 0.01; cal.scale.setScalar(Math.max(0.001, back(clamp(S.calOn))));
    calT.userData.job.redraw(Math.min(4, Math.floor(S.cal + 0.001)));
    cal.rotation.y = Math.sin(time * 0.5) * 0.08;
    // regreso: capital + rendimiento
    const b = clamp(S.back); ret.visible = b > 0.001;
    bez(B.clone().add(new THREE.Vector3(-0.9, 0.4, 0.8)), C1, A.clone().add(new THREE.Vector3(1.4, -0.2, 2.0)), smooth(0, 1, b), ret.position); ret.rotation.y = b * 5;
    ret.scale.setScalar(Math.min(1, b * 8));
    // cupones periódicos
    cps.forEach((cc, i) => { const v = clamp(S.coupon * 3 - i); cc.visible = v > 0.001 && v < 0.999; bez(B.clone().add(new THREE.Vector3(-0.8, 0.6, 0.8)), C2, A.clone().add(new THREE.Vector3(0.6, 0.6, 1.2)), smooth(0, 1, v), cc.position); cc.rotation.z = v * 8; });
    // ingresos del negocio → empresa
    inc.forEach((cc, i) => { const v = (S.income > 0.5 ? (time * 0.5 + i / 4) % 1 : 0); cc.visible = S.income > 0.5; tmp.set(B.x + 3.0, 1.6, 2.2); cc.position.lerpVectors(tmp, new THREE.Vector3(B.x + 0.6, 2.6, 0.2), v); cc.position.y += Math.sin(v * Math.PI) * 1.2; cc.rotation.z = v * 6; });
    you.armR.rotation.z = you.armR.userData.rest + (c > 0.95 ? 0.9 : 0) + (g > 0.05 && g < 0.4 ? 0.8 : 0);
  };
  return set;
}
