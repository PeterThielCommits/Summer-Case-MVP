"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { EmblemFallback } from "./EmblemFallback";

// Ballot palette.
const INK = "#1f2f86";
const PAPER = "#eef2ee";
const STAMP = "#6c2fae";
const CYAN = "#2fd4ff";

// Founders League F, viewBox 0 0 100 64.
const F_TOP: [number, number][] = [[24, 0], [100, 0], [93.5, 14], [36.5, 14], [20.5, 50], [2, 50]];
const F_MID: [number, number][] = [[35, 22], [86, 22], [80, 35], [29, 35]];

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

function fGeometry(pts: [number, number][]) {
  const s = new THREE.Shape();
  pts.forEach(([x, y], i) => (i ? s.lineTo(x - 51, 25 - y) : s.moveTo(x - 51, 25 - y)));
  const g = new THREE.ExtrudeGeometry(s, { depth: 10, bevelEnabled: true, bevelThickness: 2.2, bevelSize: 1.6, bevelSegments: 4, curveSegments: 1 });
  g.translate(0, 0, -5);
  return g;
}

/** The league mark as a lacquered cobalt object with a cyan enamel bar, orbited by the violet stamp ring. */
function Emblem({ animate }: { animate: boolean }) {
  const float = useRef<THREE.Group>(null!);
  const mark = useRef<THREE.Group>(null!);
  const ring = useRef<THREE.Group>(null!);
  const [top, mid] = useMemo(() => [fGeometry(F_TOP), fGeometry(F_MID)], []);

  useFrame((s, dt) => {
    if (!animate) return;
    const t = s.clock.elapsedTime;
    float.current.position.y = Math.sin(t * 0.9) * 0.07;
    mark.current.rotation.y = Math.sin(t * 0.45) * 0.5;
    mark.current.rotation.z = Math.sin(t * 0.6) * 0.03;
    ring.current.rotation.z += dt * 0.35;
  });

  return (
    <group ref={float}>
      <group ref={mark} rotation={[0, animate ? 0 : -0.35, 0]}>
        <group scale={0.011}>
          <mesh geometry={top}>
            <meshPhysicalMaterial color={INK} metalness={0.35} roughness={0.2} clearcoat={1} clearcoatRoughness={0.06} envMapIntensity={1.5} />
          </mesh>
          <mesh geometry={mid}>
            <meshPhysicalMaterial color={CYAN} emissive={CYAN} emissiveIntensity={0.18} metalness={0.1} roughness={0.15} clearcoat={1} clearcoatRoughness={0.05} envMapIntensity={1.2} />
          </mesh>
        </group>
      </group>
      <group rotation={[1.3, 0.16, 0]}>
        <group ref={ring}>
          <mesh>
            <torusGeometry args={[0.74, 0.016, 16, 160]} />
            <meshPhysicalMaterial color={STAMP} metalness={0.6} roughness={0.25} clearcoat={1} envMapIntensity={1.4} />
          </mesh>
          {/* a single bead marks the ring's turn */}
          <mesh position={[0.74, 0, 0]}>
            <sphereGeometry args={[0.042, 24, 16]} />
            <meshPhysicalMaterial color={STAMP} metalness={0.5} roughness={0.2} clearcoat={1} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function Rig({ animate, children }: { animate: boolean; children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null!);
  const target = useRef({ x: 0, y: 0 });
  const { camera, size } = useThree();

  useEffect(() => {
    // Small canvases (phone corner) frame the mark tighter.
    const small = size.width < 240;
    camera.position.set(0, small ? 0.5 : 0.75, small ? 4.3 : 6.6);
    camera.lookAt(0, small ? -0.1 : -0.25, 0);
  }, [camera, size]);

  useEffect(() => {
    if (!animate) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.current.x = (e.clientX / innerWidth) * 2 - 1;
      target.current.y = (e.clientY / innerHeight) * 2 - 1;
    };
    addEventListener("pointermove", onMove, { passive: true });
    return () => removeEventListener("pointermove", onMove);
  }, [animate]);

  useFrame((_, dt) => {
    if (!animate) return;
    const g = group.current;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, target.current.x * 0.35, 3, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, target.current.y * 0.18, 3, dt);
  });

  return <group ref={group}>{children}</group>;
}

function Scene({ animate }: { animate: boolean }) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[2, 4, 5]} intensity={1.2} />
      {/* Local studio: no HDR download, reflections come from these panels. */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.4} color="#ffffff" position={[0, 5, 2]} rotation-x={Math.PI / 2} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={1.6} color={PAPER} position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[3, 8, 1]} />
        <Lightformer form="rect" intensity={2.2} color="#c9b5ff" position={[5, 0.5, 0]} rotation-y={-Math.PI / 2} scale={[1.2, 8, 1]} />
        <Lightformer form="rect" intensity={3} color="#ffffff" position={[1.5, 1.5, 6]} scale={[2.5, 1, 1]} />
        <Lightformer form="ring" intensity={2} color={CYAN} position={[-2.5, 2.5, 4]} scale={1.2} />
        <Lightformer form="rect" intensity={0.6} color={INK} position={[0, -4, 0]} rotation-x={-Math.PI / 2} scale={[10, 10, 1]} />
      </Environment>
      <Rig animate={animate}>
        <group position-y={-0.1}>
          <Emblem animate={animate} />
        </group>
      </Rig>
      <ContactShadows position={[0, -0.52, 0]} opacity={0.45} scale={2.1} blur={2} far={1.2} resolution={256} color={INK} frames={animate ? Infinity : 1} />
    </>
  );
}

/** WebGL league emblem over the ballot seal. Static SVG mark when WebGL is missing or lost. */
export default function BallotScene({ className }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [supported, setSupported] = useState<boolean | null>(null);
  const [lost, setLost] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    setSupported(hasWebGL());
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => setReduced(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    const onVis = () => setPageVisible(document.visibilityState === "visible");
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

  if (supported === false || lost) return <EmblemFallback className={className} />;

  const frameloop = reduced ? "demand" : onScreen && pageVisible ? "always" : "never";

  return (
    <div ref={wrap} className={className} aria-hidden="true">
      {supported && (
        <Canvas
          frameloop={frameloop}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance", toneMapping: THREE.NeutralToneMapping }}
          camera={{ fov: 30, near: 0.1, far: 50, position: [0, 0.55, 6.6] }}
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
