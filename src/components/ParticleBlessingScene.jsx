import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Float, Stars } from '@react-three/drei';
import { AdditiveBlending, Color, MathUtils } from 'three';

function BlessingParticles({ text, isEasterEgg, count }) {
  const pointsRef = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      arr[i * 3] = MathUtils.randFloatSpread(10);
      arr[i * 3 + 1] = MathUtils.randFloatSpread(6);
      arr[i * 3 + 2] = MathUtils.randFloatSpread(8);
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * (isEasterEgg ? 0.2 : 0.12);
    pointsRef.current.rotation.x = Math.sin(t * 0.2) * 0.05;
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial
          color={new Color(isEasterEgg ? '#9dc8ff' : '#6ea8ff')}
          size={isEasterEgg ? 0.045 : 0.035}
          transparent
          opacity={isEasterEgg ? 0.9 : 0.6}
          blending={AdditiveBlending}
          depthWrite={false}
        />
      </points>
      <Float speed={isEasterEgg ? 2 : 1.2} rotationIntensity={0.2} floatIntensity={0.8}>
        <Text
          fontSize={0.42}
          color={isEasterEgg ? '#b7d7ff' : '#dce9ff'}
          anchorX="center"
          anchorY="middle"
          maxWidth={7}
          textAlign="center"
          position={[0, 0, 0]}
        >
          {text}
        </Text>
      </Float>
    </group>
  );
}

export default function ParticleBlessingScene({ blessing, isEasterEgg, profile }) {
  return (
    <Canvas camera={{ position: [0, 0, 4.2], fov: 55 }} dpr={profile.dpr}>
      <color attach="background" args={['#04060d']} />
      <ambientLight intensity={0.45} />
      <pointLight position={[0, 2, 3]} intensity={isEasterEgg ? 2.1 : 1.4} color={isEasterEgg ? '#9fc8ff' : '#7cb1ff'} />
      <Stars radius={90} depth={45} count={profile.isMobile ? 1600 : 2600} factor={3.4} saturation={0} fade speed={0.35} />
      <BlessingParticles text={blessing} isEasterEgg={isEasterEgg} count={profile.particleCount} />
      <OrbitControls enablePan={false} enableZoom rotateSpeed={0.6} zoomSpeed={0.5} minDistance={3} maxDistance={8} />
    </Canvas>
  );
}
