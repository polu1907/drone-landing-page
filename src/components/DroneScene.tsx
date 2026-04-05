import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import * as THREE from "three";

// Reusable Propeller Component that spins independently
function Propeller({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (ref.current) {
      // Spin very fast
      ref.current.rotation.y += delta * 25;
    }
  });

  return (
    <group ref={ref} position={position}>
      {/* Two crossing blades */}
      <mesh>
        <boxGeometry args={[1.2, 0.015, 0.06]} />
        <meshStandardMaterial color="#daafafff" roughness={0.5} transparent opacity={0.6} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[1.2, 0.015, 0.06]} />
        <meshStandardMaterial color="#111111" roughness={0.5} transparent opacity={0.6} />
      </mesh>
      {/* Rotor Cap */}
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.04, 16]} />
        <meshStandardMaterial color="#silver" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}

function DroneMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += (mouse.x * 1.5 - groupRef.current.rotation.y) * 0.05;
    groupRef.current.rotation.x += (mouse.y * 0.5 - groupRef.current.rotation.x) * 0.05;
  });

  const handlePointerMove = (e: any) => {
    setMouse({
      x: (e.clientX / window.innerWidth) * 2 - 1,
      y: -(e.clientY / window.innerHeight) * 2 + 1,
    });
  };

  const arms = [
    { angle: Math.PI / 4, px: 0.3, pz: 0.4, led: "#00ff00" }, // front right (green led)
    { angle: -Math.PI / 4, px: -0.3, pz: 0.4, led: "#ff0000" }, // front left (red led)
    { angle: Math.PI * 0.75, px: 0.3, pz: -0.4, led: "#00ff00" }, // back right
    { angle: -Math.PI * 0.75, px: -0.3, pz: -0.4, led: "#ff0000" }, // back left
  ];

  return (
    <group ref={groupRef} onPointerMove={handlePointerMove}>
      {/* 
        ======== MAIN BODY ========
      */}
      {/* Core chassis */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.7, 0.25, 1.1]} />
        <meshStandardMaterial color="#a49292ff" metalness={0.6} roughness={0.5} />
      </mesh>

      {/* Top battery bay cover */}
      <mesh position={[0, 0.18, -0.1]}>
        <boxGeometry args={[0.4, 0.15, 0.6]} />
        <meshStandardMaterial color="#333333" metalness={0.4} roughness={0.6} />
      </mesh>

      {/* Vents / Detailing on side */}
      <mesh position={[0.36, 0, 0]}>
        <boxGeometry args={[0.02, 0.15, 0.5]} />
        <meshStandardMaterial color="#0a0a0a" />
      </mesh>
      <mesh position={[-0.36, 0, 0]}>
        <boxGeometry args={[0.02, 0.15, 0.5]} />
        <meshStandardMaterial color="#0a0a0a" />
      </mesh>

      {/* 
        ======== ARMS & MOTORS ========
      */}
      {arms.map((arm, i) => (
        <group key={`arm-${i}`} position={[arm.px, 0.05, arm.pz]} rotation={[0, arm.angle, 0]}>
          {/* Carbon fiber arm tube */}
          <mesh position={[0, 0, 0.7]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.035, 0.035, 1.4, 12]} />
            <meshStandardMaterial color="#181818" metalness={0.8} roughness={0.3} />
          </mesh>

          {/* Motor joint / base */}
          <mesh position={[0, 0, 1.35]}>
            <cylinderGeometry args={[0.1, 0.1, 0.2, 16]} />
            <meshStandardMaterial color="#111111" metalness={0.9} roughness={0.2} />
          </mesh>

          {/* LED light under motor */}
          <mesh position={[0, -0.1, 1.35]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial color={arm.led} emissive={arm.led} emissiveIntensity={2} />
          </mesh>

          {/* Propeller attached to the motor */}
          <Propeller position={[0, 0.15, 1.35]} />
        </group>
      ))}

      {/* 
        ======== GIMBAL & PAYLOAD ========
      */}
      <group position={[0, -0.2, 0.4]}>
        {/* Main drop post */}
        <mesh position={[0, -0.05, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.1]} />
          <meshStandardMaterial color="#111" metalness={0.8} />
        </mesh>

        {/* Gimbal shock absorber plate */}
        <mesh position={[0, -0.1, -0.05]}>
          <boxGeometry args={[0.3, 0.02, 0.2]} />
          <meshStandardMaterial color="#222" />
        </mesh>

        {/* Gimbal crossarm */}
        <mesh position={[0, -0.2, -0.05]}>
          <boxGeometry args={[0.4, 0.04, 0.04]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.7} />
        </mesh>

        {/* Left Camera (Wide) */}
        <group position={[-0.15, -0.3, -0.05]}>
          <mesh>
            <boxGeometry args={[0.15, 0.15, 0.18]} />
            <meshStandardMaterial color="#151515" />
          </mesh>
          {/* Lens */}
          <mesh position={[0, 0, 0.09]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.02]} />
            <meshStandardMaterial color="#050505" />
          </mesh>
          {/* Lens Glass */}
          <mesh position={[0, 0, 0.101]}>
            <sphereGeometry args={[0.03, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2.5]} rotation={[Math.PI / 2, 0, 0]} />
            <meshStandardMaterial color="#4a80ff" metalness={1} roughness={0} />
          </mesh>
        </group>

        {/* Right Camera (Zoom/Thermal) */}
        <group position={[0.15, -0.35, -0.05]}>
          {/* Larger box */}
          <mesh>
            <boxGeometry args={[0.18, 0.2, 0.25]} />
            <meshStandardMaterial color="#111111" />
          </mesh>
          {/* Huge Lens base */}
          <mesh position={[0, 0, 0.12]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.04]} />
            <meshStandardMaterial color="#050505" />
          </mesh>
          {/* Glass */}
          <mesh position={[0, 0, 0.141]}>
            <sphereGeometry args={[0.06, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2.5]} rotation={[Math.PI / 2, 0, 0]} />
            <meshStandardMaterial color="#2d1b4e" metalness={1} roughness={0} />
          </mesh>
        </group>
      </group>

      {/* 
        ======== LANDING GEAR ========
      */}
      {[-0.4, 0.4].map((x, i) => (
        <group key={`gear-${i}`} position={[x, -0.1, 0]}>
          {/* Front upright */}
          <mesh position={[0, -0.3, 0.3]} rotation={[0.2, 0, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 0.6]} />
            <meshStandardMaterial color="#1a1a1a" metalness={0.7} />
          </mesh>
          {/* Back upright */}
          <mesh position={[0, -0.3, -0.3]} rotation={[-0.2, 0, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 0.6]} />
            <meshStandardMaterial color="#1a1a1a" metalness={0.7} />
          </mesh>
          {/* Skid tube */}
          <mesh position={[0, -0.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 1.2]} />
            <meshStandardMaterial color="#111111" metalness={0.9} roughness={0.4} />
          </mesh>
        </group>
      ))}

    </group>
  );
}

function FloatingDrone() {
  const groupRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    if (!groupRef.current) return;
    // Floating motion
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.15;

    // Cursor-based rotation interpolation
    const mx = state.pointer.x;
    const my = state.pointer.y;
    targetRotation.current.y = mx * Math.PI * 0.4;
    targetRotation.current.x = my * Math.PI * 0.15;

    groupRef.current.rotation.y += (targetRotation.current.y - groupRef.current.rotation.y) * 0.04;
    groupRef.current.rotation.x += (targetRotation.current.x - groupRef.current.rotation.x) * 0.04;
  });

  return (
    <group ref={groupRef}>
      <DroneMesh />
    </group>
  );
}

const DroneScene = () => {
  return (
    <div className="h-full w-full">
      {/* Adusted camera to perfectly frame the wider detailed drone */}
      <Canvas camera={{ position: [0, 1, 4.5], fov: 40 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.4} />
        {/* Soft overhead light */}
        <directionalLight position={[0, 8, 2]} intensity={0.8} color="#ffffff" />
        {/* Front rim light (blueish) */}
        <pointLight position={[3, 2, 4]} intensity={0.5} color="#4fc3f7" />
        {/* Back rim light (greenish) */}
        <pointLight position={[-3, -2, -4]} intensity={0.4} color="#3ecf8e" />
        <FloatingDrone />
      </Canvas>
    </div>
  );
};

export default DroneScene;
