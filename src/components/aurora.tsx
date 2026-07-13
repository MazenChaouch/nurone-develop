"use client";

import { useEffect, useRef } from "react";
import { Renderer, Program, Mesh, Color, Triangle } from "ogl";

const VERT = `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAG = `#version 300 es
precision highp float;

uniform float uTime;
uniform float uAmplitude;
uniform vec3 uColorStops[3];
uniform vec2 uResolution;
uniform float uBlend;
uniform vec2 uMouse;

out vec4 fragColor;

vec3 permute(vec3 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}

float snoise(vec2 v){
  const vec4 C = vec4(
    0.211324865405187, 0.366025403784439,
    -0.577350269189626, 0.024390243902439
  );
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(
    permute(i.y + vec3(0.0, i1.y, 1.0))
    + i.x + vec3(0.0, i1.x, 1.0)
  );
  vec3 m = max(
    0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)),
    0.0
  );
  m = m * m;
  m = m * m;
  vec3 x  = 2.0 * fract(p * C.www) - 1.0;
  vec3 h  = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

struct ColorStop {
  vec3 color;
  float position;
};

#define COLOR_RAMP(colors, factor, finalColor) {                              \
  int index = 0;                                                              \
  for (int i = 0; i < 2; i++) {                                              \
    ColorStop currentColor = colors[i];                                      \
    bool isInBetween = currentColor.position <= factor;                      \
    index = int(mix(float(index), float(i), float(isInBetween)));            \
  }                                                                          \
  ColorStop currentColor = colors[index];                                    \
  ColorStop nextColor    = colors[index + 1];                                \
  float range      = nextColor.position - currentColor.position;             \
  float lerpFactor = (factor - currentColor.position) / range;              \
  finalColor = mix(currentColor.color, nextColor.color, lerpFactor);         \
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;

  /* Flip Y so the aurora rises from the bottom of the container */
  uv.y = 1.0 - uv.y;

  /* Mouse influence: shift noise X by cursor position (damped 0..1) */
  float mouseXShift = (uMouse.x - 0.5) * 1.2;
  /* Mouse Y lifts/lowers the aurora peak */
  float mouseYBump  = (1.0 - uMouse.y) * 0.4;

  ColorStop colors[3];
  colors[0] = ColorStop(uColorStops[0], 0.0);
  colors[1] = ColorStop(uColorStops[1], 0.5);
  colors[2] = ColorStop(uColorStops[2], 1.0);

  vec3 rampColor;
  COLOR_RAMP(colors, uv.x, rampColor);

  float height = snoise(vec2(uv.x * 2.0 + uTime * 0.1 + mouseXShift, uTime * 0.25)) * 0.5 * uAmplitude;
  height = exp(height);
  height = (uv.y * 2.0 - height + 0.2 + mouseYBump);
  float intensity = 0.6 * height;

  float midPoint   = 0.20;
  float auroraAlpha = smoothstep(midPoint - uBlend * 0.5, midPoint + uBlend * 0.5, intensity);

  vec3 auroraColor = intensity * rampColor;
  fragColor = vec4(auroraColor * auroraAlpha, auroraAlpha);
}
`;

export interface AuroraProps {
  colorStops?: string[];
  amplitude?: number;
  blend?: number;
  speed?: number;
}

export function Aurora({
  colorStops = ["#406BFE", "#7F9CFF", "#2D47C4"],
  amplitude = 5.0,
  blend = 0.5,
  speed = 4.0,
}: AuroraProps) {
  const ctnRef = useRef<HTMLDivElement>(null);
  const propsRef = useRef<AuroraProps>({ colorStops, amplitude, blend, speed });
  propsRef.current = { colorStops, amplitude, blend, speed };

  /* Smoothed mouse position (normalised 0..1) */
  const targetMouseRef = useRef<[number, number]>([0.5, 0.5]);
  const currentMouseRef = useRef<[number, number]>([0.5, 0.5]);

  useEffect(() => {
    const ctn = ctnRef.current;
    if (!ctn) return;

    const renderer = new Renderer({
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
    });
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.canvas.style.backgroundColor = "transparent";

    // eslint-disable-next-line prefer-const
    let program: InstanceType<typeof Program>;

    function resize() {
      if (!ctn) return;
      const width = ctn.offsetWidth || 1;
      const height = ctn.offsetHeight || 1;
      renderer.setSize(width, height);
      if (program) {
        (
          program.uniforms as Record<string, { value: unknown }>
        ).uResolution.value = [width, height];
      }
    }
    window.addEventListener("resize", resize);

    /* Mouse tracking — update normalised target on pointer move within container */
    const handleMouseMove = (e: PointerEvent) => {
      const rect = ctn.getBoundingClientRect();
      targetMouseRef.current = [
        (e.clientX - rect.left) / rect.width,
        (e.clientY - rect.top) / rect.height,
      ];
    };
    /* Reset to centre when cursor leaves the box */
    const handleMouseLeave = () => {
      targetMouseRef.current = [0.5, 0.5];
    };
    ctn.addEventListener("pointermove", handleMouseMove);
    ctn.addEventListener("pointerleave", handleMouseLeave);

    const geometry = new Triangle(gl);
    if ((geometry.attributes as Record<string, unknown>).uv) {
      delete (geometry.attributes as Record<string, unknown>).uv;
    }

    const toColorArray = (hex: string) => {
      const c = new Color(hex);
      return [c.r, c.g, c.b];
    };

    program = new Program(gl, {
      vertex: VERT,
      fragment: FRAG,
      uniforms: {
        uTime: { value: 0 },
        uAmplitude: { value: amplitude },
        uColorStops: { value: colorStops.map(toColorArray) },
        uResolution: { value: [ctn.offsetWidth, ctn.offsetHeight] },
        uBlend: { value: blend },
        uMouse: { value: [0.5, 0.5] },
      },
    });

    const mesh = new Mesh(gl, { geometry, program });
    ctn.appendChild(gl.canvas);

    let animateId = 0;
    const update = (t: number) => {
      animateId = requestAnimationFrame(update);
      const p = propsRef.current;
      const uniforms = program.uniforms as Record<string, { value: unknown }>;

      /* Lerp mouse toward target (damping = 0.06 for silky response) */
      const DAMP = 0.06;
      currentMouseRef.current[0] +=
        (targetMouseRef.current[0] - currentMouseRef.current[0]) * DAMP;
      currentMouseRef.current[1] +=
        (targetMouseRef.current[1] - currentMouseRef.current[1]) * DAMP;

      uniforms.uTime.value = t * 0.001 * (p.speed ?? 1.0) * 0.1;
      uniforms.uAmplitude.value = p.amplitude ?? 1.0;
      uniforms.uBlend.value = p.blend ?? 0.5;
      uniforms.uMouse.value = [...currentMouseRef.current];
      uniforms.uColorStops.value = (p.colorStops ?? colorStops).map(
        toColorArray,
      );
      renderer.render({ scene: mesh });
    };
    animateId = requestAnimationFrame(update);

    resize();

    return () => {
      cancelAnimationFrame(animateId);
      window.removeEventListener("resize", resize);
      ctn.removeEventListener("pointermove", handleMouseMove);
      ctn.removeEventListener("pointerleave", handleMouseLeave);
      if (ctn && gl.canvas.parentNode === ctn) ctn.removeChild(gl.canvas);
      (
        gl.getExtension("WEBGL_lose_context") as {
          loseContext: () => void;
        } | null
      )?.loseContext();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={ctnRef}
      style={{ width: "100%", height: "100%", position: "absolute", inset: 0 }}
    />
  );
}
