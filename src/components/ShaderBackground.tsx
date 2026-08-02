"use client";

import { useEffect, useRef } from "react";

export default function ShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    function syncSize() {
      const w = canvas!.clientWidth || 1280;
      const h = canvas!.clientHeight || 720;
      if (canvas!.width !== w || canvas!.height !== h) {
        canvas!.width = w;
        canvas!.height = h;
      }
    }

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(syncSize);
      resizeObserver.observe(canvas);
    }
    syncSize();

    const gl = (canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl")) as WebGLRenderingContext | null;
    if (!gl) return;

    const vs = `attribute vec2 a_position;
varying vec2 v_texCoord;
void main() {
  v_texCoord = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;
    const fs = `precision highp float;
uniform float u_time;
uniform vec2 u_resolution;

void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec2 p = uv * 2.0 - 1.0;
    p.x *= u_resolution.x / u_resolution.y;

    // Cubic polynomial path: y = ax^3 + bx^2 + cx + d
    // Refined for a more elegant, moving flow
    float t = u_time * 0.5;
    float x = p.x * 0.8;

    // Animate the path parameters slightly for a "living" feel
    float a = 0.5 + 0.1 * sin(t * 0.2);
    float b = -0.2 + 0.05 * cos(t * 0.3);
    float c = -0.5 + 0.1 * sin(t * 0.4);

    float path = a * pow(x, 3.0) + b * pow(x, 2.0) + c * x;

    // Thickness and multiple streams
    float dist = abs(p.y - path);

    // Sophisticated "Deep Tech" palette: Cyber Blue, Electric Purple, and a hint of Gold
    vec3 color1 = vec3(0.0, 0.48, 1.0); // Primary Blue
    vec3 color2 = vec3(0.7, 0.0, 1.0);  // Electric Purple
    vec3 color3 = vec3(1.0, 0.84, 0.0); // Gold

    // Create a moving color pattern along the path
    float colorFlow = p.x * 2.0 - t * 1.5;
    vec3 streamColor = mix(color1, color2, 0.5 + 0.5 * sin(colorFlow));
    streamColor = mix(streamColor, color3, 0.2 * (0.5 + 0.5 * cos(colorFlow * 0.7)));

    // Intensity and glow
    float mask = smoothstep(0.12, 0.0, dist);
    float glow = 0.03 / (dist + 0.02);

    vec3 finalColor = streamColor * (mask + glow * 0.5);

    // Pulse effect
    finalColor *= 0.8 + 0.2 * sin(t + p.x * 5.0);

    // Fade at edges
    finalColor *= smoothstep(1.5, 0.8, length(p));

    gl_FragColor = vec4(finalColor * 0.7, 1.0);
}`;

    function compileShader(type: number, src: string) {
      const s = gl!.createShader(type)!;
      gl!.shaderSource(s, src);
      gl!.compileShader(s);
      return s;
    }

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compileShader(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, compileShader(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );
    const posLoc = gl.getAttribLocation(prog, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes = gl.getUniformLocation(prog, "u_resolution");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");

    // u_mouse is in pixel coordinates matching u_resolution (ShaderToy convention).
    const mouse = { x: canvas.width / 2, y: canvas.height / 2 };
    const onMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width && rect.height) {
        const nx = (event.clientX - rect.left) / rect.width;
        const ny = 1.0 - (event.clientY - rect.top) / rect.height;
        mouse.x = nx * canvas.width;
        mouse.y = ny * canvas.height;
      }
    };
    window.addEventListener("mousemove", onMouseMove);

    let rafId: number;
    function render(t: number) {
      if (typeof ResizeObserver === "undefined") syncSize();
      gl!.viewport(0, 0, canvas!.width, canvas!.height);
      if (uTime) gl!.uniform1f(uTime, t * 0.001);
      if (uRes) gl!.uniform2f(uRes, canvas!.width, canvas!.height);
      if (uMouse) gl!.uniform2f(uMouse, mouse.x, mouse.y);
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
      rafId = requestAnimationFrame(render);
    }
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      resizeObserver?.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="block w-full h-full" />;
}