"use client";
import { Component, useEffect, type ReactNode } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls } from "@react-three/drei";
import { DoubleSide } from "three";
type XYZ = [number, number, number];

class SceneBoundary extends Component<
  { children: ReactNode; onUnavailable: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onUnavailable();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
function Jewel({ model, metal }: { model: string; metal: string }) {
  const tone = ["#f0bd63", "#dddfe2", "#eaa487"][Number(metal)] || "#f0bd63";
  const ring = ["band", "emerald", "wedding"].includes(model);
  const gold = (
    <meshStandardMaterial
      color={tone}
      metalness={0.96}
      roughness={0.19}
      side={DoubleSide}
    />
  );
  const micro = Math.PI * 2;
  const prongs = [
    [-0.36, -0.22],
    [-0.36, 0.22],
    [0.36, -0.22],
    [0.36, 0.22],
  ];
  if (!ring) {
    const bracelet = model === "bracelet",
      diamond = model === "plate";
    return (
      <group rotation={[0.35, 0, 0]} position={[0, 0.05, 0]}>
        {Array.from({ length: bracelet ? 58 : 86 }, (_, i) => {
          const a = (i / (bracelet ? 58 : 86)) * micro;
          const x = Math.cos(a) * (bracelet ? 1.32 : 1.55),
            y = Math.sin(a) * (bracelet ? 1.03 : 1.55);
          return (
            <mesh
              key={i}
              position={[x, y, 0]}
              rotation={[i % 2 ? Math.PI / 2 : 0, 0, a]}
              scale={[0.69, 1.08, 1]}
            >
              <torusGeometry args={[0.092, 0.024, 8, 18]} />
              {gold}
            </mesh>
          );
        })}
        {!bracelet && (
          <>
            <mesh position={[0, -1.7, 0.04]}>
              <torusGeometry args={[0.16, 0.037, 12, 34]} />
              {gold}
            </mesh>
            <mesh
              position={[0, -2.05, 0.05]}
              scale={diamond ? [1, 0.7, 0.21] : [0.63, 0.88, 0.36]}
              rotation={[0, 0, diamond ? Math.PI / 4 : 0]}
            >
              {diamond ? (
                <boxGeometry args={[0.62, 0.62, 0.34, 4, 4, 1]} />
              ) : (
                <icosahedronGeometry args={[0.5, 0]} />
              )}
              <meshPhysicalMaterial
                color={diamond ? tone : "#09794a"}
                metalness={diamond ? 0.9 : 0.2}
                roughness={0.16}
                clearcoat={1}
              />
            </mesh>
          </>
        )}
        {bracelet &&
          Array.from({ length: 15 }, (_, i) => {
            const a = 0.5 + i * 0.15;
            return (
              <mesh
                key={i}
                position={[Math.cos(a) * 1.32, Math.sin(a) * 1.03, 0.095]}
              >
                <octahedronGeometry args={[0.071]} />
                <meshPhysicalMaterial
                  color="#b4e9d8"
                  roughness={0.08}
                  clearcoat={1}
                />
              </mesh>
            );
          })}
      </group>
    );
  }
  return (
    <group rotation={[0.32, -0.25, -0.28]}>
      <mesh scale={[1, 1, model === "wedding" ? 2 : 1.25]}>
        <torusGeometry
          args={[1.06, model === "band" ? 0.15 : 0.115, 32, 144]}
        />
        {gold}
      </mesh>
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[0, 0, side * (model === "wedding" ? 0.2 : 0.113)]}
        >
          <torusGeometry args={[1.071, 0.041, 12, 144]} />
          {gold}
        </mesh>
      ))}
      {model === "wedding" &&
        Array.from({ length: 52 }, (_, i) => {
          const a = (i / 52) * micro;
          return (
            <mesh
              key={i}
              position={[1.17 * Math.cos(a), 1.17 * Math.sin(a), 0]}
              rotation={[0, 0, a]}
            >
              <sphereGeometry args={[0.038, 10, 8]} />
              {gold}
            </mesh>
          );
        })}
      {model === "emerald" && (
        <>
          <mesh position={[0, 1.17, 0]}>
            <boxGeometry args={[0.8, 0.12, 0.58]} />
            {gold}
          </mesh>
          {prongs.map(([x, z]) => (
            <mesh key={x + "," + z} position={[x, 1.39, z]}>
              <capsuleGeometry args={[0.053, 0.37, 8, 16]} />
              {gold}
            </mesh>
          ))}
          <mesh
            position={[0, 1.43, 0]}
            scale={[1.17, 0.54, 0.82]}
            rotation={[0, Math.PI / 4, 0]}
          >
            <cylinderGeometry args={[0.4, 0.28, 0.53, 8, 1]} />
            <meshPhysicalMaterial
              color="#006743"
              metalness={0.25}
              roughness={0.07}
              clearcoat={1}
              ior={1.57}
            />
          </mesh>
          {[-1, 1].flatMap((side) =>
            Array.from({ length: 7 }, (_, i) => {
              const a = 1 + i * 0.086;
              return (
                <mesh
                  key={side + ":" + i}
                  position={[
                    side * 1.14 * Math.cos(a),
                    1.14 * Math.sin(a),
                    0.13,
                  ]}
                >
                  <octahedronGeometry args={[0.055]} />
                  <meshPhysicalMaterial
                    color="#ecf8fb"
                    roughness={0.08}
                    clearcoat={1}
                  />
                </mesh>
              );
            }),
          )}
        </>
      )}
    </group>
  );
}
function ContextGuard({ onUnavailable }: { onUnavailable: () => void }) {
  const element = useThree((state) => state.gl.domElement);
  useEffect(() => {
    element.addEventListener("webglcontextlost", onUnavailable);
    return () => element.removeEventListener("webglcontextlost", onUnavailable);
  }, [element, onUnavailable]);
  return null;
}
export default function Scene({
  model,
  metal,
  light,
  angle,
  onUnavailable,
}: {
  model: string;
  metal: string;
  light: string;
  angle: string;
  onUnavailable: () => void;
}) {
  const position: XYZ =
    angle === "front"
      ? [0, 0, 6.6]
      : angle === "top"
        ? [0, 6.5, 0.1]
        : [3, 2.1, 5.6];
  return (
    <SceneBoundary onUnavailable={onUnavailable}>
      <Canvas
        style={{ width: "100%", height: "100%", touchAction: "none" }}
        aria-label="مدل تعاملی جواهر"
        dpr={[1, 1.45]}
        frameloop="demand"
        camera={{ position, fov: 44 }}
      >
        <ContextGuard onUnavailable={onUnavailable} />
        <ambientLight intensity={light === "natural" ? 1.5 : 0.85} />
        <Environment resolution={128} frames={1} key={light}>
          <Lightformer
            position={[1, 3, 3]}
            rotation={[0.4, 0.15, 0]}
            scale={[8, 2, 1]}
            intensity={light === "gallery" ? 6 : 4}
            color={light === "gallery" ? "#f7d097" : "white"}
          />
          <Lightformer
            position={[-3, 0, 0]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[3, 6, 1]}
            intensity={3}
            color={light === "natural" ? "#c9ddff" : "#fff1d4"}
          />
          <Lightformer
            position={[2, -3, -5]}
            rotation={[0, Math.PI, 0]}
            scale={[4, 3, 1]}
            intensity={3}
          />
        </Environment>
        <Jewel model={model} metal={metal} />
        <OrbitControls
          makeDefault
          enablePan={false}
          minDistance={2.2}
          maxDistance={10}
        />
      </Canvas>
    </SceneBoundary>
  );
}
