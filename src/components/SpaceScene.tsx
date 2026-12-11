import { useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import astronaut from "../../assets/skyvex-astronaut.svg";

interface SpaceSceneProps {
  reducedMotion: boolean;
  simpleParticles: boolean;
}

interface SceneProps extends SpaceSceneProps {
  pointer: MutableRefObject<THREE.Vector2>;
}

function Cube({ pointer, reducedMotion }: Pick<SceneProps, "pointer" | "reducedMotion">) {
  const group = useRef<THREE.Group>(null);
  const geometry = useMemo(() => new THREE.BoxGeometry(1.62, 1.62, 1.62), []);
  const edges = useMemo(() => new THREE.EdgesGeometry(geometry), [geometry]);

  useFrame(({ clock }, delta) => {
    const cube = group.current;
    if (!cube || reducedMotion) return;

    cube.rotation.y += delta * 0.18;
    cube.rotation.x = THREE.MathUtils.damp(
      cube.rotation.x,
      -0.16 - pointer.current.y * 0.12,
      4,
      delta,
    );
    cube.rotation.z = THREE.MathUtils.damp(
      cube.rotation.z,
      pointer.current.x * 0.08,
      4,
      delta,
    );
    cube.position.y = 0.38 + Math.sin(clock.elapsedTime * 0.7) * 0.13;
  });

  return (
    <group ref={group} position={[-0.65, 0.38, 0.4]}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          color="#147bff"
          emissive="#073a93"
          emissiveIntensity={0.45}
          metalness={0.34}
          roughness={0.18}
          transparent
          opacity={0.62}
        />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#70e6ff" transparent opacity={0.95} />
      </lineSegments>
      <mesh position={[0, 0, 0.82]}>
        <planeGeometry args={[1.1, 0.3]} />
        <meshBasicMaterial
          color="#effaff"
          transparent
          opacity={0.82}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function StarField({ count }: { count: number }) {
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      values[index * 3] = ((index * 37) % 101) / 5.2 - 9.7;
      values[index * 3 + 1] = ((index * 61) % 97) / 5 - 9.2;
      values[index * 3 + 2] = -3 - ((index * 13) % 20) / 10;
    }
    return values;
  }, [count]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#9bdcff"
        size={0.035}
        sizeAttenuation
        transparent
        opacity={0.76}
      />
    </points>
  );
}

function SpaceContents({ pointer, reducedMotion, simpleParticles }: SceneProps) {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!group.current || reducedMotion) return;
    const targetX = simpleParticles ? 0 : pointer.current.x * 0.035;
    const targetY = simpleParticles ? 0 : -pointer.current.y * 0.035;
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      targetX,
      2.5,
      delta,
    );
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      targetY,
      2.5,
      delta,
    );
  });

  return (
    <>
      <color attach="background" args={["#030819"]} />
      <ambientLight intensity={0.75} />
      <pointLight position={[3, 3, 5]} color="#47bfff" intensity={75} />
      <pointLight position={[-4, -1, 2]} color="#147bff" intensity={34} />
      <StarField count={simpleParticles ? 55 : 125} />
      <group ref={group}>
        <mesh position={[0, -6.2, -3]}>
          <sphereGeometry args={[5.2, 64, 36]} />
          <meshStandardMaterial
            color="#071738"
            emissive="#0b3d9b"
            emissiveIntensity={0.38}
            roughness={0.78}
            metalness={0.12}
          />
        </mesh>
        <mesh position={[0, -6.13, -3]}>
          <sphereGeometry args={[5.27, 64, 36]} />
          <meshBasicMaterial
            color="#147bff"
            side={THREE.BackSide}
            transparent
            opacity={0.14}
          />
        </mesh>
        <mesh position={[-0.55, 0.12, -0.65]} rotation={[0.95, 0.1, -0.25]}>
          <torusGeometry args={[2.32, 0.012, 8, 160]} />
          <meshBasicMaterial color="#147bff" transparent opacity={0.82} />
        </mesh>
        <mesh position={[-0.55, 0.12, -0.6]} rotation={[1.13, -0.18, 0.12]}>
          <torusGeometry args={[2.58, 0.009, 8, 160]} />
          <meshBasicMaterial color="#b6ff00" transparent opacity={0.54} />
        </mesh>
        <Cube pointer={pointer} reducedMotion={reducedMotion} />
        <mesh position={[2.7, -1.35, 0.3]} rotation={[0.4, 0.7, 0.2]} scale={0.18}>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#6480a6" roughness={0.9} />
        </mesh>
        <mesh position={[-3.4, -1.9, -0.8]} rotation={[0.2, 0.3, 0.6]} scale={0.12}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#4d6488" roughness={0.92} />
        </mesh>
      </group>
    </>
  );
}

function SpaceFallback() {
  return (
    <div className="space-fallback" aria-hidden="true">
      <div className="fallback-earth" />
      <div className="fallback-orbit fallback-orbit-blue" />
      <div className="fallback-orbit fallback-orbit-lime" />
      <div className="fallback-cube"><span>SKYVEX '26</span></div>
    </div>
  );
}

export default function SpaceScene({
  reducedMotion,
  simpleParticles,
}: SpaceSceneProps) {
  const pointer = useRef(new THREE.Vector2());

  return (
    <div
      className="space-scene"
      role="img"
      aria-label="An astronaut reaches toward a blue holographic cube above Earth's glowing horizon"
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        pointer.current.set(
          ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
          ((event.clientY - bounds.top) / bounds.height) * 2 - 1,
        );
      }}
      onPointerLeave={() => pointer.current.set(0, 0)}
    >
      <Canvas
        className="space-canvas"
        camera={{ position: [0, 0, 8], fov: 42 }}
        dpr={simpleParticles ? 1 : [1, 1.6]}
        frameloop={reducedMotion ? "demand" : "always"}
        fallback={<SpaceFallback />}
      >
        <SpaceContents
          pointer={pointer}
          reducedMotion={reducedMotion}
          simpleParticles={simpleParticles}
        />
      </Canvas>
      <img className="space-astronaut" src={astronaut} alt="" />
      <span className="space-caption" aria-hidden="true">
        BUILD<br /><b>BEYOND BOUNDARIES</b>
      </span>
    </div>
  );
}
