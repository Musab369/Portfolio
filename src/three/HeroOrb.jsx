import { useEffect, useRef } from "react";
import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  Group,
  Mesh,
  IcosahedronGeometry,
  ShaderMaterial,
  Color,
  Vector3,
  WireframeGeometry,
  LineSegments,
  LineBasicMaterial,
  BufferGeometry,
  Float32BufferAttribute,
  Points,
  PointsMaterial,
  MathUtils,
} from "three";

// ── Shaders ─────────────────────────────────────────────────
// 3D simplex noise (Ashima Arts / Stefan Gustavson, MIT licence)
const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`;

const VERTEX = /* glsl */ `
uniform float uTime;
uniform vec3 uPointer;
uniform float uPulse;
varying vec3 vViewPos;
varying float vDisp;
${NOISE}
void main(){
  vec3 p = position;
  float n = snoise(p * 1.3 + vec3(0.0, uTime * 0.25, uTime * 0.1));
  float strength = min(length(uPointer.xy), 1.0);
  float bulge = pow(max(dot(normalize(p), normalize(uPointer)), 0.0), 6.0) * strength;
  float d = n * 0.16 + bulge * 0.2 + uPulse * 0.14 * n;
  vDisp = d;
  vec4 mv = modelViewMatrix * vec4(p + normal * d, 1.0);
  vViewPos = mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`;

const FRAGMENT = /* glsl */ `
uniform vec3 uBase;
uniform vec3 uSilver;
uniform vec3 uLime;
varying vec3 vViewPos;
varying float vDisp;
void main(){
  vec3 nrm = normalize(cross(dFdx(vViewPos), dFdy(vViewPos)));
  vec3 viewDir = normalize(-vViewPos);
  float fres = pow(1.0 - abs(dot(nrm, viewDir)), 2.2);
  float key = max(dot(nrm, normalize(vec3(-0.5, 0.7, 0.6))), 0.0);
  vec3 col = uBase + uSilver * key * 0.55;
  col = mix(col, uLime, clamp(fres * 1.3 + vDisp * 0.8, 0.0, 1.0) * 0.9);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
`;

// ── Component ───────────────────────────────────────────────
export default function HeroOrb({ reducedMotion = false, onFail }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer;
    try {
      renderer = new WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      onFail?.();
      return;
    }

    const canvas = renderer.domElement;
    canvas.setAttribute("aria-hidden", "true");
    mount.appendChild(canvas);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

    const scene = new Scene();
    const camera = new PerspectiveCamera(40, 1, 0.1, 50);
    camera.position.z = 6.2;

    const group = new Group();
    scene.add(group);

    // Core orb
    const uniforms = {
      uTime: { value: 0 },
      uPointer: { value: new Vector3(0, 0, 0.6) },
      uPulse: { value: 0 },
      uBase: { value: new Color("#16181a") },
      uSilver: { value: new Color("#b9bec4") },
      uLime: { value: new Color("#c6ff3d") },
    };
    const orbGeo = new IcosahedronGeometry(1.5, 14);
    const orbMat = new ShaderMaterial({
      uniforms,
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
    });
    group.add(new Mesh(orbGeo, orbMat));

    // Silver wireframe shell
    const shellGeo = new WireframeGeometry(new IcosahedronGeometry(2.05, 2));
    const shellMat = new LineBasicMaterial({
      color: "#b9bec4",
      transparent: true,
      opacity: 0.22,
    });
    const shell = new LineSegments(shellGeo, shellMat);
    group.add(shell);

    // Particle halo
    const COUNT = 140;
    const pos = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      const r = 2.5 + Math.random() * 0.9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    const dotsGeo = new BufferGeometry();
    dotsGeo.setAttribute("position", new Float32BufferAttribute(pos, 3));
    const dotsMat = new PointsMaterial({
      color: "#c6ff3d",
      size: 0.035,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
    });
    const dots = new Points(dotsGeo, dotsMat);
    group.add(dots);

    // Sizing
    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (reducedMotion) renderer.render(scene, camera);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    // Interaction state
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let pulse = 0;
    let visible = true;
    let running = false;
    let raf = 0;
    const t0 = performance.now();

    const onMove = (e) => {
      const rect = mount.getBoundingClientRect();
      target.x = MathUtils.clamp(((e.clientX - rect.left) / rect.width) * 2 - 1, -1.4, 1.4);
      target.y = MathUtils.clamp(-(((e.clientY - rect.top) / rect.height) * 2 - 1), -1.4, 1.4);
    };
    const onDown = () => {
      pulse = 1;
    };

    const frame = () => {
      raf = 0;
      if (!visible || document.hidden) {
        running = false;
        return;
      }
      const t = (performance.now() - t0) / 1000;
      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;
      pulse *= 0.93;

      uniforms.uTime.value = t;
      uniforms.uPulse.value = pulse;
      uniforms.uPointer.value.set(current.x, current.y, 0.6);

      group.rotation.y = current.x * 0.25;
      group.rotation.x = -current.y * 0.2;
      shell.rotation.y = t * 0.08;
      shell.rotation.x = t * 0.04;
      dots.rotation.y = -t * 0.05;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (reducedMotion || running || !visible || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };

    if (reducedMotion) {
      // One static frame, no loop, no pointer tracking.
      uniforms.uTime.value = 1.5;
      renderer.render(scene, camera);
    } else {
      window.addEventListener("pointermove", onMove, { passive: true });
      mount.addEventListener("pointerdown", onDown);
      start();
    }

    // Pause when off-screen or tab hidden
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(mount);
    const onVis = () => start();
    document.addEventListener("visibilitychange", onVis);

    const onLost = (e) => {
      e.preventDefault();
      onFail?.();
    };
    canvas.addEventListener("webglcontextlost", onLost);

    return () => {
      cancelAnimationFrame(raf);
      running = false;
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      mount.removeEventListener("pointerdown", onDown);
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("webglcontextlost", onLost);
      orbGeo.dispose();
      orbMat.dispose();
      shellGeo.dispose();
      shellMat.dispose();
      dotsGeo.dispose();
      dotsMat.dispose();
      renderer.dispose();
      if (canvas.parentNode === mount) mount.removeChild(canvas);
    };
  }, [reducedMotion, onFail]);

  return <div ref={mountRef} style={{ width: "100%", height: "100%" }} />;
}
