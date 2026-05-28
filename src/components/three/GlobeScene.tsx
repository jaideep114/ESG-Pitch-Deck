import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

const keywords = [
  'BRSR',
  'Carbon Accounting',
  'Scope 1 / 2 / 3',
  'Supplier ESG',
  'Assurance Readiness',
  'Water',
  'Waste',
  'Safety',
  'Human Capital',
];

const keywordPositions = [
  ['8%', '18%'],
  ['58%', '10%'],
  ['68%', '30%'],
  ['12%', '48%'],
  ['54%', '52%'],
  ['20%', '72%'],
  ['72%', '72%'],
  ['38%', '82%'],
  ['4%', '82%'],
];

function useLowPowerFallback() {
  const [fallback, setFallback] = useState(true);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 767px), (prefers-reduced-motion: reduce)');
    const update = () => {
      setFallback(query.matches || (navigator.hardwareConcurrency || 8) <= 4);
    };

    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return fallback;
}

function useScrollBoost() {
  const [boost, setBoost] = useState(0);

  useEffect(() => {
    let lastY = window.scrollY;
    let timeout: number | undefined;

    const onScroll = () => {
      const delta = Math.abs(window.scrollY - lastY);
      lastY = window.scrollY;
      setBoost(Math.min(1.4, delta / 110));
      window.clearTimeout(timeout);
      timeout = window.setTimeout(() => setBoost(0), 160);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(timeout);
    };
  }, []);

  return boost;
}

function latLngToVector(lat: number, lng: number, radius: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);

  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

function SupplyArc({ geometry, color }: { geometry: THREE.BufferGeometry; color: string }) {
  const line = useMemo(
    () =>
      new THREE.Line(
        geometry,
        new THREE.LineBasicMaterial({
          color,
          transparent: true,
          opacity: 0.72,
        }),
      ),
    [color, geometry],
  );

  return <primitive object={line} />;
}

function Globe({ scrollBoost }: { scrollBoost: number }) {
  const globe = useRef<THREE.Group>(null);
  const arcs = useMemo(() => {
    const routes = [
      [28, 77, 51, -1],
      [19, 73, 1, 104],
      [13, 80, 35, 139],
      [22, 88, -26, 28],
      [12, 77, 48, 2],
      [24, 67, 40, -74],
    ];

    return routes.map(([latA, lngA, latB, lngB]) => {
      const start = latLngToVector(latA, lngA, 1.62);
      const end = latLngToVector(latB, lngB, 1.62);
      const mid = start.clone().add(end).normalize().multiplyScalar(2.25);
      const curve = new THREE.CatmullRomCurve3([start, mid, end]);
      return new THREE.BufferGeometry().setFromPoints(curve.getPoints(64));
    });
  }, []);

  const particles = useMemo(() => {
    const count = 520;
    const positions = new Float32Array(count * 3);

    for (let index = 0; index < count; index += 1) {
      const radius = 3.2 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[index * 3 + 1] = radius * Math.cos(phi);
      positions[index * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geometry;
  }, []);

  useFrame((_, delta) => {
    if (globe.current) {
      globe.current.rotation.y += delta * (0.16 + scrollBoost * 0.55);
      globe.current.rotation.x = THREE.MathUtils.lerp(globe.current.rotation.x, -0.16, 0.025);
    }
  });

  return (
    <>
      <ambientLight intensity={0.9} />
      <pointLight position={[2.8, 2.6, 3.6]} intensity={2.4} color="#43dfff" />
      <pointLight position={[-3.4, -1.4, 1.8]} intensity={1.4} color="#46e884" />
      <points geometry={particles}>
        <pointsMaterial color="#43dfff" size={0.018} transparent opacity={0.34} />
      </points>
      <group ref={globe}>
        <mesh>
          <sphereGeometry args={[1.55, 72, 72]} />
          <meshStandardMaterial color="#0a2842" emissive="#071b31" roughness={0.68} metalness={0.18} />
        </mesh>
        <mesh>
          <sphereGeometry args={[1.565, 48, 48]} />
          <meshBasicMaterial color="#43dfff" wireframe transparent opacity={0.16} />
        </mesh>
        <mesh rotation={[0.38, 0.22, 0]}>
          <sphereGeometry args={[1.575, 32, 32]} />
          <meshBasicMaterial color="#46e884" wireframe transparent opacity={0.08} />
        </mesh>
        {arcs.map((geometry, index) => (
          <SupplyArc key={`arc-${index}`} geometry={geometry} color={index % 2 === 0 ? '#43dfff' : '#46e884'} />
        ))}
      </group>
    </>
  );
}

function StaticOrb() {
  return (
    <div className="relative h-full min-h-[360px] overflow-hidden rounded-lg border border-cyan/20 bg-graphite/60 shadow-glow">
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(67,223,255,0.9),rgba(37,99,255,0.36)_42%,rgba(70,232,132,0.2)_63%,transparent_72%)] blur-sm" />
      <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/20" />
      <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_0%,rgba(255,255,255,0.08)_45%,transparent_70%)]" />
      <KeywordOverlay />
    </div>
  );
}

function KeywordOverlay() {
  return (
    <div className="pointer-events-none absolute inset-0">
      {keywords.map((keyword, index) => (
        <span
          key={keyword}
          className="keyword-tag absolute rounded-md border border-cyan/25 bg-ink/70 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan shadow-glow backdrop-blur-md"
          style={{
            left: keywordPositions[index][0],
            top: keywordPositions[index][1],
            animationDelay: `${index * 0.22}s`,
          }}
        >
          {keyword}
        </span>
      ))}
    </div>
  );
}

export function GlobeScene() {
  const fallback = useLowPowerFallback();
  const scrollBoost = useScrollBoost();

  if (fallback) {
    return <StaticOrb />;
  }

  return (
    <div className="relative h-full min-h-[520px] overflow-hidden rounded-lg border border-cyan/20 bg-graphite/55 shadow-glow">
      <Canvas camera={{ position: [0, 0, 5.5], fov: 44 }} dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }}>
        <Globe scrollBoost={scrollBoost} />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_34%,rgba(6,17,31,0.46)_70%,rgba(6,17,31,0.86)_100%)]" />
      <KeywordOverlay />
    </div>
  );
}

export { GlobeScene as HeroEarth };
