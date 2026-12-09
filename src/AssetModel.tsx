import React, { useMemo } from "react";
import { useLoader } from "@react-three/fiber";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { AnimationMixer, Group } from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";

type AssetModelProps = {
  src: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
  animation?: string;
};

/**
 * Frame-driven GLB loader. Animation time is derived from the Remotion frame,
 * never wall-clock time, so seeking and rendering the same frame are repeatable.
 * Keep model files under public/models and pass an absolute public URL.
 */
export const AssetModel: React.FC<AssetModelProps> = ({
  src,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  animation,
}) => {
  const gltf = useLoader(GLTFLoader, src);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { model, mixer } = useMemo(() => {
    const model = clone(gltf.scene) as Group;
    const mixer = new AnimationMixer(model);
    const clip = animation
      ? gltf.animations.find((candidate) => candidate.name === animation)
      : gltf.animations[0];

    if (clip) mixer.clipAction(clip).play();
    return { model, mixer };
  }, [gltf, animation]);

  // AnimationMixer.setTime() evaluates the exact timeline position on every frame.
  mixer.setTime(frame / fps);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <primitive object={model} />
    </group>
  );
};
