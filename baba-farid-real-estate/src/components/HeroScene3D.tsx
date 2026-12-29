import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { isWebGLAvailable, prefersReducedMotion } from '../utils/webgl';
import { ErrorBoundary } from './ErrorBoundary';

function ArchitecturalAtmosphere({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = 240;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const gold = new THREE.Color('#D7B56D');
    const ivory = new THREE.Color('#F5F3EE');
    const royal = new THREE.Color('#5A8FE0');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.3) * 9;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1;
      const pick = Math.random();
      const c = pick < 0.62 ? gold : pick < 0.85 ? ivory : royal;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.018;
      particlesRef.current.position.y = Math.sin(t * 0.35) * 0.16;
    }
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouse.current.x * 0.18,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -mouse.current.y * 0.08,
        0.04
      );
    }
  });

  return (
    <group ref={groupRef}>
      {/* Floating champagne architectural light motes */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={colors.length / 3}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.055}
          vertexColors
          transparent
          opacity={0.62}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Subtle architectural perspective datum grid */}
      <gridHelper
        args={[24, 24, '#D7B56D', '#153B72']}
        position={[0, -3.2, -2]}
        material-transparent
        material-opacity={0.14}
      />

      {/* Delicate floating architectural wireframe frame accents */}
      <mesh position={[4.8, 0.8, -3.5]} rotation={[0.12, -0.35, 0]}>
        <boxGeometry args={[2.8, 1.4, 1.6]} />
        <meshBasicMaterial color="#D7B56D" wireframe transparent opacity={0.1} />
      </mesh>
      <mesh position={[-5.4, -0.9, -4.5]} rotation={[0.05, 0.42, 0]}>
        <boxGeometry args={[2.2, 2.2, 1.2]} />
        <meshBasicMaterial color="#6997D6" wireframe transparent opacity={0.08} />
      </mesh>
    </group>
  );
}

interface HeroScene3DProps {
  scrollProgress?: number;
}

export function HeroScene3D({ scrollProgress = 0 }: HeroScene3DProps) {
  const [canRender3D, setCanRender3D] = useState(false);
  const mouse = useRef({ x: 0, y: 0 });
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mobile = window.innerWidth < 768;
    setCanRender3D(!mobile && isWebGLAvailable() && !prefersReducedMotion());
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      mouse.current = { x, y };
      setParallax({ x, y });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const scale = 1.06 + scrollProgress * 0.14;
  const translateY = scrollProgress * 85;

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#071426]">
      {/* Photorealistic dusk architectural hero image with smooth parallax */}
      <div
        className="absolute inset-0 transition-transform duration-300 ease-out will-change-transform"
        style={{
          transform: `translate3d(${-parallax.x * 16}px, ${-parallax.y * 10 + translateY}px, 0) scale(${scale})`,
        }}
      >
        <img
          src="./images/hero-villa-dusk.jpg"
          alt="Baba Farid Real Estate luxury cantilevered villa at twilight"
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Subtle cinematic twilight gradient scrims for crisp editorial typography */}
      <div className="pointer-events-none absolute inset-0 bg-[#06090F]/38 sm:bg-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06090F]/92 via-[#071426]/62 to-[#071426]/28" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B10] via-[#071426]/22 to-[#071426]/72" />

      {/* Real-time Three.js WebGL atmospheric layer (gracefully skipped on low-end/mobile or context failure) */}
      {canRender3D && (
        <div className="pointer-events-none absolute inset-0">
          <ErrorBoundary fallback={null}>
            <Canvas
              dpr={[1, 1.5]}
              camera={{ position: [0, 0, 7], fov: 45 }}
              gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
              onCreated={({ gl }) => {
                gl.domElement.addEventListener('webglcontextlost', (e) => {
                  e.preventDefault();
                  setCanRender3D(false);
                });
              }}
            >
              <ArchitecturalAtmosphere mouse={mouse} />
            </Canvas>
          </ErrorBoundary>
        </div>
      )}

      {/* Subtle warm architectural glow accent */}
      <div className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-[#D7B56D]/12 blur-[120px]" />
    </div>
  );
}
