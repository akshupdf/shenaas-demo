import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  PresentationControls,
  Environment,
  Html,
} from "@react-three/drei";
import GrowthModel from "./components/coind3D";
import ServicesScroll from "./components/scrollAnime";
import NavMenu from "./components/navbar";

export default function App() {
  return (
    <div>
      <NavMenu />
      <div className="flex min-h-screen w-full bg-[#e8d1a2] text-black">
        <div className="flex flex-1 flex-col justify-center items-start p-16">
          <h1 className="text-5xl font-bold">Grow Your Business 🚀</h1>
          <p className="text-xl my-4">With Shenaas Marketing Agency</p>
          <button className="px-8 py-4 rounded-lg border-none bg-blue-500 text-white text-base cursor-pointer mt-4">
            Get Started
          </button>
        </div>

        <div className="flex-2 min-h-screen pt-8 mt-14">
          <Canvas camera={{ position: [0, 0, 5], fov: 100 }}>
            <Suspense fallback={null}>
              <PresentationControls
                global
                polar={[-0.4, 0.4]}
                azimuth={[-0.2, 0.4]}
                config={{ mass: 2, tension: 400 }}
              >
                <GrowthModel position={[0, -0.2, 0]} />
              </PresentationControls>
              <Environment preset="city" />
            </Suspense>
          </Canvas>
        </div>
      </div>
      <div className="h-screen">
        <ServicesScroll />
      </div>
    </div>
  );
}
