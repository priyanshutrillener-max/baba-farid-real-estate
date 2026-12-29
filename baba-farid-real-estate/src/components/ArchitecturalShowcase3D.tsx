import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { Box, Building2, Grid3X3, RotateCw, Layers, Pause, Play } from 'lucide-react';
import { isWebGLAvailable } from '../utils/webgl';
import { ErrorBoundary } from './ErrorBoundary';

type ModelType = 'villa' | 'commercial' | 'plots';

function ModernVillaModel({ wireframe }: { wireframe: boolean }) {
  const matProps = { wireframe };

  return (
    <group position={[0, -0.5, 0]}>
      {/* Site base plinth */}
      <mesh position={[0, -0.15, 0]} receiveShadow>
        <boxGeometry args={[9.4, 0.3, 7.6]} />
        <meshStandardMaterial color="#121A26" roughness={0.85} metalness={0.1} {...matProps} />
      </mesh>

      {/* Lawn strips */}
      <mesh position={[-2.9, 0.02, 1.6]} receiveShadow>
        <boxGeometry args={[3.1, 0.06, 3.8]} />
        <meshStandardMaterial color="#173026" roughness={0.95} {...matProps} />
      </mesh>
      <mesh position={[3.2, 0.02, -0.8]} receiveShadow>
        <boxGeometry args={[2.5, 0.06, 5.4]} />
        <meshStandardMaterial color="#173026" roughness={0.95} {...matProps} />
      </mesh>

      {/* Illuminated Turquoise Reflection Pool */}
      <mesh position={[0.45, 0.04, 2.0]} receiveShadow>
        <boxGeometry args={[3.8, 0.08, 2.3]} />
        <meshStandardMaterial
          color="#1D7A8A"
          emissive="#124E5B"
          emissiveIntensity={0.9}
          roughness={0.15}
          metalness={0.6}
          {...matProps}
        />
      </mesh>

      {/* Floating Concrete Stepping Stones */}
      {[-0.8, -0.2, 0.4, 1.0].map((x, idx) => (
        <mesh key={idx} position={[x, 0.1, 2.0]} castShadow receiveShadow>
          <boxGeometry args={[0.38, 0.08, 0.92]} />
          <meshStandardMaterial color="#CFC9BE" roughness={0.7} {...matProps} />
        </mesh>
      ))}

      {/* Ground Floor Volume (White Plaster) */}
      <mesh position={[0.2, 0.85, -1.0]} castShadow receiveShadow>
        <boxGeometry args={[4.8, 1.7, 3.2]} />
        <meshStandardMaterial color="#E6E1D6" roughness={0.72} {...matProps} />
      </mesh>

      {/* Ground Glowing Living Window Bay */}
      <mesh position={[0.85, 0.78, 0.63]}>
        <boxGeometry args={[2.8, 1.28, 0.06]} />
        <meshStandardMaterial
          color="#FFCA7A"
          emissive="#E89D42"
          emissiveIntensity={1.6}
          roughness={0.12}
          {...matProps}
        />
      </mesh>

      {/* Entry Timber Door */}
      <mesh position={[-1.4, 0.78, 0.63]}>
        <boxGeometry args={[0.9, 1.32, 0.08]} />
        <meshStandardMaterial color="#7C4E2B" roughness={0.55} {...matProps} />
      </mesh>

      {/* Architectural Support Columns */}
      <mesh position={[-2.2, 0.85, 0.35]} castShadow>
        <boxGeometry args={[0.36, 1.7, 0.36]} />
        <meshStandardMaterial color="#DED8CC" roughness={0.7} {...matProps} />
      </mesh>
      <mesh position={[-1.1, 0.85, 0.35]} castShadow>
        <boxGeometry args={[0.36, 1.7, 0.36]} />
        <meshStandardMaterial color="#DED8CC" roughness={0.7} {...matProps} />
      </mesh>

      {/* Upper Cantilevered Dark Slate Frame */}
      <mesh position={[-0.75, 2.38, -0.35]} castShadow receiveShadow>
        <boxGeometry args={[5.5, 1.4, 3.7]} />
        <meshStandardMaterial color="#21262F" roughness={0.55} metalness={0.28} {...matProps} />
      </mesh>

      {/* Warm Oak Soffit Underside */}
      <mesh position={[-0.75, 1.66, -0.2]}>
        <boxGeometry args={[5.35, 0.06, 3.5]} />
        <meshStandardMaterial
          color="#9A6338"
          emissive="#4A2A10"
          emissiveIntensity={0.45}
          roughness={0.6}
          {...matProps}
        />
      </mesh>

      {/* Upper Suite Glowing Glazing */}
      <mesh position={[-0.5, 2.36, 1.52]}>
        <boxGeometry args={[4.4, 1.0, 0.06]} />
        <meshStandardMaterial
          color="#FFD696"
          emissive="#E39B43"
          emissiveIntensity={1.4}
          roughness={0.12}
          {...matProps}
        />
      </mesh>

      {/* Right Upper Pavilion */}
      <mesh position={[2.2, 2.25, -1.2]} castShadow receiveShadow>
        <boxGeometry args={[2.6, 1.25, 2.9]} />
        <meshStandardMaterial color="#EAE5DA" roughness={0.7} {...matProps} />
      </mesh>
      <mesh position={[2.2, 2.22, 0.28]}>
        <boxGeometry args={[2.0, 0.96, 0.06]} />
        <meshStandardMaterial
          color="#FFD696"
          emissive="#D98F36"
          emissiveIntensity={1.3}
          roughness={0.12}
          {...matProps}
        />
      </mesh>

      {/* Gold Champagne Architectural Fascia Accent */}
      <mesh position={[-0.75, 3.09, 1.51]}>
        <boxGeometry args={[5.52, 0.06, 0.08]} />
        <meshStandardMaterial color="#D7B56D" metalness={0.85} roughness={0.25} {...matProps} />
      </mesh>

      {/* Minimalist Architectural Trees */}
      {[
        [-3.5, 2.4],
        [-3.4, -1.6],
        [3.6, 1.8],
        [3.6, -2.0],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 0.45, 0]}>
            <cylinderGeometry args={[0.07, 0.1, 0.9, 8]} />
            <meshStandardMaterial color="#4B3B2B" roughness={0.9} {...matProps} />
          </mesh>
          <mesh position={[0, 1.1, 0]} castShadow>
            <dodecahedronGeometry args={[0.58, 1]} />
            <meshStandardMaterial color="#1D3E31" roughness={0.85} {...matProps} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function CommercialPlazaModel({ wireframe }: { wireframe: boolean }) {
  const matProps = { wireframe };

  return (
    <group position={[0, -0.7, 0]}>
      {/* Podium plaza */}
      <mesh position={[0, -0.1, 0]} receiveShadow>
        <boxGeometry args={[8.8, 0.25, 7.2]} />
        <meshStandardMaterial color="#161E2B" roughness={0.8} {...matProps} />
      </mesh>

      {/* Travertine ground plinth */}
      <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
        <boxGeometry args={[5.6, 1.1, 4.0]} />
        <meshStandardMaterial color="#BFA98B" roughness={0.62} {...matProps} />
      </mesh>

      {/* Illuminated ground showroom glass */}
      <mesh position={[0, 0.55, 2.02]}>
        <boxGeometry args={[4.6, 0.84, 0.06]} />
        <meshStandardMaterial
          color="#FFD696"
          emissive="#E29A3E"
          emissiveIntensity={1.5}
          {...matProps}
        />
      </mesh>

      {/* Upper 3 glazed floors */}
      {[1.55, 2.45, 3.35].map((y, idx) => (
        <group key={idx} position={[0, y, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[5.1, 0.78, 3.5]} />
            <meshStandardMaterial
              color="#1A2E47"
              emissive={idx === 1 ? '#D7B56D' : '#1E3E68'}
              emissiveIntensity={idx === 1 ? 0.35 : 0.28}
              roughness={0.2}
              metalness={0.75}
              {...matProps}
            />
          </mesh>
          {/* Slab band */}
          <mesh position={[0, 0.42, 0]}>
            <boxGeometry args={[5.35, 0.1, 3.75]} />
            <meshStandardMaterial
              color="#2A2F38"
              metalness={0.45}
              roughness={0.45}
              {...matProps}
            />
          </mesh>
        </group>
      ))}

      {/* Bronze Vertical Architectural Louvers */}
      {[-2.2, -1.65, -1.1, -0.55, 0, 0.55, 1.1, 1.65, 2.2].map((x, idx) => (
        <mesh key={idx} position={[x, 2.5, 1.84]} castShadow>
          <boxGeometry args={[0.07, 2.78, 0.22]} />
          <meshStandardMaterial color="#D7B56D" metalness={0.85} roughness={0.28} {...matProps} />
        </mesh>
      ))}

      {/* Rooftop crown glow */}
      <mesh position={[0, 3.92, 0]}>
        <boxGeometry args={[5.4, 0.08, 3.8]} />
        <meshStandardMaterial
          color="#D7B56D"
          emissive="#D7B56D"
          emissiveIntensity={0.65}
          metalness={0.9}
          roughness={0.2}
          {...matProps}
        />
      </mesh>
    </group>
  );
}

const DEMO_PLOTS = [
  { id: 'P-01', x: -2.4, z: -1.6, size: '250 Gajj', price: '₹62 Lakh*', status: 'Available' },
  { id: 'P-02', x: -0.8, z: -1.6, size: '220 Gajj', price: '₹54 Lakh*', status: 'Available' },
  { id: 'P-03', x: 0.8, z: -1.6, size: '300 Gajj', price: '₹74 Lakh*', status: 'Featured' },
  { id: 'P-04', x: 2.4, z: -1.6, size: '250 Gajj', price: '₹60 Lakh*', status: 'Sample Hold' },
  { id: 'P-05', x: -2.4, z: 1.5, size: '180 Gajj', price: '₹44 Lakh*', status: 'Available' },
  { id: 'P-06', x: -0.8, z: 1.5, size: '200 Gajj', price: '₹49 Lakh*', status: 'Available' },
  { id: 'P-07', x: 0.8, z: 1.5, size: '350 Gajj', price: '₹86 Lakh*', status: 'Corner Demo' },
  { id: 'P-08', x: 2.4, z: 1.5, size: '250 Gajj', price: '₹62 Lakh*', status: 'Available' },
];

function ResidentialPlotsModel({
  wireframe,
  selectedPlotId,
  onSelectPlot,
}: {
  wireframe: boolean;
  selectedPlotId: string;
  onSelectPlot: (id: string) => void;
}) {
  return (
    <group position={[0, -0.35, 0]}>
      {/* Masterplan ground slab */}
      <mesh position={[0, -0.15, 0]} receiveShadow>
        <boxGeometry args={[8.8, 0.25, 6.2]} />
        <meshStandardMaterial color="#0E1622" roughness={0.9} wireframe={wireframe} />
      </mesh>

      {/* Central Boulevard */}
      <mesh position={[0, 0.01, -0.05]} receiveShadow>
        <boxGeometry args={[8.6, 0.04, 1.3]} />
        <meshStandardMaterial color="#1B2330" roughness={0.75} wireframe={wireframe} />
      </mesh>
      {/* Golden boulevard dashed line */}
      {[-3.2, -1.8, -0.4, 1.0, 2.4].map((x, idx) => (
        <mesh key={idx} position={[x, 0.04, -0.05]}>
          <boxGeometry args={[0.7, 0.02, 0.06]} />
          <meshStandardMaterial
            color="#D7B56D"
            emissive="#D7B56D"
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}

      {/* Streetlamps */}
      {[-3.2, -1.0, 1.2, 3.2].map((x, idx) => (
        <group key={idx} position={[x, 0, -0.78]}>
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.025, 0.035, 1.0, 6]} />
            <meshStandardMaterial color="#4B5563" />
          </mesh>
          <mesh position={[0, 1.02, 0]}>
            <sphereGeometry args={[0.08, 12, 12]} />
            <meshStandardMaterial color="#FFE1A0" emissive="#D7B56D" emissiveIntensity={2.5} />
          </mesh>
        </group>
      ))}

      {/* Selectable Plot Lots */}
      {DEMO_PLOTS.map((plot) => {
        const active = plot.id === selectedPlotId;
        const color = active
          ? '#D7B56D'
          : wireframe
          ? '#6997D6'
          : plot.status === 'Sample Hold'
          ? '#334155'
          : '#1E467A';
        const height = active ? 0.42 : 0.16;
        return (
          <group
            key={plot.id}
            position={[plot.x, height / 2, plot.z]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectPlot(plot.id);
            }}
          >
            <mesh castShadow receiveShadow>
              <boxGeometry args={[1.38, height, 1.65]} />
              <meshStandardMaterial
                color={color}
                emissive={active ? '#D7B56D' : wireframe ? '#3B72C4' : '#0F2B4E'}
                emissiveIntensity={active ? 0.55 : wireframe ? 0.65 : 0.2}
                roughness={0.35}
                metalness={0.45}
                wireframe={wireframe}
              />
            </mesh>
            {active && (
              <Html position={[0, 0.72, 0]} center distanceFactor={8}>
                <div className="pointer-events-none whitespace-nowrap rounded-full border border-[#D7B56D] bg-[#071426]/92 px-3 py-1 text-[10px] font-medium text-[#F4ECCB] shadow-lg backdrop-blur-md">
                  {plot.id} · {plot.size} · {plot.price}
                </div>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}

function SceneRig({
  model,
  wireframe,
  autoRotate,
  selectedPlotId,
  onSelectPlot,
}: {
  model: ModelType;
  wireframe: boolean;
  autoRotate: boolean;
  selectedPlotId: string;
  onSelectPlot: (id: string) => void;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (autoRotate && ref.current) {
      ref.current.rotation.y += delta * 0.18;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} color="#A6C1EA" />
      <directionalLight position={[8, 12, 8]} intensity={1.15} color="#FFF0D4" castShadow />
      <pointLight position={[-6, 4, -4]} intensity={0.85} color="#3B72C4" />
      <pointLight position={[2, 3, 5]} intensity={0.65} color="#D7B56D" />

      <Float speed={1.1} rotationIntensity={0.04} floatIntensity={0.08}>
        <group ref={ref}>
          {model === 'villa' && <ModernVillaModel wireframe={wireframe} />}
          {model === 'commercial' && <CommercialPlazaModel wireframe={wireframe} />}
          {model === 'plots' && (
            <ResidentialPlotsModel
              wireframe={wireframe}
              selectedPlotId={selectedPlotId}
              onSelectPlot={onSelectPlot}
            />
          )}
        </group>
      </Float>

      <ContactShadows position={[0, -0.82, 0]} opacity={0.45} scale={16} blur={2.2} far={6} />
      <OrbitControls
        enablePan={false}
        minDistance={5.5}
        maxDistance={13.5}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.25}
      />
    </>
  );
}

export function ArchitecturalShowcase3D({ onEnquire }: { onEnquire: (subject: string) => void }) {
  const [model, setModel] = useState<ModelType>('villa');
  const [wireframe, setWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [selectedPlotId, setSelectedPlotId] = useState('P-03');
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    setWebglReady(isWebGLAvailable());
  }, []);

  const activePlot = useMemo(
    () => DEMO_PLOTS.find((p) => p.id === selectedPlotId) || DEMO_PLOTS[2],
    [selectedPlotId]
  );

  const tabs: { id: ModelType; label: string; sub: string; icon: typeof Box }[] = [
    { id: 'villa', label: 'Cantilever Villa', sub: 'Independent House 3D', icon: Box },
    { id: 'commercial', label: 'Commercial Plaza', sub: 'Retail & Office 3D', icon: Building2 },
    { id: 'plots', label: 'Plot Masterplan', sub: 'Interactive Lots 3D', icon: Grid3X3 },
  ];

  const meta = {
    villa: {
      title: 'Cantilever Villa Massing',
      desc: 'Explore a live WebGL twilight residence with cantilevered slate frames, warm timber soffits, glowing living bays, and floating pool pavers.',
      metrics: [
        ['Sample Footprint', '350 Gajj'],
        ['Concept Floors', 'G + 1 + Terrace'],
        ['Lighting Mode', 'Blue-Hour Warm'],
      ],
    },
    commercial: {
      title: 'Bronze Meridian Tower',
      desc: 'Inspect a 4-level boutique commercial plaza wrapped in low-iron glass and anodized champagne-bronze vertical louvers.',
      metrics: [
        ['Sample Plate', '420 Gajj'],
        ['Concept Levels', 'G + 3 Plaza'],
        ['Primary Use', 'Showroom / Office'],
      ],
    },
    plots: {
      title: 'Interactive Plot Masterplan',
      desc: 'Click any glowing lot inside the 3D WebGL masterplan to preview sample plot dimensions in Gajj and illustrative pricing.',
      metrics: [
        ['Selected Lot', activePlot.id],
        ['Sample Area', activePlot.size],
        ['Demo Rate', activePlot.price],
      ],
    },
  }[model];

  return (
    <section
      id="architectural-3d"
      className="relative overflow-hidden border-y border-[#D7B56D]/15 bg-[#071426] py-20 sm:py-28"
    >
      {/* Subtle architectural lighting bloom */}
      <div className="pointer-events-none absolute -top-40 right-0 h-[480px] w-[480px] rounded-full bg-[#153B72]/35 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-32 left-0 h-[380px] w-[380px] rounded-full bg-[#D7B56D]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-[#D7B56D]">
              Experience A · Real-Time WebGL
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06] text-[#F5F3EE]">
              3D Architectural <span className="italic text-[#D7B56D]">Showcase</span>
            </h2>
          </div>

          {/* Model Switcher */}
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = model === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setModel(tab.id)}
                  className={`flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-left transition-all duration-300 ${
                    active
                      ? 'border-[#D7B56D] bg-[#D7B56D]/16 text-[#F5F3EE]'
                      : 'border-[#F5F3EE]/14 bg-[#080B10]/50 text-[#F5F3EE]/68 hover:border-[#D7B56D]/45 hover:text-[#F5F3EE]'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${active ? 'text-[#D7B56D]' : ''}`} />
                  <span className="text-xs font-medium tracking-[0.06em]">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive 3D Viewport */}
          <div className="relative lg:col-span-8 h-[390px] sm:h-[490px] overflow-hidden rounded-3xl border border-[#D7B56D]/22 bg-[radial-gradient(circle_at_50%_30%,#102544_0%,#071426_60%,#080B10_100%)] shadow-luxury-card">
            {webglReady ? (
              <ErrorBoundary
                fallback={
                  <div className="relative h-full w-full">
                    <img
                      src="./images/architectural-cutaway.jpg"
                      alt="Architectural 3D fallback"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#080B10] via-transparent to-transparent p-6">
                      <p className="text-xs text-[#F5F3EE]/85">
                        3D viewer fallback active — displaying rendered architectural cutaway.
                      </p>
                    </div>
                  </div>
                }
              >
                <Canvas
                  shadows
                  dpr={[1, 2]}
                  camera={{ position: [6.8, 4.6, 8.2], fov: 40 }}
                  gl={{ antialias: true, powerPreference: 'high-performance' }}
                  onCreated={({ gl }) => {
                    gl.domElement.addEventListener('webglcontextlost', (e) => {
                      e.preventDefault();
                      setWebglReady(false);
                    });
                  }}
                >
                  <SceneRig
                    model={model}
                    wireframe={wireframe}
                    autoRotate={autoRotate}
                    selectedPlotId={selectedPlotId}
                    onSelectPlot={setSelectedPlotId}
                  />
                </Canvas>
              </ErrorBoundary>
            ) : (
              <div className="relative h-full w-full">
                <img
                  src="./images/architectural-cutaway.jpg"
                  alt="Architectural 3D fallback"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#080B10] via-transparent to-transparent p-6">
                  <p className="text-xs text-[#F5F3EE]/80">
                    WebGL fallback active — showing rendered architectural cutaway preview.
                  </p>
                </div>
              </div>
            )}

            {/* Viewport Top Bar */}
            <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D7B56D]/35 bg-[#080B10]/70 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#D7B56D] backdrop-blur-md">
                <RotateCw className="h-3 w-3" /> Drag to Orbit · Scroll to Zoom
              </span>
              <span className="rounded-full border border-[#F5F3EE]/15 bg-[#080B10]/65 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-[#F5F3EE]/70 backdrop-blur-md">
                Demo 3D Model
              </span>
            </div>

            {/* Bottom Floating Controls */}
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAutoRotate((v) => !v)}
                  className="flex items-center gap-2 rounded-full border border-[#F5F3EE]/18 bg-[#080B10]/78 px-3.5 py-2 text-[11px] font-medium text-[#F5F3EE] backdrop-blur-md transition-colors hover:border-[#D7B56D]"
                >
                  {autoRotate ? (
                    <>
                      <Pause className="h-3.5 w-3.5 text-[#D7B56D]" /> Pause Orbit
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-[#D7B56D]" /> Auto Orbit
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setWireframe((v) => !v)}
                  className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-[11px] font-medium backdrop-blur-md transition-colors ${
                    wireframe
                      ? 'border-[#D7B56D] bg-[#D7B56D]/20 text-[#F4ECCB]'
                      : 'border-[#F5F3EE]/18 bg-[#080B10]/78 text-[#F5F3EE] hover:border-[#D7B56D]'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5 text-[#D7B56D]" />
                  {wireframe ? 'Solid View' : 'Blueprint Wireframe'}
                </button>
              </div>
              {model === 'plots' && (
                <p className="rounded-full border border-[#D7B56D]/30 bg-[#080B10]/78 px-3.5 py-1.5 text-[11px] text-[#F4ECCB] backdrop-blur-md">
                  Click lots directly inside the 3D scene
                </p>
              )}
            </div>
          </div>

          {/* Right Specification Drawer */}
          <div className="lg:col-span-4 flex flex-col justify-between rounded-3xl border border-[#D7B56D]/20 bg-[#080B10]/72 p-6 sm:p-8 backdrop-blur-xl">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D7B56D]/35 bg-[#D7B56D]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#D7B56D]">
                Interactive Model · Demo
              </div>
              <h3 className="font-serif text-3xl text-[#F5F3EE]">{meta.title}</h3>
              <p className="text-sm leading-relaxed text-[#F5F3EE]/68">{meta.desc}</p>

              <div className="divide-y divide-[#F5F3EE]/10 pt-2">
                {meta.metrics.map(([label, val]) => (
                  <div key={label} className="flex items-center justify-between py-3.5 text-sm">
                    <span className="text-[#F5F3EE]/55">{label}</span>
                    <span className="font-medium text-[#F4ECCB]">{val}</span>
                  </div>
                ))}
              </div>

              {model === 'plots' && (
                <div className="pt-2">
                  <p className="mb-2 text-[10px] uppercase tracking-[0.22em] text-[#F5F3EE]/45">
                    Quick Plot Selector
                  </p>
                  <div className="grid grid-cols-4 gap-1.5">
                    {DEMO_PLOTS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedPlotId(p.id)}
                        className={`rounded-lg border py-1.5 font-mono text-[11px] transition-all ${
                          p.id === selectedPlotId
                            ? 'border-[#D7B56D] bg-[#D7B56D] text-[#080B10] font-semibold'
                            : 'border-[#F5F3EE]/12 bg-[#0D131C] text-[#F5F3EE]/70 hover:border-[#D7B56D]/50'
                        }`}
                      >
                        {p.id}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={() =>
                  onEnquire(
                    model === 'plots'
                      ? `3D Plot Enquiry — ${activePlot.id} (${activePlot.size})`
                      : `3D Concept Enquiry — ${meta.title}`
                  )
                }
                className="btn-gold w-full rounded-full py-3.5 text-xs font-semibold uppercase tracking-[0.2em]"
              >
                Enquire About This Concept
              </button>
              <p className="text-center text-[10px] text-[#F5F3EE]/42">
                Illustrative procedural 3D showcase · Actual listings vary
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
