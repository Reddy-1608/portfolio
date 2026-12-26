"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { globePins } from "@/content/globe";
import type { GlobePin } from "@/content/types";
import { createDottedEarthCanvas, latLonToXYZ } from "./earthTexture";

export interface EarthSceneProps {
  selectedId: string | null;
  onSelect: (id: string) => void;
  isTouch: boolean;
  reducedMotion: boolean;
  distance: number; // camera distance, changed by the + / − buttons
  hoveredId: string | null;
  onHover: (id: string | null) => void;
  /** The pin label buttons live outside the canvas (in GlobeHero); we move them every frame. */
  labelRefs: React.RefObject<(HTMLButtonElement | null)[]>;
}

const EARTH_TILT = 0.35;
export const PIN_ZOOM = 2.75; // how close the camera flies to a selected pin

/* ---------- Earth surface ---------- */
function DottedEarthMaterial({ size }: { size: number }) {
  const texture = useMemo(() => {
    const t = new THREE.CanvasTexture(createDottedEarthCanvas(size));
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, [size]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <meshStandardMaterial
      map={texture}
      emissiveMap={texture}
      emissive="#ffffff"
      emissiveIntensity={0.55}
      roughness={0.85}
      metalness={0.1}
    />
  );
}

/* ---------- Glow around the planet ---------- */
function Atmosphere() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uColor: { value: new THREE.Color("#3fb8ff") } },
        vertexShader: `varying vec3 vNormal;
          void main(){ vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: `varying vec3 vNormal; uniform vec3 uColor;
          void main(){ float i = pow(0.68 - dot(vNormal, vec3(0.0,0.0,1.0)), 3.0);
          gl_FragColor = vec4(uColor, 1.0) * i; }`,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      }),
    []
  );
  return (
    <mesh scale={1.17}>
      <sphereGeometry args={[1, 64, 64]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

/* ---------- One clickable pin ---------- */
function Pin({ pin, hot, onSelect, onHover }: { pin: GlobePin; hot: boolean; onSelect: (id: string) => void; onHover: (id: string | null) => void }) {
  const ring = useRef<THREE.Mesh>(null);
  const pos = useMemo(() => new THREE.Vector3(...latLonToXYZ(pin.lat, pin.lon, 1.005)), [pin]);
  const quat = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), pos.clone().normalize()), [pos]);

  useFrame(({ clock }) => {
    if (!ring.current) return;
    const s = 1 + ((clock.elapsedTime * 0.8 + pin.lat) % 1) * 1.6;
    ring.current.scale.setScalar(s);
    (ring.current.material as THREE.MeshBasicMaterial).opacity = 0.9 * (1 - (s - 1) / 1.6);
  });

  const handlers = {
    onClick: (e: { stopPropagation: () => void }) => { e.stopPropagation(); onSelect(pin.id); },
    onPointerOver: (e: { stopPropagation: () => void }) => { e.stopPropagation(); onHover(pin.id); document.body.style.cursor = "pointer"; },
    onPointerOut: () => { onHover(null); document.body.style.cursor = ""; },
  };

  return (
    <group name={`pin-${pin.id}`} position={pos} quaternion={quat}>
      <mesh>
        <sphereGeometry args={[hot ? 0.03 : 0.022, 16, 16]} />
        <meshBasicMaterial color={hot ? "#ffffff" : "#5ef0ff"} toneMapped={false} />
      </mesh>
      <mesh ref={ring}>
        <ringGeometry args={[0.028, 0.036, 32]} />
        <meshBasicMaterial color="#5ef0ff" transparent side={THREE.DoubleSide} depthWrite={false} toneMapped={false} />
      </mesh>
      {/* invisible bigger hit area so pins are easy to click/tap */}
      <mesh visible={false} {...handlers}>
        <sphereGeometry args={[0.07, 8, 8]} />
      </mesh>
    </group>
  );
}

/* ---------- Moves the HTML labels so they follow their pins ---------- */
function LabelTracker({ labelRefs }: { labelRefs: EarthSceneProps["labelRefs"] }) {
  const { camera, scene, size } = useThree();
  const v = useMemo(() => new THREE.Vector3(), []);
  const camDir = useMemo(() => new THREE.Vector3(), []);
  useFrame(() => {
    camDir.copy(camera.position).normalize();
    globePins.forEach((pin, i) => {
      const el = labelRefs.current?.[i];
      const obj = scene.getObjectByName(`pin-${pin.id}`);
      if (!el || !obj) return;
      obj.getWorldPosition(v);
      const facing = v.clone().normalize().dot(camDir);
      v.project(camera);
      const x = ((v.x + 1) / 2) * size.width;
      const y = ((1 - v.y) / 2) * size.height;
      const visible = facing > 0.18;
      el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -150%)`;
      el.style.opacity = visible ? String(Math.min(1, (facing - 0.18) * 4)) : "0";
      el.style.pointerEvents = visible ? "auto" : "none";
      el.tabIndex = visible ? 0 : -1;
    });
  });
  return null;
}

/* ---------- Planet + pins, rotating ---------- */
function Planet({ selectedId, onSelect, isTouch, reducedMotion, hoveredId, onHover }: Omit<EarthSceneProps, "distance" | "labelRefs">) {
  const spin = useRef<THREE.Group>(null);

  useFrame((_, dt) => {
    if (!spin.current || reducedMotion || selectedId) return;
    spin.current.rotation.y += dt * 0.09;
  });

  return (
    <group rotation={[EARTH_TILT, 0, 0]}>
      <group ref={spin} name="spin" rotation={[0, -1.4, 0]}>
        <mesh>
          <sphereGeometry args={[1, isTouch ? 64 : 128, isTouch ? 64 : 128]} />
          <DottedEarthMaterial size={isTouch ? 1536 : 2048} />
        </mesh>
        {globePins.map((p) => (
          <Pin key={p.id} pin={p} hot={p.id === selectedId || p.id === hoveredId} onSelect={onSelect} onHover={onHover} />
        ))}
      </group>
      <Atmosphere />
    </group>
  );
}

/* ---------- Smoothly flies the camera to the selected pin ---------- */
function CameraRig({ selectedId, controls }: { selectedId: string | null; controls: React.RefObject<OrbitControlsImpl | null> }) {
  const { camera, scene } = useThree();
  const arrived = useRef(true);
  const desired = useRef(new THREE.Vector3());

  useEffect(() => {
    if (!selectedId) return;
    const pin = globePins.find((p) => p.id === selectedId);
    const spin = scene.getObjectByName("spin");
    if (!pin || !spin) return;
    spin.updateWorldMatrix(true, false);
    const world = new THREE.Vector3(...latLonToXYZ(pin.lat, pin.lon, 1)).applyMatrix4(spin.matrixWorld);
    desired.current.copy(world.normalize().multiplyScalar(PIN_ZOOM));
    arrived.current = false;
  }, [selectedId, scene]);

  useFrame((_, dt) => {
    if (arrived.current) return;
    camera.position.lerp(desired.current, 1 - Math.pow(0.02, dt));
    camera.lookAt(0, 0, 0);
    controls.current?.update();
    if (camera.position.distanceTo(desired.current) < 0.01) arrived.current = true;
  });
  return null;
}

/* ---------- Zoom in / out smoothly when the buttons are pressed ---------- */
function DistanceRig({ distance, controls }: { distance: number; controls: React.RefObject<OrbitControlsImpl | null> }) {
  const { camera } = useThree();
  const done = useRef(true);
  useEffect(() => { done.current = false; }, [distance]);
  useFrame((_, dt) => {
    if (done.current) return;
    const len = camera.position.length();
    const next = THREE.MathUtils.lerp(len, distance, 1 - Math.pow(0.02, dt));
    camera.position.setLength(next);
    controls.current?.update();
    if (Math.abs(next - distance) < 0.005) done.current = true;
  });
  return null;
}

export default function EarthScene(props: EarthSceneProps) {
  const controls = useRef<OrbitControlsImpl | null>(null);
  return (
    <Canvas
      camera={{ position: [0, 0, 3.1], fov: 45 }}
      dpr={[1, props.isTouch ? 1.5 : 2]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ touchAction: props.isTouch ? "pan-y" : "none" }}
      aria-label="Interactive 3D Earth. Each glowing pin opens a section of the portfolio."
      role="img"
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 2, 5]} intensity={1.4} />
      <pointLight position={[-5, -2, -4]} intensity={0.6} color="#6d5dfc" />
      <Stars radius={60} depth={40} count={props.isTouch ? 1400 : 3500} factor={3} saturation={0} fade speed={props.reducedMotion ? 0 : 0.6} />
      <Suspense fallback={null}>
        <Planet selectedId={props.selectedId} onSelect={props.onSelect} isTouch={props.isTouch} reducedMotion={props.reducedMotion} hoveredId={props.hoveredId} onHover={props.onHover} />
      </Suspense>
      <CameraRig selectedId={props.selectedId} controls={controls} />
      <DistanceRig distance={props.distance} controls={controls} />
      <LabelTracker labelRefs={props.labelRefs} />
      {!props.isTouch && (
        <OrbitControls
          ref={controls}
          enablePan={false}
          enableDamping
          dampingFactor={0.08}
          enableZoom={false /* zoom with the + / − buttons so page scrolling never gets trapped */}
          rotateSpeed={0.5}
          zoomSpeed={0.6}
        />
      )}
    </Canvas>
  );
}
