"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const fragmentShader = `
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform float uMouseActive;
uniform float uScroll;
uniform vec3 uBgColor;
varying vec2 vUv;

float metaball(vec2 p, vec2 center, float radius) {
  vec2 diff = p - center;
  return radius / (dot(diff, diff) + 0.0008);
}

void main() {
  float minDim = max(min(uResolution.x, uResolution.y), 1.0);
  vec2 uv = (vUv - 0.5) * uResolution / minDim + 0.5;

  // Scroll imparts a subtle vertical drift to the floating forms
  float s = uScroll * 0.35;
  float t = uTime;

  float sum = 0.0;

  // 5 organic dark onyx metaballs with smooth orbital paths
  vec2 pos1 = vec2(0.5 + 0.32 * sin(t * 0.38 + s), 0.5 + 0.28 * cos(t * 0.31 - s));
  vec2 pos2 = vec2(0.5 + 0.42 * cos(t * 0.44 - s * 0.7), 0.5 + 0.22 * sin(t * 0.23 + s));
  vec2 pos3 = vec2(0.5 + 0.24 * sin(t * 0.21 - s), 0.5 + 0.40 * cos(t * 0.52 + s * 0.5));
  vec2 pos4 = vec2(0.22 + 0.46 * cos(t * 0.29 + s * 0.4), 0.78 + 0.14 * sin(t * 0.36));
  vec2 pos5 = vec2(0.78 + 0.22 * sin(t * 0.46), 0.22 + 0.46 * cos(t * 0.28 - s * 0.6));

  sum += metaball(uv, pos1, 0.078);
  sum += metaball(uv, pos2, 0.115);
  sum += metaball(uv, pos3, 0.052);
  sum += metaball(uv, pos4, 0.036);
  sum += metaball(uv, pos5, 0.062);

  // Interactive cursor / touch metaball that merges seamlessly with the field
  vec2 mouseUv = (uMouse - 0.5) * uResolution / minDim + 0.5;
  sum += metaball(uv, mouseUv, 0.042 * uMouseActive);

  vec3 bgColor = uBgColor;
  vec3 blobColor = vec3(0.035, 0.035, 0.042);

  // Crisp graphic threshold for merging liquid onyx shapes
  float bodyMask = smoothstep(0.98, 1.03, sum);

  // Subtle bright hairline rim right along the liquid boundary
  float rimBand = smoothstep(0.92, 0.99, sum) * (1.0 - smoothstep(1.01, 1.12, sum));
  vec3 rimColor = mix(bgColor, vec3(1.0), 0.22);

  vec3 finalColor = mix(bgColor, blobColor, bodyMask);
  finalColor = mix(finalColor, rimColor, rimBand * 0.45);

  gl_FragColor = vec4(finalColor, 1.0);
}
`;

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`;

function Scene({ themeColor }: { themeColor: string }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const targetColor = useMemo(() => new THREE.Color(themeColor), [themeColor]);
  const mouseTarget = useRef(new THREE.Vector2(0.5, 0.5));
  const mouseSmooth = useRef(new THREE.Vector2(0.5, 0.5));
  const mouseActiveTarget = useRef(0);
  const scrollTarget = useRef(0);
  const reducedMotion = useRef(false);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0.0 },
      uResolution: {
        value: new THREE.Vector2(
          typeof window !== "undefined" ? window.innerWidth : 1000,
          typeof window !== "undefined" ? window.innerHeight : 1000
        ),
      },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uMouseActive: { value: 0.0 },
      uScroll: { value: 0.0 },
      uBgColor: { value: new THREE.Color(themeColor) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onPointerMove = (e: PointerEvent) => {
      mouseTarget.current.set(
        e.clientX / Math.max(window.innerWidth, 1),
        1.0 - e.clientY / Math.max(window.innerHeight, 1)
      );
      mouseActiveTarget.current = 1.0;
    };

    const onPointerLeave = () => {
      mouseActiveTarget.current = 0.0;
    };

    const onScroll = () => {
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      scrollTarget.current = window.scrollY / max;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useFrame((state) => {
    const mat = materialRef.current;
    if (!mat) return;

    if (!reducedMotion.current) {
      mat.uniforms.uTime.value = state.clock.elapsedTime;
    }
    mat.uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
    mouseSmooth.current.lerp(mouseTarget.current, 0.08);
    mat.uniforms.uMouse.value.copy(mouseSmooth.current);
    mat.uniforms.uMouseActive.value = THREE.MathUtils.lerp(
      mat.uniforms.uMouseActive.value,
      mouseActiveTarget.current,
      0.06
    );
    mat.uniforms.uScroll.value = THREE.MathUtils.lerp(
      mat.uniforms.uScroll.value,
      scrollTarget.current,
      0.07
    );
    mat.uniforms.uBgColor.value.lerp(targetColor, 0.05);
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}

export default function MetaballBackground({
  themeColor = "#2563EB",
}: {
  themeColor?: string;
}) {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        orthographic
        camera={{ position: [0, 0, 1], zoom: 1 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <Scene themeColor={themeColor} />
      </Canvas>
    </div>
  );
}
