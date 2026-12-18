import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  Center,
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  MeshReflectorMaterial,
  Text3D,
} from '@react-three/drei';
import * as THREE from 'three';
import helvetikerFont from 'three/examples/fonts/helvetiker_bold.typeface.json';
import { PROFILE } from '../data/profile';

function StudioLights() {
  return (
    <>
      <ambientLight intensity={0.45} color="#81B1D5" />
      <directionalLight
        position={[5, 8, 6]}
        intensity={2.4}
        color="#FFFFFF"
        castShadow={false}
      />
      <pointLight position={[-5, 3, 4]} intensity={2.8} color="#2A2CFF" distance={18} />
      <pointLight position={[4, 2, -2]} intensity={2.2} color="#A0D2E7" distance={16} />
      <spotLight
        position={[0, 8, 5]}
        angle={0.55}
        penumbra={0.9}
        intensity={3.0}
        color="#A0D2E7"
      />

      {/* Procedural studio lightformers (zero external HDRI CDN requests) */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={3.2}
            color="#FFFFFF"
            scale={[12, 2.5, 1]}
            position={[0, 6, -4]}
          />
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#A0D2E7"
            scale={[10, 3, 1]}
            position={[-6, 3, 2]}
            rotation={[0, Math.PI / 3, 0]}
          />
          <Lightformer
            form="rect"
            intensity={3.4}
            color="#2A2CFF"
            scale={[10, 4, 1]}
            position={[6, 2, 2]}
            rotation={[0, -Math.PI / 3, 0]}
          />
          <Lightformer
            form="ring"
            intensity={2.0}
            color="#81B1D5"
            scale={5}
            position={[0, 1, 6]}
          />
        </group>
      </Environment>
    </>
  );
}

function HeroTypography({ isMobile, reducedMotion }) {
  const groupRef = useRef(null);
  const { viewport } = useThree();

  // Scale lettering smoothly to fit mobile through ultra-wide screens
  const responsiveScale = useMemo(() => {
    const base = Math.min(viewport.width / 10.5, 1.15);
    return isMobile ? Math.max(0.56, base * 0.92) : Math.max(0.72, base);
  }, [viewport.width, isMobile]);

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    const scrollProgress = Math.min(window.scrollY / (window.innerHeight || 800), 1);
    const targetRotY = state.pointer.x * 0.14 - 0.1;
    const targetRotX = -0.22 + state.pointer.y * 0.06 + scrollProgress * 0.14;
    const targetPosY = 0.08 - scrollProgress * 0.45;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      0.06
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      0.06
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetPosY,
      0.06
    );
  });

  return (
    <group ref={groupRef} scale={responsiveScale} position={[0, 0.08, 0]} rotation={[-0.22, -0.1, 0]}>
      <Center>
        <Text3D
          font={helvetikerFont}
          size={1.68}
          height={0.62}
          curveSegments={isMobile ? 10 : 16}
          bevelEnabled
          bevelThickness={0.075}
          bevelSize={0.038}
          bevelOffset={0}
          bevelSegments={isMobile ? 4 : 6}
          letterSpacing={0.06}
        >
          {PROFILE.hero3DText}
          <meshPhysicalMaterial
            color="#26408B"
            emissive="#14198a"
            emissiveIntensity={0.38}
            metalness={0.28}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.08}
            reflectivity={0.95}
            envMapIntensity={1.65}
          />
        </Text3D>
      </Center>
    </group>
  );
}

function FloatingPrimitives({ isMobile, reducedMotion }) {
  const clusterRef = useRef(null);

  useFrame((state) => {
    if (!clusterRef.current || reducedMotion) return;
    clusterRef.current.position.x = THREE.MathUtils.lerp(
      clusterRef.current.position.x,
      state.pointer.x * 0.35,
      0.04
    );
    clusterRef.current.position.y = THREE.MathUtils.lerp(
      clusterRef.current.position.y,
      state.pointer.y * 0.22,
      0.04
    );
  });

  const floatSpeed = reducedMotion ? 0 : 1.4;
  const floatIntensity = reducedMotion ? 0 : 0.55;

  return (
    <group ref={clusterRef}>
      {/* Glossy electric-blue sphere left */}
      <Float speed={floatSpeed} rotationIntensity={0.3} floatIntensity={floatIntensity}>
        <mesh position={[isMobile ? -2.2 : -4.1, 1.35, -1.2]} scale={isMobile ? 0.52 : 0.72}>
          <sphereGeometry args={[0.75, 32, 32]} />
          <meshPhysicalMaterial
            color="#2A2CFF"
            metalness={0.25}
            roughness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.05}
            envMapIntensity={1.8}
          />
        </mesh>
      </Float>

      {/* Ice-blue torus ring upper right */}
      <Float speed={floatSpeed * 0.85} rotationIntensity={0.65} floatIntensity={floatIntensity}>
        <mesh
          position={[isMobile ? 2.1 : 4.15, 1.55, -1.5]}
          rotation={[0.6, 0.4, 0.2]}
          scale={isMobile ? 0.52 : 0.76}
        >
          <torusGeometry args={[0.72, 0.24, 24, 48]} />
          <meshPhysicalMaterial
            color="#A0D2E7"
            metalness={0.45}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.08}
            envMapIntensity={1.6}
          />
        </mesh>
      </Float>

      {/* Deep royal rounded capsule bottom-right */}
      {!isMobile && (
        <Float speed={floatSpeed * 1.1} rotationIntensity={0.45} floatIntensity={floatIntensity}>
          <mesh position={[4.4, -0.3, 0.6]} rotation={[0.4, 0.3, -0.5]}>
            <capsuleGeometry args={[0.32, 0.9, 12, 24]} />
            <meshPhysicalMaterial
              color="#3D60A7"
              metalness={0.35}
              roughness={0.15}
              clearcoat={1}
              envMapIntensity={1.5}
            />
          </mesh>
        </Float>
      )}

      {/* Faceted icosahedron lower-left */}
      <Float speed={floatSpeed * 0.9} rotationIntensity={0.75} floatIntensity={floatIntensity * 0.8}>
        <mesh
          position={[isMobile ? -1.85 : -3.65, -0.35, 0.7]}
          rotation={[0.3, 0.8, 0.2]}
          scale={isMobile ? 0.42 : 0.58}
        >
          <icosahedronGeometry args={[0.68, 0]} />
          <meshPhysicalMaterial
            color="#81B1D5"
            metalness={0.5}
            roughness={0.12}
            clearcoat={1}
            envMapIntensity={1.7}
          />
        </mesh>
      </Float>

      {/* Small electric accent orb */}
      {!isMobile && (
        <Float speed={floatSpeed * 1.3} rotationIntensity={0.2} floatIntensity={floatIntensity * 1.1}>
          <mesh position={[0.4, 2.2, -2.4]}>
            <sphereGeometry args={[0.32, 24, 24]} />
            <meshPhysicalMaterial
              color="#2A2CFF"
              emissive="#2A2CFF"
              emissiveIntensity={0.55}
              roughness={0.1}
              clearcoat={1}
            />
          </mesh>
        </Float>
      )}
    </group>
  );
}

function ReflectiveFloor({ isMobile }) {
  return (
    <group position={[0, -1.25, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[48, 48]} />
        <MeshReflectorMaterial
          blur={isMobile ? [180, 60] : [340, 100]}
          resolution={isMobile ? 256 : 512}
          mixBlur={0.92}
          mixStrength={32}
          roughness={0.38}
          depthScale={1.1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#131e6b"
          metalness={0.62}
          mirror={0.55}
        />
      </mesh>
      <ContactShadows
        position={[0, 0.02, 0]}
        opacity={0.55}
        scale={16}
        blur={2.4}
        far={5}
        color="#0F084B"
      />
    </group>
  );
}

function CameraRig({ isMobile, reducedMotion }) {
  useFrame((state) => {
    if (reducedMotion) return;
    const targetX = state.pointer.x * (isMobile ? 0.25 : 0.45);
    const targetY = (isMobile ? 0.75 : 0.55) + state.pointer.y * 0.2;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.04);
    state.camera.lookAt(0, -0.05, 0);
  });
  return null;
}

export default function HeroScene3D({ isMobile, reducedMotion, onReady }) {
  useEffect(() => {
    const timer = requestAnimationFrame(() => onReady?.());
    return () => cancelAnimationFrame(timer);
  }, [onReady]);

  return (
    <Canvas
      dpr={[1, isMobile ? 1.5 : 2]}
      camera={{
        position: [0, isMobile ? 0.75 : 0.55, isMobile ? 8.2 : 6.9],
        fov: isMobile ? 46 : 40,
        near: 0.1,
        far: 60,
      }}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
      style={{ width: '100%', height: '100%' }}
    >
      <color attach="background" args={['#14257a']} />
      <fog attach="fog" args={['#14257a', 9, 25]} />

      <StudioLights />
      <HeroTypography isMobile={isMobile} reducedMotion={reducedMotion} />
      <FloatingPrimitives isMobile={isMobile} reducedMotion={reducedMotion} />
      <ReflectiveFloor isMobile={isMobile} />
      <CameraRig isMobile={isMobile} reducedMotion={reducedMotion} />
    </Canvas>
  );
}
