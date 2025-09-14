import React, { useRef, useEffect } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";

export default function GrowthModel(props) {
  const group = useRef();

  // Load model + animations
  const { scene, animations } = useGLTF("/models/grtw2.glb");
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    if (actions) {
      scene.traverse((child) => {
        if (child.isMesh) {
          if (
            child.name.toLowerCase().includes("plane") ||
            child.name.toLowerCase().includes("background")
          ) {
            child.visible = false;
          }
        }
      });

      const firstAction = Object.values(actions)[0];
      if (firstAction) {
        firstAction.reset().play();
      }
    }
  }, [actions]);

  return (
    <group ref={group} {...props} scale={2.2}>
      <primitive object={scene} />
    </group>
  );
}
