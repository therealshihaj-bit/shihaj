'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

export type SpecularButtonVariant = 'dark' | 'primary' | 'outline';
export type SpecularButtonSize = 'sm' | 'md' | 'lg';

export interface SpecularButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: SpecularButtonVariant;
  size?: SpecularButtonSize;
  radius?: number;
  specularColor?: [number, number, number];
  intensity?: number;
  edgeWidth?: number;
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  'aria-label'?: string;
}

const VERTEX_SHADER = `#version 300 es
in vec2 a_position;
out vec2 v_uv;

void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_hover;
uniform float u_radius;
uniform float u_edgeWidth;
uniform float u_intensity;
uniform vec3 u_specularColor;

float sdRoundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

void main() {
  vec2 res = max(u_resolution, vec2(1.0));
  vec2 fragCoord = vec2(v_uv.x, 1.0 - v_uv.y) * res;
  vec2 center = res * 0.5;
  vec2 p = fragCoord - center;
  vec2 halfSize = max(center - 1.0, vec2(1.0));
  float r = min(u_radius, min(halfSize.x, halfSize.y));

  float dist = sdRoundedBox(p, halfSize, r);

  // Crisp inner rim mask along the rounded border
  float rim = smoothstep(-u_edgeWidth * 2.2, -0.35, dist) * (1.0 - smoothstep(-0.35, 0.85, dist));

  // Pointer position in pixel space
  vec2 mousePx = u_mouse * res;
  vec2 toFrag = fragCoord - mousePx;
  float maxDim = max(res.x, res.y);
  float radialDist = length(toFrag) / max(maxDim * 0.55, 1.0);

  // Directional specular falloff concentrated near the pointer
  float pointerFocus = exp(-radialDist * radialDist * 2.4);
  float ambientRim = 0.22 + 0.78 * pointerFocus;

  // Subtle surface sheen across the button body
  float sheen = exp(-radialDist * radialDist * 3.8) * 0.16 * u_hover;

  float alpha = (rim * ambientRim * (0.35 + 0.65 * u_hover) + sheen) * u_intensity;
  alpha = clamp(alpha, 0.0, 0.92);

  outColor = vec4(u_specularColor * alpha, alpha);
}
`;

function compileShader(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

const VARIANT_CLASSES: Record<SpecularButtonVariant, string> = {
  dark: 'bg-ink text-canvas-card border border-ink hover:bg-[#1C1C1A]',
  primary: 'bg-[#D43D08] text-canvas-card border border-[#D43D08] hover:bg-[#BD3405]',
  outline: 'bg-canvas-card text-ink border border-ink/25 hover:border-ink/60',
};

const DEFAULT_SPECULAR_COLORS: Record<SpecularButtonVariant, [number, number, number]> = {
  dark: [1.0, 0.45, 0.2],
  primary: [1.0, 0.93, 0.88],
  outline: [0.91, 0.29, 0.06],
};

const SIZE_CLASSES: Record<SpecularButtonSize, string> = {
  sm: 'px-4 py-2 text-xs tracking-wide',
  md: 'px-6 py-3 text-sm',
  lg: 'px-7 py-3.5 text-base',
};

export function SpecularButton({
  children,
  href,
  variant = 'dark',
  size = 'md',
  radius = 999,
  specularColor,
  intensity = 1.0,
  edgeWidth = 1.75,
  disabled = false,
  className = '',
  type = 'button',
  onClick,
  'aria-label': ariaLabel,
}: SpecularButtonProps) {
  const hostRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglActive, setWebglActive] = useState(false);

  const targetMouseRef = useRef<[number, number]>([0.5, 0.5]);
  const currentMouseRef = useRef<[number, number]>([0.5, 0.5]);
  const targetHoverRef = useRef<number>(0);
  const currentHoverRef = useRef<number>(0);

  const resolvedSpecular = specularColor ?? DEFAULT_SPECULAR_COLORS[variant];

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host || disabled) {
      setWebglActive(false);
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setWebglActive(false);
      return;
    }

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
    });

    if (!gl) {
      setWebglActive(false);
      return;
    }

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vert || !frag) {
      if (vert) gl.deleteShader(vert);
      if (frag) gl.deleteShader(frag);
      setWebglActive(false);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      setWebglActive(false);
      return;
    }

    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      setWebglActive(false);
      return;
    }

    setWebglActive(true);

    const positionLoc = gl.getAttribLocation(program, 'a_position');
    const resolutionLoc = gl.getUniformLocation(program, 'u_resolution');
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse');
    const hoverLoc = gl.getUniformLocation(program, 'u_hover');
    const radiusLoc = gl.getUniformLocation(program, 'u_radius');
    const edgeWidthLoc = gl.getUniformLocation(program, 'u_edgeWidth');
    const intensityLoc = gl.getUniformLocation(program, 'u_intensity');
    const specularColorLoc = gl.getUniformLocation(program, 'u_specularColor');

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.enableVertexAttribArray(positionLoc);
    gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

    const syncSize = () => {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(rect.width * dpr));
      const height = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
    };

    syncSize();
    const resizeObserver = new ResizeObserver(syncSize);
    resizeObserver.observe(host);

    let rafId = 0;

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cm = currentMouseRef.current;
      const tm = targetMouseRef.current;
      cm[0] += (tm[0] - cm[0]) * 0.16;
      cm[1] += (tm[1] - cm[1]) * 0.16;

      currentHoverRef.current += (targetHoverRef.current - currentHoverRef.current) * 0.14;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

      gl.useProgram(program);
      gl.bindVertexArray(vao);

      gl.uniform2f(resolutionLoc, canvas.width, canvas.height);
      gl.uniform2f(mouseLoc, cm[0], cm[1]);
      gl.uniform1f(hoverLoc, currentHoverRef.current);
      gl.uniform1f(radiusLoc, radius * dpr);
      gl.uniform1f(edgeWidthLoc, edgeWidth * dpr);
      gl.uniform1f(intensityLoc, intensity);
      gl.uniform3f(
        specularColorLoc,
        resolvedSpecular[0],
        resolvedSpecular[1],
        resolvedSpecular[2]
      );

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, [disabled, edgeWidth, intensity, radius, resolvedSpecular]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (disabled || !hostRef.current) return;
    const rect = hostRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    targetMouseRef.current = [
      (e.clientX - rect.left) / rect.width,
      (e.clientY - rect.top) / rect.height,
    ];
    targetHoverRef.current = 1;
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (disabled) return;
    handlePointerMove(e);
    targetHoverRef.current = 1;
  };

  const handlePointerLeave = () => {
    targetHoverRef.current = 0;
  };

  const handleFocus = () => {
    if (disabled) return;
    targetMouseRef.current = [0.5, 0.5];
    targetHoverRef.current = 0.85;
  };

  const handleBlur = () => {
    targetHoverRef.current = 0;
  };

  const sharedClasses = [
    'group relative inline-flex items-center justify-center overflow-hidden font-medium',
    'transition-[transform,background-color,border-color,box-shadow] duration-200 ease-editorial',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
    disabled
      ? 'cursor-not-allowed opacity-50'
      : 'cursor-pointer active:scale-[0.985]',
    !webglActive && !disabled
      ? 'hover:shadow-[0_0_0_1px_rgba(232,74,16,0.45),0_8px_24px_-12px_rgba(17,17,16,0.35)]'
      : '',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const style: React.CSSProperties = {
    borderRadius: `${radius}px`,
  };

  const innerContent = (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ borderRadius: `${radius}px` }}
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2 whitespace-nowrap">
        {children}
      </span>
    </>
  );

  if (href) {
    if (disabled) {
      return (
        <span
          aria-disabled="true"
          aria-label={ariaLabel}
          style={style}
          className={sharedClasses}
        >
          {innerContent}
        </span>
      );
    }

    return (
      <Link
        href={href}
        ref={(node) => {
          hostRef.current = node;
        }}
        aria-label={ariaLabel}
        style={style}
        className={sharedClasses}
        onClick={onClick}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
      >
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      ref={(node) => {
        hostRef.current = node;
      }}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      style={style}
      className={sharedClasses}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      {innerContent}
    </button>
  );
}
