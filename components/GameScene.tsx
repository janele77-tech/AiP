// Fix: Suppress JSX intrinsic element errors for React Three Fiber components
// @ts-nocheck
import React, { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sky, OrbitControls, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { BallState, Hole, Character } from '../types';

interface GameSceneProps {
  ballState: BallState;
  setBallState: React.Dispatch<React.SetStateAction<BallState>>;
  hole: Hole;
  character: Character;
  onBallStopped: () => void;
  updateScreenPos: (pos: { x: number, y: number } | null) => void;
}

const Ball = ({ position, ballRef, color }: { position: [number, number, number], ballRef: any, color: string }) => {
  return (
    <mesh ref={ballRef} position={position} castShadow>
      <sphereGeometry args={[0.2, 32, 32]} />
      <meshStandardMaterial color={color} roughness={0.1} metalness={0.1} />
    </mesh>
  );
};

const Obstacles = ({ distance }: { distance: number }) => {
  return (
    <group>
      {/* Water Plane - Large coverage like the photo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, distance / 2]}>
        <planeGeometry args={[200, 300]} />
        <meshStandardMaterial color="#4facfe" transparent opacity={0.8} metalness={0.6} roughness={0.1} />
      </mesh>

      {/* Tee Box (发球台) - 球道起点 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <circleGeometry args={[8, 32]} />
        <meshStandardMaterial color="#d4a574" />
      </mesh>
      {/* Tee Box Marker */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 0]}>
        <ringGeometry args={[7, 8, 32]} />
        <meshStandardMaterial color="#8b6914" />
      </mesh>

      {/* Fairway (球道) - 从起点到终点 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, distance / 2]}>
        <planeGeometry args={[25, distance]} />
        <meshStandardMaterial color="#2d6a4f" />
      </mesh>

      {/* Middle Fairway Island */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[10, -0.1, distance * 0.4]}>
        <capsuleGeometry args={[8, 20, 4, 16]} />
        <meshStandardMaterial color="#2d6a4f" />
      </mesh>

      {/* Sand Bunker (White Sand from photo) */}
      {/* Fix: Replace invalid ellipseCurve with circleGeometry and scale for correct visualization */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-8, -0.05, distance * 0.7]} scale={[1, 1.6, 1]}>
        <circleGeometry args={[5, 32]} />
        <meshStandardMaterial color="#f8f9fa" />
      </mesh>

      {/* Green (果岭) - 球道终点 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, distance]}>
        <circleGeometry args={[12, 32]} />
        <meshStandardMaterial color="#70e000" />
      </mesh>
      {/* Green Ring Marker */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.07, distance]}>
        <ringGeometry args={[11, 12, 32]} />
        <meshStandardMaterial color="#38b000" />
      </mesh>

      {/* Simple Trees */}
      {[...Array(12)].map((_, i) => (
        <group key={i} position={[Math.sin(i) * 20, 0, i * 20]}>
          <mesh position={[0, 1, 0]}>
            <cylinderGeometry args={[0.2, 0.4, 2]} />
            <meshStandardMaterial color="#582f0e" />
          </mesh>
          <mesh position={[0, 2.5, 0]}>
            <sphereGeometry args={[1.5, 8, 8]} />
            <meshStandardMaterial color="#1b4332" />
          </mesh>
        </group>
      ))}

      {/* Flag */}
      <group position={[0, 0, distance]}>
        <mesh position={[0, 2.5, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 5]} />
          <meshStandardMaterial color="silver" />
        </mesh>
        <mesh position={[0.5, 4.5, 0]}>
          <planeGeometry args={[1, 0.6]} />
          <meshStandardMaterial color="red" side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
};

const SceneContent = ({ ballState, setBallState, hole, character, updateScreenPos, onBallStopped }: GameSceneProps) => {
  const ballRef = useRef<THREE.Mesh>(null!);
  const { camera, size } = useThree();
  
  useFrame(() => {
    if (ballRef.current) {
      const vector = new THREE.Vector3();
      ballRef.current.getWorldPosition(vector);
      vector.project(camera);
      const x = (vector.x * 0.5 + 0.5) * size.width;
      const y = (-(vector.y * 0.5) + 0.5) * size.height;
      updateScreenPos({ x, y });
    }

    if (ballState.isMoving) {
      const nextPos: [number, number, number] = [
        ballState.position[0] + ballState.velocity[0],
        ballState.position[1] + ballState.velocity[1],
        ballState.position[2] + ballState.velocity[2]
      ];

      const nextVel: [number, number, number] = [
        ballState.velocity[0],
        ballState.velocity[1] - 0.012, // Gravity
        ballState.velocity[2]
      ];

      // Simple collision and bounds check
      if (nextPos[1] <= 0) {
        nextPos[1] = 0;
        nextVel[1] = -nextVel[1] * 0.3; // Bounce
        nextVel[0] *= 0.94; // Higher friction on grass/sand
        nextVel[2] *= 0.94;

        if (Math.abs(nextVel[0]) < 0.01 && Math.abs(nextVel[2]) < 0.01) {
          const distToHole = Math.sqrt(Math.pow(nextPos[0], 2) + Math.pow(nextPos[2] - hole.distance, 2));
          const isInHole = distToHole < 0.8;
          
          setBallState(prev => ({ 
            ...prev, 
            position: nextPos, 
            velocity: [0, 0, 0], 
            isMoving: false, 
            isInHole 
          }));
          onBallStopped();
          return;
        }
      }

      setBallState(prev => ({ ...prev, position: nextPos, velocity: nextVel }));
    }
  });

  return (
    <>
      <Sky sunPosition={[100, 40, 100]} turbidity={0.05} rayleigh={0.2} inclination={0.6} azimuth={0.25} />
      <Environment preset="park" />
      <ambientLight intensity={0.6} />
      <directionalLight position={[50, 50, 50]} intensity={1.2} castShadow />
      <Ball position={ballState.position} ballRef={ballRef} color={character.color || "white"} />
      <Obstacles distance={hole.distance} />
      <OrbitControls target={ballState.position} enablePan={false} maxPolarAngle={Math.PI / 2.1} />
    </>
  );
};

const GameScene: React.FC<GameSceneProps> = (props) => {
  return (
    <div className="w-full h-full bg-sky-900">
      <Canvas shadows camera={{ position: [0, 15, -20], fov: 45 }}>
        <SceneContent {...props} />
      </Canvas>
    </div>
  );
};

export default GameScene;