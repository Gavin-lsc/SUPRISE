import { useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { EffectComposer } from '@r3pp/EffectComposer';
import { Bloom } from '@r3pp/Bloom';
import * as THREE from 'three';

// ============ 工具函数 ============

function makeCircleTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.4, 'rgba(255,255,255,0.8)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function splitText(text, maxCharsPerLine) {
  const punctuation = /[，。！？、]/u;
  const chars = Array.from(text);
  const lines = [];
  let current = '';
  chars.forEach((char) => {
    current += char;
    if ((punctuation.test(char) && current.length >= 4) || current.length >= maxCharsPerLine) {
      lines.push(current);
      current = '';
    }
  });
  if (current) lines.push(current);
  return lines;
}

function sampleLinesToPoints(lines, viewportWidth, viewportHeight, isMobile) {
  if (viewportWidth < 1) return [];

  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const fontSizeMax = isMobile ? 90 : 110;
  const fontSizeMin = isMobile ? 75 : 90;
  const safeTargetWidth = viewportWidth * (isMobile ? 0.70 : 0.50);
  const hardMaxWidth = viewportWidth * (isMobile ? 0.88 : 0.65);

  let fontSize = fontSizeMax;
  const meas = document.createElement('canvas').getContext('2d');
  meas.font = `bold ${fontSize}px "PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif`;
  const maxLineWidth = Math.max(...lines.map((l) => meas.measureText(l).width));

  if (maxLineWidth > safeTargetWidth) {
    const desiredFontSize = Math.floor(fontSize * (safeTargetWidth / maxLineWidth));
    if (desiredFontSize >= fontSizeMin) {
      fontSize = desiredFontSize;
    } else {
      fontSize = fontSizeMin;
      meas.font = `bold ${fontSize}px "PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif`;
      const widthAtMin = Math.max(...lines.map((l) => meas.measureText(l).width));
      if (widthAtMin > hardMaxWidth) {
        fontSize = Math.floor(fontSize * (hardMaxWidth / widthAtMin));
      }
    }
  }
  const lineHeight = fontSize * 1.55;

  meas.font = `bold ${fontSize}px "PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif`;
  const finalMaxLineWidth = Math.max(...lines.map((l) => meas.measureText(l).width));

  const canvas = document.createElement('canvas');
  const W = Math.ceil(finalMaxLineWidth + fontSize);
  const H = Math.ceil(lineHeight * lines.length + fontSize);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.fillStyle = 'white';
  ctx.font = `bold ${fontSize}px "PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  lines.forEach((line, i) => {
    const y = (i - (lines.length - 1) / 2) * lineHeight + H / 2;
    ctx.fillText(line, W / 2, y);
  });

  const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const step = isMobile ? 4 : 3;
  const pts = [];
  const worldScale = isMobile ? 100 : 90;
  for (let y = 0; y < canvas.height; y += step) {
    for (let x = 0; x < canvas.width; x += step) {
      const idx = (y * canvas.width + x) * 4 + 3;
      if (img.data[idx] > 128) {
        const wx = (x / dpr - W / 2) / worldScale;
        const wy = -(y / dpr - H / 2) / worldScale;
        const wz = (Math.random() - 0.5) * 0.15;
        pts.push([wx, wy, wz]);
      }
    }
  }
  return pts;
}

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

// ============ 3D 组件 ============

function ParticleText({ theme, animKey, circleTex, isMobile }) {
  const meshRef = useRef();
  const { size } = useThree();
  const startTimeRef = useRef(null);

  const { targets, count } = useMemo(() => {
    const pts = sampleLinesToPoints(theme.lines, size.width, size.height, isMobile);
    return { targets: pts, count: pts.length };
  }, [theme.lines, size.width, size.height, isMobile, animKey]);

  const { startPositions, delays, colors } = useMemo(() => {
    const sp = new Float32Array(count * 3);
    const dl = new Float32Array(count);
    const cl = new Float32Array(count * 3);
    const coreColor = new THREE.Color(theme.core);
    const accentColor = new THREE.Color(theme.accent);
    for (let i = 0; i < count; i++) {
      const r = 5 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      sp[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      sp[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      sp[i * 3 + 2] = r * Math.cos(phi) - 2;
      dl[i] = Math.random() * 0.4;
      const c = Math.random() < 0.1 ? accentColor : coreColor;
      cl[i * 3] = c.r;
      cl[i * 3 + 1] = c.g;
      cl[i * 3 + 2] = c.b;
    }
    return { startPositions: sp, delays: dl, colors: cl };
  }, [count, theme.core, theme.accent, animKey]);

  const positionsRef = useRef(new Float32Array(count * 3));

  useEffect(() => {
    startTimeRef.current = null;
    positionsRef.current = new Float32Array(startPositions);
    if (meshRef.current) {
      meshRef.current.geometry.setAttribute(
        'position',
        new THREE.BufferAttribute(positionsRef.current, 3)
      );
      meshRef.current.geometry.setAttribute(
        'color',
        new THREE.BufferAttribute(colors, 3)
      );
    }
  }, [startPositions, colors, count]);

  useFrame((state) => {
    if (!meshRef.current || count === 0) return;
    if (startTimeRef.current === null) {
      startTimeRef.current = state.clock.getElapsedTime();
    }
    const t = state.clock.getElapsedTime() - startTimeRef.current;
    const duration = 2.5;
    const positions = positionsRef.current;
    let allDone = true;
    for (let i = 0; i < count; i++) {
      const localT = Math.max(0, Math.min(1, (t - delays[i]) / duration));
      if (localT < 1) allDone = false;
      const eased = easeOutCubic(localT);
      const tx = targets[i][0];
      const ty = targets[i][1];
      const tz = targets[i][2];
      const sx = startPositions[i * 3];
      const sy = startPositions[i * 3 + 1];
      const sz = startPositions[i * 3 + 2];
      let x = sx + (tx - sx) * eased;
      let y = sy + (ty - sy) * eased;
      let z = sz + (tz - sz) * eased;
      if (allDone || localT >= 1) {
        const phase = i * 0.013;
        x += Math.sin(t * 0.6 + phase) * 0.015;
        y += Math.cos(t * 0.5 + phase) * 0.015;
      }
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true;

    meshRef.current.position.y = Math.sin(t * 0.4) * 0.10;
    meshRef.current.rotation.z = Math.sin(t * 0.2) * 0.010;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry />
      <pointsMaterial
        size={0.06}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.95}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        map={circleTex}
        alphaTest={0.01}
      />
    </points>
  );
}

function EnergyRings({ theme }) {
  const ring1 = useRef();
  const ring2 = useRef();
  const ring3 = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ring1.current) ring1.current.rotation.z = t * 0.08;
    if (ring2.current) ring2.current.rotation.z = -t * 0.05;
    if (ring3.current) ring3.current.rotation.z = t * 0.03;
  });
  const accentColor = new THREE.Color(theme.accent);
  const coreColor = new THREE.Color(theme.core);
  return (
    <group>
      <mesh ref={ring1} rotation={[1.2, 0, 0]}>
        <torusGeometry args={[3.2, 0.012, 8, 200]} />
        <meshBasicMaterial color={accentColor} transparent opacity={0.45} />
      </mesh>
      <mesh ref={ring2} rotation={[1.3, 0.15, 0]}>
        <torusGeometry args={[4.0, 0.008, 8, 200]} />
        <meshBasicMaterial color={coreColor} transparent opacity={0.25} />
      </mesh>
      <mesh ref={ring3} rotation={[1.15, -0.1, 0]}>
        <torusGeometry args={[4.8, 0.006, 8, 200]} />
        <meshBasicMaterial color={accentColor} transparent opacity={0.18} />
      </mesh>
    </group>
  );
}

function Starfield({ theme, circleTex }) {
  const layers = useMemo(() => {
    const make = (count, radius, speed) => {
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const r = radius + (Math.random() - 0.5) * 3;
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = r * Math.cos(phi);
      }
      return { positions, speed, count };
    };
    return [
      make(80, 12, 0.05),
      make(120, 18, 0.03),
      make(150, 26, 0.015),
    ];
  }, []);

  const refs = [useRef(), useRef(), useRef()];
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    layers.forEach((layer, idx) => {
      const ref = refs[idx];
      if (!ref.current) return;
      ref.current.position.x = Math.sin(t * layer.speed) * 0.5;
      ref.current.position.y = Math.cos(t * layer.speed * 0.8) * 0.4;
      const baseOp = 0.35 + 0.15 * idx;
      ref.current.material.opacity =
        baseOp * (0.7 + 0.3 * Math.sin(t * 0.8 + idx));
    });
  });

  const starColor = new THREE.Color(theme.star);
  return (
    <>
      {layers.map((layer, idx) => (
        <points key={idx} ref={refs[idx]}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={layer.count}
              array={layer.positions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.06 + idx * 0.02}
            color={starColor}
            transparent
            opacity={0.5}
            sizeAttenuation
            depthWrite={false}
            map={circleTex}
            alphaTest={0.01}
            blending={THREE.AdditiveBlending}
          />
        </points>
      ))}
    </>
  );
}

function ForegroundBokeh({ theme, circleTex }) {
  const ref = useRef();
  const data = useMemo(() => {
    const count = 14;
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = 3 + Math.random() * 2;
      phases[i] = Math.random() * Math.PI * 2;
    }
    return { positions, phases, count };
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    const positions = ref.current.geometry.attributes.position.array;
    for (let i = 0; i < data.count; i++) {
      positions[i * 3] = data.positions[i * 3] + Math.sin(t * 0.2 + data.phases[i]) * 0.6;
      positions[i * 3 + 1] = data.positions[i * 3 + 1] + Math.cos(t * 0.15 + data.phases[i]) * 0.4;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={data.count}
          array={new Float32Array(data.positions)}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.55}
        color={theme.accent}
        transparent
        opacity={0.20}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        map={circleTex}
        alphaTest={0.01}
      />
    </points>
  );
}

function CameraRig({ children }) {
  const groupRef = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.x = Math.sin(t * 0.1) * 0.05;
      groupRef.current.position.y = Math.cos(t * 0.12) * 0.03;
      groupRef.current.position.z = Math.sin(t * 0.15) * 0.02;
    }
  });
  return <group ref={groupRef}>{children}</group>;
}

// ============ 场景组装 ============

function SceneContent({ blessingTheme, circleTex, isMobile, animKey }) {
  return (
    <>
      <CameraRig>
        <Starfield theme={blessingTheme} circleTex={circleTex} />
        <EnergyRings theme={blessingTheme} />
        <ParticleText
          key={`pt-${animKey}`}
          theme={blessingTheme}
          animKey={animKey}
          circleTex={circleTex}
          isMobile={isMobile}
        />
        <ForegroundBokeh theme={blessingTheme} circleTex={circleTex} />
      </CameraRig>
      <EffectComposer multisampling={0}>
        <Bloom
          intensity={0.45 * blessingTheme.bloomScale}
          luminanceThreshold={0.4}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
      </EffectComposer>
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        rotateSpeed={0.45}
      />
    </>
  );
}

export default function ParticleBlessingScene({ blessing, blessingTheme, profile }) {
  const circleTex = useMemo(() => makeCircleTexture(), []);

  // 优先使用 blessingTheme.lines；无则按 blessing 字符串自动分行
  const theme = useMemo(() => {
    if (blessingTheme.lines && blessingTheme.lines.length > 0) {
      return blessingTheme;
    }
    const lines = splitText(blessing, profile.isMobile ? 7 : 13);
    return { ...blessingTheme, lines };
  }, [blessingTheme, blessing, profile.isMobile]);

  // animKey 用于每次进入祝福页时重新触发汇聚动画
  const animKey = useMemo(() => Date.now(), [blessingTheme, blessing]);

  const dprMax = Array.isArray(profile.dpr)
    ? Math.min(profile.dpr[1] || 1.5, 1.5)
    : 1.5;

  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 50 }}
      dpr={[1, dprMax]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <color attach="background" args={[blessingTheme.bgEdge]} />
      <SceneContent
        blessingTheme={theme}
        circleTex={circleTex}
        isMobile={profile.isMobile}
        animKey={animKey}
      />
    </Canvas>
  );
}
