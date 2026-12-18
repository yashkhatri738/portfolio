"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { Color, Quaternion, Vector3, type Group, type Mesh, type ShaderMaterial } from "three";

/**
 * Pointer state shared with the render loop, in the canvas's own normalised
 * coordinates (-1..1), so the blob leans toward the cursor wherever it is.
 */
const pointer = { x: 0.4, y: 0.2, lastMove: 0, pulse: 0 };

// Checked once: without WebGL the canvas would keep retrying and throwing.
let webglSupport: boolean | undefined;
function hasWebGL() {
  if (webglSupport === undefined) {
    try {
      const probe = document.createElement("canvas");
      webglSupport = Boolean(probe.getContext("webgl2") ?? probe.getContext("webgl"));
    } catch {
      webglSupport = false;
    }
  }
  return webglSupport;
}

// Ashima / Stefan Gustavson 3D simplex noise (MIT).
const noise = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+10.0)*x);}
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
  vec4 m=max(0.5-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 105.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`;

const vertexShader = /* glsl */ `
uniform float uTime;
uniform float uAmp;
uniform float uFreq;
uniform float uPull;
uniform float uPulse;
uniform vec3 uPointer;

varying vec3 vNormal;
varying vec3 vViewPos;
varying float vDisp;
varying float vPull;

${noise}

// Radial offset of a point on the unit sphere.
float displace(vec3 p) {
  float d = snoise(p * uFreq + vec3(uTime * 0.32)) * uAmp;
  d += snoise(p * uFreq * 1.9 + vec3(-uTime * 0.21, uTime * 0.17, 0.0)) * uAmp * 0.18;
  // Stretch toward the cursor like something reaching for it.
  float facing = max(dot(p, uPointer), 0.0);
  d += pow(facing, 4.0) * uPull;
  // Click ripple travelling away from the cursor side.
  d += sin(dot(p, uPointer) * 11.0 - uTime * 9.0) * uPulse * 0.07;
  return d;
}

void main() {
  vec3 n = normalize(position);
  vec3 helper = abs(n.y) > 0.98 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
  vec3 t = normalize(cross(n, helper));
  vec3 b = cross(n, t);

  float d = displace(n);
  vec3 p = n * (1.0 + d);

  // Rebuild the normal from two neighbours so lighting follows the new shape.
  const float e = 0.012;
  vec3 nt = normalize(n + t * e);
  vec3 nb = normalize(n + b * e);
  vec3 pt = nt * (1.0 + displace(nt));
  vec3 pb = nb * (1.0 + displace(nb));
  vec3 shaped = normalize(cross(pt - p, pb - p));

  vDisp = d;
  vPull = pow(max(dot(n, uPointer), 0.0), 6.0);
  vNormal = normalize(normalMatrix * shaped);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vViewPos = mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`;

const fragmentShader = /* glsl */ `
uniform float uTime;
uniform float uPull;
uniform vec3 uDeep;
uniform vec3 uViolet;
uniform vec3 uBlue;
uniform vec3 uLime;

varying vec3 vNormal;
varying vec3 vViewPos;
varying float vDisp;
varying float vPull;

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(-vViewPos);
  float facing = max(dot(n, v), 0.0);
  float fres = pow(1.0 - facing, 2.2);

  // Body: deep indigo in the valleys, violet on the crests.
  float crest = smoothstep(-0.18, 0.32, vDisp + n.y * 0.12);
  vec3 col = mix(uDeep, uViolet, crest);

  // Oil-slick shimmer that slides across the surface with angle and time.
  float band = 0.5 + 0.5 * sin(fres * 7.0 + vDisp * 9.0 + uTime * 0.6);
  col = mix(col, uBlue, fres * band * 0.85);

  // Soft key light plus a hot lime specular.
  vec3 L = normalize(vec3(-0.45, 0.75, 0.6));
  float diff = max(dot(n, L), 0.0);
  col *= 0.55 + diff * 0.65;
  vec3 h = normalize(L + v);
  float spec = pow(max(dot(n, h), 0.0), 48.0);
  col += uLime * spec * 0.9;

  // Where the blob reaches for the cursor it heats up to lime.
  col = mix(col, uLime, clamp(vPull * (0.2 + uPull * 1.2), 0.0, 0.6));

  // Bright rim.
  col += mix(uViolet, vec3(1.0), 0.35) * pow(fres, 3.0) * 0.9;

  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
`;

const toward = new Vector3();
const inverse = new Quaternion();

function Blob({ calm, segments }: { calm: boolean; segments: number }) {
  const mesh = useRef<Mesh>(null);
  const energy = useRef(0);
  const last = useRef({ x: pointer.x, y: pointer.y });
  const target = useRef({ x: pointer.x, y: pointer.y });

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAmp: { value: 0.13 },
      uFreq: { value: 1.0 },
      uPull: { value: 0.12 },
      uPulse: { value: 0 },
      uPointer: { value: new Vector3(0, 0, 1) },
      uDeep: { value: new Color("#140f2e") },
      uViolet: { value: new Color("#7c5cff") },
      uBlue: { value: new Color("#4fb3ff") },
      uLime: { value: new Color("#e8ff47") },
    }),
    [],
  );

  useFrame(({ clock }, delta) => {
    const m = mesh.current;
    if (!m) return;
    const u = (m.material as ShaderMaterial).uniforms;
    const dt = Math.min(delta, 1 / 20);

    // With no input for a while, the "cursor" drifts on its own so the blob never sits still.
    const idle = performance.now() - pointer.lastMove > 2200;
    if (idle && !calm) {
      const t = clock.elapsedTime * 0.45;
      target.current.x = Math.cos(t) * 0.55;
      target.current.y = Math.sin(t * 1.3) * 0.45;
    } else {
      target.current.x = pointer.x;
      target.current.y = pointer.y;
    }

    // Cursor speed feeds the blob's energy, which then settles back down.
    const speed = Math.hypot(target.current.x - last.current.x, target.current.y - last.current.y) / dt;
    last.current = { ...target.current };
    energy.current += (Math.min(speed * 0.35, 1) - energy.current) * (speed > 0.05 ? 0.12 : 0.03);
    pointer.pulse = Math.max(0, pointer.pulse - dt * 1.4);

    if (!calm) u.uTime.value += dt * (1 + energy.current * 1.8);
    u.uAmp.value = 0.13 + energy.current * 0.1 + pointer.pulse * 0.06;
    u.uPull.value += (0.16 + energy.current * 0.2 - u.uPull.value) * 0.08;
    u.uPulse.value = pointer.pulse;

    // Direction to the cursor, in the blob's own (rotating) space.
    toward.set(target.current.x * 1.6, target.current.y * 1.2, 0.5).normalize();
    m.getWorldQuaternion(inverse).invert();
    toward.applyQuaternion(inverse);
    (u.uPointer.value as Vector3).lerp(toward, 0.1).normalize();

    m.rotation.y += dt * (calm ? 0 : 0.12);
    m.position.x += (target.current.x * 0.3 - m.position.x) * 0.05;
    m.position.y += (target.current.y * 0.22 - m.position.y) * 0.05;
  });

  return (
    <mesh ref={mesh} scale={1.05}>
      {/* Indexed sphere: each vertex is shaded once, far cheaper than a fine icosahedron. */}
      <sphereGeometry args={[1, segments, Math.round(segments * 0.75)]} />
      <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} />
    </mesh>
  );
}

/** A tilted ring with a small moon circling the blob. */
function Orbit({ calm }: { calm: boolean }) {
  const group = useRef<Group>(null);
  const moon = useRef<Mesh>(null);

  useFrame(({ clock }, delta) => {
    if (calm) return;
    if (group.current) group.current.rotation.y += delta * 0.08;
    if (moon.current) {
      const t = clock.elapsedTime * 0.6;
      moon.current.position.set(Math.cos(t) * 1.75, 0, Math.sin(t) * 1.75);
    }
  });

  return (
    <group ref={group} rotation={[1.2, 0.2, -0.35]}>
      <mesh>
        <torusGeometry args={[1.75, 0.006, 8, 200]} />
        <meshBasicMaterial color="#e8ff47" transparent opacity={0.55} />
      </mesh>
      <mesh>
        <torusGeometry args={[2.0, 0.003, 8, 200]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.35} />
      </mesh>
      <mesh ref={moon} position={[1.75, 0, 0]}>
        <sphereGeometry args={[0.07, 24, 24]} />
        <meshBasicMaterial color="#e8ff47" />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  return hasWebGL() ? <Scene /> : null;
}

function Scene() {
  const wrap = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(true);
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = window.matchMedia("(max-width: 820px)").matches;

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;

    // Measured relative to the canvas, so the blob reaches toward the real cursor.
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      pointer.x = Math.max(-2, Math.min(2, ((e.clientX - r.left) / r.width) * 2 - 1));
      pointer.y = Math.max(-2, Math.min(2, -(((e.clientY - r.top) / r.height) * 2 - 1)));
      pointer.lastMove = performance.now();
    };
    const onDown = (e: PointerEvent) => {
      onMove(e);
      pointer.pulse = 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });

    // Stop rendering when the hero scrolls away to save battery.
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(el);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={wrap} style={{ position: "absolute", inset: 0 }}>
      <Canvas
        frameloop={onScreen ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.4], fov: 42 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <Float speed={calm ? 0 : 1.3} rotationIntensity={0.35} floatIntensity={0.9}>
          <Blob calm={calm} segments={small ? 96 : 160} />
          <Orbit calm={calm} />
        </Float>

        <Sparkles
          count={small ? 40 : 80}
          scale={[11, 7, 5]}
          size={2.2}
          speed={calm ? 0 : 0.35}
          opacity={0.65}
          color="#e8ff47"
        />
      </Canvas>
    </div>
  );
}
