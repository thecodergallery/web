var e=`import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import './LiquidGradient.css';

/**
 * LiquidGradient — a flowing, film-grain gradient rendered on the GPU
 * with a tiny WebGL shader. Reacts softly to the cursor. Zero dependencies.
 */
const VERT = \`attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}\`;
const FRAG = \`precision highp float;
uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;uniform float uGrain;
uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;uniform vec3 uBg;
void main(){
  vec2 p=(gl_FragCoord.xy-.5*uRes)/min(uRes.x,uRes.y);
  p+=(uMouse-.5)*.25;
  float t=uTime;
  for(int i=1;i<6;i++){
    float f=float(i);
    p.x+=.35/f*sin(f*2.2*p.y+t+.4*f);
    p.y+=.35/f*cos(f*1.8*p.x+t*.8+.6*f);
  }
  float a=.5+.5*sin(p.x*1.6+t*.7);
  float b=.5+.5*cos(p.y*1.4-t*.9);
  vec3 col=mix(uBg,uC1,smoothstep(.15,.95,a));
  col=mix(col,uC2,smoothstep(.35,1.,b)*.85);
  col=mix(col,uC3,smoothstep(.55,1.,a*b)*.9);
  float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
  col+=(g-.5)*uGrain;
  gl_FragColor=vec4(col,1.);
}\`;

type RGB = [number, number, number];

const hexToRgb = (hex: string): RGB => {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

export interface LiquidGradientProps {
  /** Three hex colours. */
  colors?: string[];
  /** Hex colour behind the gradient. */
  background?: string;
  speed?: number;
  /** 0 = clean, 0.15 = heavy film grain. */
  grain?: number;
  interactive?: boolean;
  className?: string;
  children?: ReactNode;
}

const LIQUID = ['#FF5A1F', '#B3360B', '#FFC400'];

export default function LiquidGradient({
  colors,
  background,
  speed = 1,
  grain = 0.08,
  interactive = true,
  className = '',
  children,
}: LiquidGradientProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ colors, background, speed, grain, interactive });
  useEffect(() => {
    opts.current = { colors, background, speed, grain, interactive };
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) return; // very old browser: the CSS fallback background stays visible

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(prog, name);
    const U = {
      res: u('uRes'), time: u('uTime'), mouse: u('uMouse'), grain: u('uGrain'),
      c1: u('uC1'), c2: u('uC2'), c3: u('uC3'), bg: u('uBg'),
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const { width, height } = wrap.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = 1 - (e.clientY - r.top) / r.height;
    };
    window.addEventListener('pointermove', onMove);

    let visible = true;
    let raf = 0;
    // Runs only while it is on screen; without motion it draws a single frame.
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e!.isIntersecting;
      wake();
    });
    io.observe(wrap);

    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let t = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const o = opts.current;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (visible) {
        t += dt * 0.35 * o.speed;
        if (o.interactive) {
          mouse.x += (mouse.tx - mouse.x) * 0.04;
          mouse.y += (mouse.ty - mouse.y) * 0.04;
        }
        const tokens = getComputedStyle(canvas);
      const accent = tokens.getPropertyValue('--cg-accent').trim();
      const [c1, c2, c3] = (o.colors ?? (accent ? [accent, accent, accent] : LIQUID)).map(hexToRgb);
        gl.uniform2f(U.res, canvas.width, canvas.height);
        gl.uniform1f(U.time, t);
        gl.uniform2f(U.mouse, o.interactive ? mouse.x : 0.5, o.interactive ? mouse.y : 0.5);
        gl.uniform1f(U.grain, o.grain);
        gl.uniform3fv(U.c1, c1!);
        gl.uniform3fv(U.c2, c2 || c1!);
        gl.uniform3fv(U.c3, c3 || c1!);
        gl.uniform3fv(U.bg, hexToRgb(o.background ?? (tokens.getPropertyValue('--cg-bg').trim() || '#0B0B0C')));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      raf = visible && !still.matches ? requestAnimationFrame(frame) : 0;
    };
    still.addEventListener('change', wake);
    wake();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      still.removeEventListener('change', wake);
      window.removeEventListener('pointermove', onMove);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={\`liquid-gradient \${className}\`}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--lg-fallback': colors ? \`linear-gradient(135deg, \${colors.join(', ')})\` : \`var(--cg-accent, linear-gradient(135deg, \${LIQUID.join(', ')}))\` } as CSSProperties}
    >
      <canvas ref={canvasRef} className="liquid-gradient__canvas" aria-hidden="true" />
      {children && <div className="liquid-gradient__content">{children}</div>}
    </div>
  );
}
`;export{e as default};