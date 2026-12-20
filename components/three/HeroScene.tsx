"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree, type ThreeElements } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import styles from "./hero3d.module.css";

const CYAN = "#2fd4ff";
const BLUE = "#1d6cff";
const ICE = "#eaf6ff";

// Brand F mark, viewBox 0 0 100 64.
const F_TOP: [number, number][] = [[24, 0], [100, 0], [93.5, 14], [36.5, 14], [20.5, 50], [2, 50]];
const F_MID: [number, number][] = [[35, 22], [86, 22], [80, 35], [29, 35]];

/* ------------------------------------------------------------------ helpers */

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    gl?.getExtension("WEBGL_lose_context")?.loseContext(); // free the probe context; browsers cap live contexts
    return !!gl;
  } catch {
    return false;
  }
}

function rand(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/** Faceted, slightly twisted quartz spike. Flat-shaded via toNonIndexed. */
function crystalGeometry(height: number, radius: number, sides: number, seed: number, lean = 0.08) {
  const ringT = [0, 0.1, 0.5, 0.74, 1];
  const ringR = [0.8, 1, 0.9, 0.62, 0];
  const g = new THREE.CylinderGeometry(1, 1, 1, sides, 4, false);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const ring = Math.round((y + 0.5) * 4);
    const onRim = Math.hypot(x, z) > 0.5;
    const t = ringT[ring];
    const side = ((Math.round(((Math.atan2(z, x) + Math.PI * 2) % (Math.PI * 2)) / ((Math.PI * 2) / sides)) % sides) + sides) % sides;
    // Jitter keyed by (ring, side) so the seam stays watertight.
    const j = ring === 4 ? 0 : 0.85 + rand(seed + ring * 13 + side * 7) * 0.3;
    const r = onRim ? ringR[ring] * j * radius : 0;
    const a = Math.atan2(z, x) + t * 0.7;
    p.setXYZ(i, Math.cos(a) * r + t * t * lean * height, t * height, Math.sin(a) * r);
  }
  const flat = g.toNonIndexed();
  flat.computeVertexNormals();
  g.dispose();
  return flat;
}

function fShape(pts: [number, number][]) {
  const s = new THREE.Shape();
  pts.forEach(([x, y], i) => (i ? s.lineTo(x - 50, 32 - y) : s.moveTo(x - 50, 32 - y)));
  return s;
}

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,0.45)");
  g.addColorStop(0.6, "rgba(255,255,255,0.1)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* ------------------------------------------------------------------ trophy */

function Glow({ map, color, scale, opacity = 1, ...rest }: { map: THREE.Texture; color: string; scale: number | [number, number, number]; opacity?: number } & ThreeElements["sprite"]) {
  return (
    <sprite scale={scale} {...rest}>
      <spriteMaterial map={map} color={color} opacity={opacity} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
    </sprite>
  );
}

function Shard({ geo, glass, edgeOpacity = 0.35, ...rest }: { geo: THREE.BufferGeometry; glass: THREE.Material; edgeOpacity?: number } & ThreeElements["group"]) {
  const edges = useMemo(() => new THREE.EdgesGeometry(geo, 1), [geo]);
  return (
    <group {...rest}>
      <mesh geometry={geo} material={glass} />
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={ICE} transparent opacity={edgeOpacity} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </lineSegments>
    </group>
  );
}

function FMark() {
  const [top, mid] = useMemo(() => {
    const opts = { depth: 6, bevelEnabled: true, bevelThickness: 1.2, bevelSize: 0.8, bevelSegments: 1 };
    return [new THREE.ExtrudeGeometry(fShape(F_TOP), opts), new THREE.ExtrudeGeometry(fShape(F_MID), opts)].map((g) => {
      g.translate(0, 0, -3);
      return g;
    });
  }, []);
  return (
    // Drawn after the transmissive glass with no depth test, so refraction and inner facets never smear it.
    <group scale={0.0066}>
      <mesh geometry={top} renderOrder={20}>
        <meshBasicMaterial color={ICE} transparent depthTest={false} depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh geometry={mid} renderOrder={20}>
        <meshBasicMaterial color={new THREE.Color(CYAN).multiplyScalar(1.6)} transparent depthTest={false} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Trophy({ glow, animate }: { glow: THREE.Texture; animate: boolean }) {
  const crystal = useRef<THREE.Group>(null!);
  const mark = useRef<THREE.Group>(null!);
  const float = useRef<THREE.Group>(null!);

  const glass = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#ffffff",
        transmission: 1,
        thickness: 0.3,
        ior: 1.5,
        roughness: 0.05,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
        iridescence: 0.25,
        iridescenceIOR: 1.3,
        dispersion: 0.25,
        attenuationColor: new THREE.Color("#7fd9ff"),
        attenuationDistance: 6,
        envMapIntensity: 1.25,
        specularIntensity: 1,
        emissive: new THREE.Color("#0b3a66"),
        emissiveIntensity: 0.35,
        flatShading: true,
      }),
    [],
  );
  const shardGlass = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#5fc8ff",
        transparent: true,
        opacity: 0.5,
        roughness: 0.05,
        metalness: 0.1,
        clearcoat: 1,
        envMapIntensity: 1.6,
        flatShading: true,
        depthWrite: false,
      }),
    [],
  );
  const main = useMemo(() => crystalGeometry(3.3, 0.62, 6, 1), []);
  const small = useMemo(() => crystalGeometry(1.25, 0.26, 5, 7, 0.02), []);
  const tiny = useMemo(() => crystalGeometry(0.55, 0.18, 5, 19, 0.02), []); // stays below the F

  useFrame((s, dt) => {
    if (!animate) return;
    const t = s.clock.elapsedTime;
    crystal.current.rotation.y += dt * 0.15;
    mark.current.rotation.y = Math.sin(t * 0.4) * 0.35;
    float.current.position.y = Math.sin(t * 0.8) * 0.06;
  });

  return (
    <group>
      {/* pedestal */}
      <mesh position={[0, 0.09, 0]}>
        <cylinderGeometry args={[1.32, 1.4, 0.18, 72]} />
        <meshPhysicalMaterial color="#0a1a38" metalness={0.9} roughness={0.28} clearcoat={1} envMapIntensity={1.2} />
      </mesh>
      <mesh position={[0, 0.29, 0]}>
        <cylinderGeometry args={[1.08, 1.14, 0.22, 72]} />
        <meshPhysicalMaterial color="#0c2048" metalness={0.85} roughness={0.22} clearcoat={1} envMapIntensity={1.3} />
      </mesh>
      <mesh position={[0, 0.4, 0]} rotation-x={Math.PI / 2}>
        <torusGeometry args={[1.09, 0.02, 12, 120]} />
        <meshBasicMaterial color={new THREE.Color(CYAN).multiplyScalar(2)} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.18, 0]} rotation-x={Math.PI / 2}>
        <torusGeometry args={[1.34, 0.012, 8, 120]} />
        <meshBasicMaterial color={BLUE} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.405, 0]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[3.2, 3.2]} />
        <meshBasicMaterial map={glow} color={CYAN} transparent opacity={0.55} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </mesh>
      <Glow map={glow} color={CYAN} scale={[4.2, 1.1, 1]} position={[0, 0.4, 0]} opacity={0.45} />

      {/* crystal */}
      <group ref={float} position={[0, 0.4, 0]}>
        <group ref={crystal}>
          <Shard geo={main} glass={glass} edgeOpacity={0.4} />
          <Shard geo={small} glass={shardGlass} position={[0.5, 0, -0.32]} rotation={[-0.15, 0.6, -0.42]} edgeOpacity={0.14} />
          <Shard geo={tiny} glass={shardGlass} position={[-0.46, 0, -0.34]} rotation={[0.12, 2, 0.4]} edgeOpacity={0.14} />
          <Glow map={glow} color={ICE} scale={0.45} position={[3.3 * 0.08, 3.3, 0]} opacity={0.8} />
        </group>
        <group ref={mark} position={[0.02, 0.8, 0]}>
          <FMark />
          <Glow map={glow} color={CYAN} scale={1.6} opacity={0.35} />
        </group>
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------ world */

const PLANET_R = 60;
const ATMO = 1.035;

function Planet() {
  const surface = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uDeep: { value: new THREE.Color("#020713") }, uMid: { value: new THREE.Color("#0a2147") }, uRim: { value: new THREE.Color(CYAN) } },
        vertexShader: /* glsl */ `
          varying vec3 vN; varying vec3 vV;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: /* glsl */ `
          uniform vec3 uDeep, uMid, uRim; varying vec3 vN; varying vec3 vV;
          void main() {
            float f = 1.0 - max(dot(vN, vV), 0.0);
            vec3 c = mix(uDeep, uMid, pow(f, 2.5));
            c += uRim * pow(f, 9.0) * 1.6;
            gl_FragColor = vec4(c, 1.0);
          }`,
      }),
    [],
  );
  const atmosphere = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uA: { value: new THREE.Color(CYAN) }, uB: { value: new THREE.Color(BLUE) }, uLimb: { value: Math.sqrt(1 - 1 / (ATMO * ATMO)) } },
        vertexShader: /* glsl */ `
          varying vec3 vN; varying vec3 vV;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: /* glsl */ `
          uniform vec3 uA, uB; uniform float uLimb; varying vec3 vN; varying vec3 vV;
          void main() {
            // back faces: 0 at the shell's outer edge, -uLimb where the ray grazes the planet
            float k = clamp(-dot(vN, vV) / uLimb, 0.0, 1.0);
            float i = pow(k, 2.2);
            gl_FragColor = vec4(mix(uB, uA, pow(k, 6.0)) * i * 1.3, 1.0);
          }`,
        side: THREE.BackSide,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [],
  );
  return (
    <group position={[0, -PLANET_R - 0.6, -8]}>
      <mesh material={surface}>
        <sphereGeometry args={[PLANET_R, 96, 48]} />
      </mesh>
      <mesh material={atmosphere} scale={ATMO}>
        <sphereGeometry args={[PLANET_R, 96, 48]} />
      </mesh>
    </group>
  );
}

/**
 * Space backdrop drawn only into three's transmission buffer. With an alpha canvas
 * three clears that buffer to 50% white, which turns glass milky; this gives the
 * crystal real space to refract while the canvas itself stays transparent.
 */
function RefractionBackdrop() {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uTop: { value: new THREE.Color("#030814") }, uLow: { value: new THREE.Color("#0a2147") } },
        vertexShader: /* glsl */ `
          varying vec3 vDir;
          void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: /* glsl */ `
          uniform vec3 uTop, uLow; varying vec3 vDir;
          void main() { gl_FragColor = vec4(mix(uLow, uTop, smoothstep(-0.05, 0.35, vDir.y)), 1.0); }`,
        side: THREE.BackSide,
        depthWrite: false,
      }),
    [],
  );
  return (
    <mesh
      material={mat}
      renderOrder={-10}
      onBeforeRender={(gl) => {
        mat.colorWrite = gl.getRenderTarget() !== null;
      }}
    >
      <sphereGeometry args={[300, 32, 16]} />
    </mesh>
  );
}

function Mountains() {
  const geo = useMemo(() => {
    const pos: number[] = [];
    const col: number[] = [];
    const navy = new THREE.Color("#030b1e");
    const rock = new THREE.Color("#12305e");
    const snow = new THREE.Color("#e4f2ff");
    const ice = new THREE.Color("#8fbbe6");
    const haze = new THREE.Color("#1d5fd0"); // horizon glow the ends dissolve into
    const n = 96;
    const peaks = Array.from({ length: n + 1 }, (_, i) => {
      const x = -40 + (80 * i) / n + (rand(i * 5.3) - 0.5) * 0.7;
      const fade = 1 - THREE.MathUtils.smoothstep(Math.abs(x), 9, 22);
      // low foothills, a few named-looking summits, valleys of uneven depth
      const summits = [[-8.5, 2], [-3, 1.2], [5.5, 2.6], [12.5, 1.8]].reduce((a, [c, k]) => a + k * Math.exp(-((x - c) ** 2) / 9), 0);
      const massif = 0.4 + Math.sin(x * 0.31 + 0.6) * 0.18 + Math.sin(x * 0.83 + 2) * 0.12 + summits;
      const h = i % 2 ? massif * (0.55 + rand(i) * 0.3) : massif * (0.85 + Math.pow(rand(i * 3.1), 2) * 0.35);
      const hh = Math.max(0.1, h * (0.25 + 0.75 * fade));
      // snowline: a fixed altitude, so only the taller summits wear caps (about their upper third)
      return { x, h: hh, s: Math.min(hh, Math.max(1.15 + rand(i + 4) * 0.2, hh * 0.64)), a: fade };
    });
    const push = (x: number, y: number, c: THREE.Color, a: number) => {
      pos.push(x, y, 0);
      const t = c.clone().lerp(haze, (1 - a) * 0.7);
      col.push(t.r, t.g, t.b, a);
    };
    for (let i = 0; i < n; i++) {
      const p0 = peaks[i], p1 = peaks[i + 1];
      const shade = p1.h < p0.h ? 1 : 0.62; // right-facing slopes catch the key light
      const top = snow.clone().multiplyScalar(shade), low = ice.clone().multiplyScalar(shade);
      // snow cap band
      push(p0.x, p0.s, low, p0.a); push(p1.x, p1.s, low, p1.a); push(p1.x, p1.h, top, p1.a);
      push(p0.x, p0.s, low, p0.a); push(p1.x, p1.h, top, p1.a); push(p0.x, p0.h, top, p0.a);
      // rock to deep navy, dissolving into the horizon glow at the foot
      push(p0.x, -1.6, navy, 0); push(p1.x, -1.6, navy, 0); push(p1.x, p1.s, rock, p1.a);
      push(p0.x, -1.6, navy, 0); push(p1.x, p1.s, rock, p1.a); push(p0.x, p0.s, rock, p0.a);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(col, 4));
    return g;
  }, []);
  return (
    // Alpha-blended but kept in the opaque pass (no `transparent`), so the glass still refracts it and the additive atmosphere glows over it.
    <mesh geometry={geo} position={[0, -0.95, -16]} scale={0.55}>
      <meshBasicMaterial vertexColors toneMapped={false} blending={THREE.CustomBlending} blendSrcAlpha={THREE.OneFactor} blendDstAlpha={THREE.OneMinusSrcAlphaFactor} />
    </mesh>
  );
}

function Stars({ animate, count = 2600 }: { animate: boolean; count?: number }) {
  const mat = useRef<THREE.ShaderMaterial>(null!);
  const { gl } = useThree();
  const geo = useMemo(() => {
    const p = new Float32Array(count * 3);
    const a = new Float32Array(count * 3); // size, phase, tint
    for (let i = 0; i < count; i++) {
      const th = rand(i + 0.1) * Math.PI * 2;
      const y = rand(i + 0.2) * 1.1 - 0.15;
      const r = 70 + rand(i + 0.3) * 60;
      const ring = Math.sqrt(1 - Math.min(1, y * y));
      p.set([Math.cos(th) * ring * r, y * r, Math.sin(th) * ring * r - 20], i * 3);
      a.set([0.6 + Math.pow(rand(i + 0.4), 6) * 3, rand(i + 0.5) * 6.28, rand(i + 0.6)], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    g.setAttribute("aData", new THREE.BufferAttribute(a, 3));
    return g;
  }, [count]);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uPx: { value: 1 } }), []);
  useFrame((s) => {
    uniforms.uPx.value = gl.getPixelRatio();
    if (animate) uniforms.uTime.value = s.clock.elapsedTime;
  });
  return (
    <points geometry={geo}>
      <shaderMaterial
        ref={mat}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexShader={/* glsl */ `
          uniform float uTime, uPx; attribute vec3 aData; varying float vA; varying float vTint;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vA = 0.55 + 0.45 * sin(uTime * (0.6 + aData.z * 1.4) + aData.y);
            vTint = aData.z;
            gl_PointSize = aData.x * uPx * 2.2;
            gl_Position = projectionMatrix * mv;
          }`}
        fragmentShader={/* glsl */ `
          varying float vA; varying float vTint;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            float a = smoothstep(0.5, 0.0, d);
            vec3 c = mix(vec3(0.92, 0.97, 1.0), vec3(0.45, 0.85, 1.0), step(0.75, vTint));
            gl_FragColor = vec4(c, a * a * vA * 0.9);
          }`}
      />
    </points>
  );
}

/* ------------------------------------------------------------------ rig */

function Rig({ animate, children }: { animate: boolean; children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null!);
  const target = useRef({ x: 0, y: 0 });
  const { camera, size } = useThree();

  useEffect(() => {
    const portrait = size.width / size.height < 0.85;
    camera.position.set(0, portrait ? 2.1 : 1.7, portrait ? 13.5 : 9.5);
    camera.lookAt(0, portrait ? 1.3 : 1.45, 0);
  }, [camera, size]);

  useEffect(() => {
    if (!animate) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      target.current.x = THREE.MathUtils.clamp(e.gamma / 30, -1, 1);
      target.current.y = THREE.MathUtils.clamp((e.beta - 45) / 30, -1, 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    // iOS gates orientation behind a permission prompt; there we just idle.
    const needsPermission = typeof (DeviceOrientationEvent as unknown as { requestPermission?: unknown }).requestPermission === "function";
    if (!needsPermission) window.addEventListener("deviceorientation", onTilt, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("deviceorientation", onTilt);
    };
  }, [animate]);

  useFrame((_, dt) => {
    if (!animate) return;
    const g = group.current;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, target.current.x * 0.12, 2.5, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, target.current.y * 0.05, 2.5, dt);
  });

  return <group ref={group}>{children}</group>;
}

function Scene({ animate }: { animate: boolean }) {
  const glow = useMemo(glowTexture, []);
  return (
    <>
      <ambientLight intensity={0.15} color="#9fc4ff" />
      <directionalLight position={[3, 6, 5]} intensity={1.6} color={ICE} />
      <pointLight position={[-3.5, 2.5, -2]} intensity={30} color={CYAN} distance={14} />
      <pointLight position={[3.5, 1.8, -2.5]} intensity={30} color={BLUE} distance={14} />
      <pointLight position={[0, 0.8, 1.6]} intensity={6} color={CYAN} distance={5} />

      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={1.6} color={ICE} position={[0, 6, 1]} rotation-x={Math.PI / 2} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={5} color={CYAN} position={[-5, 1.5, 0]} rotation-y={Math.PI / 2} scale={[1.2, 7, 1]} />
        <Lightformer form="rect" intensity={5} color={BLUE} position={[5, 1.5, -1]} rotation-y={-Math.PI / 2} scale={[1.2, 7, 1]} />
        <Lightformer form="rect" intensity={2.5} color={ICE} position={[2, 2, 6]} scale={[2, 4, 1]} />
        <Lightformer form="ring" intensity={2} color={CYAN} position={[-2, 3, 5]} scale={1.5} />
        <Lightformer form="rect" intensity={3} color={ICE} position={[-3, 4, 3]} rotation={[0.6, -0.8, 0]} scale={[0.4, 5, 1]} />
        <Lightformer form="rect" intensity={3} color={CYAN} position={[3, -1, 3]} rotation={[-0.4, 0.8, 0]} scale={[5, 0.4, 1]} />
      </Environment>

      <RefractionBackdrop />
      <Stars animate={animate} />
      <Rig animate={animate}>
        <Planet />
        <Mountains />
        <Trophy glow={glow} animate={animate} />
      </Rig>
    </>
  );
}

/* ------------------------------------------------------------------ fallback */

export function HeroFallback({ className }: { className?: string }) {
  return (
    <div className={`hero3d-fallback ${styles.fallback} ${className ?? ""}`} aria-hidden="true">
      <svg viewBox="0 0 400 480" role="presentation">
        <defs>
          <filter id="h3d-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="h3d-glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={ICE} stopOpacity="0.55" />
            <stop offset="0.5" stopColor={CYAN} stopOpacity="0.18" />
            <stop offset="1" stopColor={BLUE} stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="h3d-planet" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0a2147" />
            <stop offset="0.6" stopColor="#020713" />
          </linearGradient>
          {/* fades the horizon out at the svg edges so it never ends in a hard box */}
          <radialGradient id="h3d-fade-g" cx="200" cy="370" r="210" gradientUnits="userSpaceOnUse">
            <stop offset="0.55" stopColor="#fff" />
            <stop offset="1" stopColor="#000" />
          </radialGradient>
          <mask id="h3d-fade">
            <rect x="-60" y="0" width="520" height="480" fill="url(#h3d-fade-g)" />
          </mask>
          <radialGradient id="h3d-pool" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor={CYAN} stopOpacity="0.6" />
            <stop offset="1" stopColor={CYAN} stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* planet horizon */}
        <g mask="url(#h3d-fade)">
          <path d="M-60 430 Q200 300 460 430 V480 H-60 Z" fill="url(#h3d-planet)" />
          <path d="M-60 430 Q200 300 460 430" fill="none" stroke={BLUE} strokeWidth="6" strokeOpacity="0.5" filter="url(#h3d-glow)" />
          <path d="M-60 430 Q200 300 460 430" fill="none" stroke={CYAN} strokeWidth="1.8" filter="url(#h3d-glow)" />
        </g>
        <ellipse cx="200" cy="392" rx="170" ry="34" fill="url(#h3d-pool)" />
        {/* pedestal */}
        <path d="M80 392 L92 372 H308 L320 392 Z" fill="#0c2048" />
        <ellipse cx="200" cy="372" rx="108" ry="14" fill="#0a1a38" stroke={CYAN} strokeWidth="2.5" filter="url(#h3d-glow)" />
        {/* crystal */}
        <g stroke={ICE} strokeOpacity="0.55" strokeWidth="1.2" strokeLinejoin="round">
          <path d="M150 370 L140 250 L170 130 L222 30 L250 150 L262 260 L246 370 Z" fill="url(#h3d-glass)" />
          <path d="M170 130 L196 250 L222 30 M196 250 L140 250 M196 250 L262 260 M196 250 L200 370" fill="none" />
          <path d="M246 370 L268 290 L292 258 L296 300 L280 370 Z" fill="url(#h3d-glass)" />
          <path d="M152 370 L130 310 L122 286 L112 330 L120 370 Z" fill="url(#h3d-glass)" />
        </g>
        {/* F mark */}
        <g transform="translate(162 290) scale(0.78)" filter="url(#h3d-glow)">
          <path d="M24 0H100L93.5 14H36.5L20.5 50H2Z" fill={ICE} />
          <path d="M35 22H86L80 35H29Z" fill={CYAN} />
        </g>
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ root */

export default function HeroScene({ className }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [supported, setSupported] = useState<boolean | null>(null);
  const [lost, setLost] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    setSupported(hasWebGL());
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => setReduced(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    const onVis = () => setPageVisible(document.visibilityState === "visible");
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      mq.removeEventListener("change", onMq);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el || !supported) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [supported]);

  if (supported === false || lost) return <HeroFallback className={className} />;

  const frameloop = reduced ? "demand" : onScreen && pageVisible ? "always" : "never";

  return (
    <div ref={wrap} className={`${styles.root} ${className ?? ""}`} aria-hidden="true">
      {supported && (
        <Canvas
          frameloop={frameloop}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          camera={{ fov: 32, near: 0.1, far: 400, position: [0, 1.7, 9.5] }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
            gl.domElement.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
              setLost(true);
            });
          }}
        >
          <Scene animate={!reduced} />
        </Canvas>
      )}
    </div>
  );
}
