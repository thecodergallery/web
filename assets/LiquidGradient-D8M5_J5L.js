var e=`import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';\r
import './LiquidGradient.css';\r
\r
/**\r
 * LiquidGradient — a flowing, film-grain gradient rendered on the GPU\r
 * with a tiny WebGL shader. Reacts softly to the cursor. Zero dependencies.\r
 */\r
const VERT = \`attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}\`;\r
const FRAG = \`precision highp float;\r
uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;uniform float uGrain;\r
uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;uniform vec3 uBg;\r
void main(){\r
  vec2 p=(gl_FragCoord.xy-.5*uRes)/min(uRes.x,uRes.y);\r
  p+=(uMouse-.5)*.25;\r
  float t=uTime;\r
  for(int i=1;i<6;i++){\r
    float f=float(i);\r
    p.x+=.35/f*sin(f*2.2*p.y+t+.4*f);\r
    p.y+=.35/f*cos(f*1.8*p.x+t*.8+.6*f);\r
  }\r
  float a=.5+.5*sin(p.x*1.6+t*.7);\r
  float b=.5+.5*cos(p.y*1.4-t*.9);\r
  vec3 col=mix(uBg,uC1,smoothstep(.15,.95,a));\r
  col=mix(col,uC2,smoothstep(.35,1.,b)*.85);\r
  col=mix(col,uC3,smoothstep(.55,1.,a*b)*.9);\r
  float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);\r
  col+=(g-.5)*uGrain;\r
  gl_FragColor=vec4(col,1.);\r
}\`;\r
\r
type RGB = [number, number, number];\r
\r
const hexToRgb = (hex: string): RGB => {\r
  const h = hex.replace('#', '');\r
  const n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h, 16);\r
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];\r
};\r
\r
export interface LiquidGradientProps {\r
  /** Three hex colours. */\r
  colors?: string[];\r
  /** Hex colour behind the gradient. */\r
  background?: string;\r
  speed?: number;\r
  /** 0 = clean, 0.15 = heavy film grain. */\r
  grain?: number;\r
  interactive?: boolean;\r
  className?: string;\r
  children?: ReactNode;\r
}\r
\r
export default function LiquidGradient({\r
  colors = ['#FF8A3D', '#FF3D8B', '#7C5CFF'],\r
  background = '#0C1014',\r
  speed = 1,\r
  grain = 0.08,\r
  interactive = true,\r
  className = '',\r
  children,\r
}: LiquidGradientProps) {\r
  const wrapRef = useRef<HTMLDivElement>(null);\r
  const canvasRef = useRef<HTMLCanvasElement>(null);\r
  const opts = useRef({ colors, background, speed, grain, interactive });\r
  useEffect(() => {\r
    opts.current = { colors, background, speed, grain, interactive };\r
  });\r
\r
  useEffect(() => {\r
    const canvas = canvasRef.current;\r
    const wrap = wrapRef.current;\r
    if (!canvas || !wrap) return;\r
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });\r
    if (!gl) return; // very old browser: the CSS fallback background stays visible\r
\r
    const compile = (type: number, src: string) => {\r
      const s = gl.createShader(type)!;\r
      gl.shaderSource(s, src);\r
      gl.compileShader(s);\r
      return s;\r
    };\r
    const prog = gl.createProgram()!;\r
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));\r
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));\r
    gl.linkProgram(prog);\r
    gl.useProgram(prog);\r
\r
    const buf = gl.createBuffer();\r
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);\r
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);\r
    const loc = gl.getAttribLocation(prog, 'p');\r
    gl.enableVertexAttribArray(loc);\r
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);\r
\r
    const u = (name: string) => gl.getUniformLocation(prog, name);\r
    const U = {\r
      res: u('uRes'), time: u('uTime'), mouse: u('uMouse'), grain: u('uGrain'),\r
      c1: u('uC1'), c2: u('uC2'), c3: u('uC3'), bg: u('uBg'),\r
    };\r
\r
    const resize = () => {\r
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);\r
      const { width, height } = wrap.getBoundingClientRect();\r
      canvas.width = Math.max(1, Math.round(width * dpr));\r
      canvas.height = Math.max(1, Math.round(height * dpr));\r
      gl.viewport(0, 0, canvas.width, canvas.height);\r
    };\r
    const ro = new ResizeObserver(resize);\r
    ro.observe(wrap);\r
    resize();\r
\r
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };\r
    const onMove = (e: PointerEvent) => {\r
      const r = wrap.getBoundingClientRect();\r
      mouse.tx = (e.clientX - r.left) / r.width;\r
      mouse.ty = 1 - (e.clientY - r.top) / r.height;\r
    };\r
    window.addEventListener('pointermove', onMove);\r
\r
    let visible = true;\r
    const io = new IntersectionObserver(([e]) => (visible = e!.isIntersecting));\r
    io.observe(wrap);\r
\r
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r
    let raf = 0;\r
    let t = 0;\r
    let last = performance.now();\r
    const frame = (now: number) => {\r
      const o = opts.current;\r
      const dt = Math.min((now - last) / 1000, 0.05);\r
      last = now;\r
      if (visible) {\r
        t += dt * 0.35 * o.speed;\r
        if (o.interactive) {\r
          mouse.x += (mouse.tx - mouse.x) * 0.04;\r
          mouse.y += (mouse.ty - mouse.y) * 0.04;\r
        }\r
        const tokens = getComputedStyle(canvas);\r
      const accent = tokens.getPropertyValue('--cg-accent').trim();\r
      const [c1, c2, c3] = (accent ? [accent, accent, accent] : o.colors).map(hexToRgb);\r
        gl.uniform2f(U.res, canvas.width, canvas.height);\r
        gl.uniform1f(U.time, t);\r
        gl.uniform2f(U.mouse, o.interactive ? mouse.x : 0.5, o.interactive ? mouse.y : 0.5);\r
        gl.uniform1f(U.grain, o.grain);\r
        gl.uniform3fv(U.c1, c1!);\r
        gl.uniform3fv(U.c2, c2 || c1!);\r
        gl.uniform3fv(U.c3, c3 || c1!);\r
        gl.uniform3fv(U.bg, hexToRgb(tokens.getPropertyValue('--cg-bg').trim() || o.background));\r
        gl.drawArrays(gl.TRIANGLES, 0, 3);\r
      }\r
      if (!still) raf = requestAnimationFrame(frame);\r
    };\r
    raf = requestAnimationFrame(frame);\r
\r
    return () => {\r
      cancelAnimationFrame(raf);\r
      ro.disconnect();\r
      io.disconnect();\r
      window.removeEventListener('pointermove', onMove);\r
      gl.getExtension('WEBGL_lose_context')?.loseContext();\r
    };\r
  }, []);\r
\r
  return (\r
    <div\r
      ref={wrapRef}\r
      className={\`liquid-gradient \${className}\`}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--lg-fallback': \`var(--cg-accent, linear-gradient(135deg, \${colors.join(', ')}))\` } as CSSProperties}\r
    >\r
      <canvas ref={canvasRef} className="liquid-gradient__canvas" aria-hidden="true" />\r
      {children && <div className="liquid-gradient__content">{children}</div>}\r
    </div>\r
  );\r
}\r
`;export{e as default};