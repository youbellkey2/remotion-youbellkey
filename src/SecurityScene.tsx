import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { AssetModel } from "./AssetModel";

const USE_QUATERNIUS_CHARACTER = false;

const Room: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const progress = interpolate(frame, [0, 360], [0, 1], { extrapolateRight: "clamp" });
  const cameraX = interpolate(progress, [0, 0.5, 1], [5.6, 4.8, 4.1]);
  const cameraY = interpolate(progress, [0, 1], [3.4, 3.1]);
  const cameraZ = interpolate(progress, [0, 1], [9.2, 8.0]);
  const walk = Math.sin(frame * 0.13);
  const personX = interpolate(frame, [30, 250, 340], [-4.8, -0.1, 0.4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const personVisible = interpolate(frame, [15, 35, 300, 340], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "#10151d" }}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ position: [cameraX, cameraY, cameraZ], fov: 38, near: 0.1, far: 100 }}
        shadows
      >
        <color attach="background" args={["#10151d"]} />
        <fog attach="fog" args={["#10151d", 13, 28]} />
        <ambientLight intensity={0.65} />
        <directionalLight position={[-4, 8, 5]} intensity={2.2} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} />
        <pointLight position={[3.5, 3.2, -1.5]} intensity={28} distance={8} color="#f6c78c" />
        <pointLight position={[-4, 2.5, 1]} intensity={12} distance={7} color="#8ab9ff" />

        {/* Room shell */}
        <mesh receiveShadow position={[0, -0.12, 0]}>
          <boxGeometry args={[12, 0.24, 9]} />
          <meshStandardMaterial color="#51483f" roughness={0.92} />
        </mesh>
        <mesh receiveShadow position={[0, 2.7, -4.45]}>
          <boxGeometry args={[12, 5.4, 0.22]} />
          <meshStandardMaterial color="#77716a" roughness={0.88} />
        </mesh>
        <mesh receiveShadow position={[-5.9, 2.7, 0]}>
          <boxGeometry args={[0.22, 5.4, 9]} />
          <meshStandardMaterial color="#625d58" roughness={0.9} />
        </mesh>
        <mesh receiveShadow position={[0, 5.35, 0]}>
          <boxGeometry args={[12, 0.18, 9]} />
          <meshStandardMaterial color="#282d36" roughness={1} />
        </mesh>

        {/* Rug */}
        <mesh receiveShadow position={[0.1, 0.015, 0.2]}>
          <boxGeometry args={[5.3, 0.035, 3.2]} />
          <meshStandardMaterial color="#303b48" roughness={1} />
        </mesh>

        {/* TV cabinet and television */}
        <mesh castShadow receiveShadow position={[2.65, 0.62, -3.7]}>
          <boxGeometry args={[3.8, 1.1, 0.72]} />
          <meshStandardMaterial color="#4b3327" roughness={0.48} />
        </mesh>
        <mesh castShadow position={[2.65, 2.1, -4.0]}>
          <boxGeometry args={[3.45, 1.95, 0.16]} />
          <meshStandardMaterial color="#10151b" metalness={0.55} roughness={0.2} />
        </mesh>
        <mesh position={[2.65, 2.1, -3.905]}>
          <planeGeometry args={[3.25, 1.75]} />
          <meshStandardMaterial color="#152b3b" emissive="#18364d" emissiveIntensity={1.4} roughness={0.2} />
        </mesh>
        <mesh position={[2.65, 2.1, -3.88]}>
          <planeGeometry args={[2.9, 1.48]} />
          <meshBasicMaterial color="#243f50" />
        </mesh>

        {/* Wall-mounted CCTV camera */}
        <group position={[-3.9, 4.15, -4.15]} rotation={[0, 0.18, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.72, 0.42, 0.48]} />
            <meshStandardMaterial color="#d8dce0" metalness={0.48} roughness={0.32} />
          </mesh>
          <mesh position={[0, -0.03, 0.28]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.15, 0.15, 0.22, 24]} />
            <meshStandardMaterial color="#202a35" metalness={0.65} roughness={0.22} />
          </mesh>
          <mesh position={[0, -0.03, 0.405]}>
            <sphereGeometry args={[0.095, 24, 16]} />
            <meshPhysicalMaterial color="#152d43" metalness={0.7} roughness={0.08} clearcoat={1} />
          </mesh>
          <mesh position={[0.24, 0.12, 0.1]}>
            <sphereGeometry args={[0.035, 12, 8]} />
            <meshBasicMaterial color="#e44b3b" />
          </mesh>
          <mesh position={[0, -0.35, -0.08]} rotation={[0, 0, -0.2]}>
            <boxGeometry args={[0.2, 0.45, 0.2]} />
            <meshStandardMaterial color="#8d969e" metalness={0.55} roughness={0.35} />
          </mesh>
        </group>

        {/* Visible cable route down the wall and behind the cabinet */}
        <mesh>
          <tubeGeometry args={[new THREE.CatmullRomCurve3([
            new THREE.Vector3(-3.9, 3.85, -4.0),
            new THREE.Vector3(-3.7, 3.2, -4.0),
            new THREE.Vector3(-3.65, 0.35, -4.0),
            new THREE.Vector3(-2.5, 0.2, -3.95),
            new THREE.Vector3(-0.9, 0.2, -3.9),
          ]), 72, 0.025, 8, false]} />
          <meshStandardMaterial color="#171a1e" roughness={0.82} />
        </mesh>

        {/* Side table and lamp */}
        <mesh castShadow position={[-3.6, 0.55, 1.2]}>
          <boxGeometry args={[1.2, 1.05, 1.0]} />
          <meshStandardMaterial color="#614332" roughness={0.68} />
        </mesh>
        <mesh castShadow position={[-3.6, 1.35, 1.2]}>
          <cylinderGeometry args={[0.24, 0.34, 0.5, 8]} />
          <meshStandardMaterial color="#d7c6a5" roughness={0.8} />
        </mesh>
        <pointLight position={[-3.6, 1.55, 1.2]} intensity={18} distance={4} color="#ffcb83" />

        {/* Animated human placeholder: replace with a licensed Quaternius GLB character */}
        {USE_QUATERNIUS_CHARACTER ? (
          <AssetModel src="/models/characters/quaternius-character.glb" position={[personX, 0, 1.15]} scale={1.0} />
        ) : (
        <group position={[personX, 0, 1.15]} visible={personVisible > 0.01}>
          <group position={[0, 0, 0]}>
            <mesh castShadow position={[0, 1.48, 0]}>
              <capsuleGeometry args={[0.28, 0.72, 5, 10]} />
              <meshStandardMaterial color="#263f58" roughness={0.78} />
            </mesh>
            <mesh castShadow position={[0, 2.15, 0]}>
              <sphereGeometry args={[0.22, 16, 12]} />
              <meshStandardMaterial color="#bd8d6b" roughness={0.9} />
            </mesh>
            <group position={[-0.36, 1.76, 0]} rotation={[0, 0, walk * 0.24]}>
              <mesh castShadow position={[0, -0.34, 0]}>
                <capsuleGeometry args={[0.095, 0.55, 4, 8]} />
                <meshStandardMaterial color="#bd8d6b" roughness={0.85} />
              </mesh>
            </group>
            <group position={[0.36, 1.76, 0]} rotation={[0, 0, -walk * 0.24]}>
              <mesh castShadow position={[0, -0.34, 0]}>
                <capsuleGeometry args={[0.095, 0.55, 4, 8]} />
                <meshStandardMaterial color="#bd8d6b" roughness={0.85} />
              </mesh>
            </group>
            <group position={[-0.15, 0.95, 0]} rotation={[walk * 0.28, 0, 0]}>
              <mesh castShadow position={[0, -0.43, 0]}>
                <capsuleGeometry args={[0.12, 0.66, 4, 8]} />
                <meshStandardMaterial color="#202832" roughness={0.88} />
              </mesh>
            </group>
            <group position={[0.15, 0.95, 0]} rotation={[-walk * 0.28, 0, 0]}>
              <mesh castShadow position={[0, -0.43, 0]}>
                <capsuleGeometry args={[0.12, 0.66, 4, 8]} />
                <meshStandardMaterial color="#202832" roughness={0.88} />
              </mesh>
            </group>
          </group>
        </group>
        )}

        {/* Foreground depth cue */}
        <mesh position={[0, 0.55, 3.75]} castShadow>
          <boxGeometry args={[4.4, 1.1, 0.5]} />
          <meshStandardMaterial color="#38302b" roughness={0.85} />
        </mesh>
      </ThreeCanvas>
      <div style={{
        position: "absolute", left: 54, top: 42, color: "#e8edf4",
        fontFamily: "Arial, sans-serif", letterSpacing: 3, fontSize: 20,
        fontWeight: 700, textTransform: "uppercase", opacity: 0.86
      }}>
        HOME SECURITY • 3D SCENE
      </div>
      <div style={{
        position: "absolute", right: 54, bottom: 42, color: "#aeb9c8",
        fontFamily: "Arial, sans-serif", letterSpacing: 2, fontSize: 14,
        opacity: 0.7
      }}>
        FRAME {String(frame).padStart(3, "0")} / 360
      </div>
    </AbsoluteFill>
  );
};

export const SecurityScene: React.FC = () => <Room />;
