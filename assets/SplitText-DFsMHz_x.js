var e=`import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';\r
\r
/**\r
 * SplitText — reveals text letter-by-letter (or word-by-word)\r
 * when it scrolls into view. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface SplitTextProps {\r
  text?: string;\r
  splitBy?: 'chars' | 'words';\r
  /** Ms between each piece. */\r
  delay?: number;\r
  /** Ms for each piece. */\r
  duration?: number;\r
  from?: 'bottom' | 'top' | 'blur';\r
  threshold?: number;\r
  as?: ElementType;\r
  className?: string;\r
}\r
\r
const HIDDEN = {\r
  bottom: 'opacity-0 [transform:translateY(0.6em)]',\r
  top: 'opacity-0 [transform:translateY(-0.6em)]',\r
  blur: 'opacity-0 [filter:blur(10px)] [transform:scale(1.15)]',\r
};\r
const SHOWN = 'opacity-100 [filter:none] [transform:none]';\r
const PIECE =\r
  'inline-block [transition-property:opacity,transform,filter] [transition-timing-function:cubic-bezier(0.2,0.65,0.3,1)] [will-change:opacity,transform] motion-reduce:opacity-100 motion-reduce:[filter:none] motion-reduce:[transform:none] motion-reduce:[transition:none]';\r
\r
export default function SplitText({\r
  text = 'Hello, CoderGallery!',\r
  splitBy = 'chars',\r
  delay = 35,\r
  duration = 700,\r
  from = 'bottom',\r
  threshold = 0.2,\r
  as: Tag = 'p',\r
  className = '',\r
}: SplitTextProps) {\r
  const ref = useRef<HTMLElement>(null);\r
  const [visible, setVisible] = useState(false);\r
\r
  useEffect(() => {\r
    const el = ref.current;\r
    if (!el) return;\r
    const io = new IntersectionObserver(\r
      ([entry]) => {\r
        if (entry!.isIntersecting) {\r
          setVisible(true);\r
          io.disconnect();\r
        }\r
      },\r
      { threshold },\r
    );\r
    io.observe(el);\r
    return () => io.disconnect();\r
  }, [threshold]);\r
\r
  let index = 0;\r
  const piece = (content: ReactNode, key: string | number) => (\r
    <span\r
      key={key}\r
      className={\`\${PIECE} \${visible ? SHOWN : HIDDEN[from]}\`}\r
      style={{ transitionDelay: \`\${index++ * delay}ms\`, transitionDuration: \`\${duration}ms\` }}\r
    >\r
      {content}\r
    </span>\r
  );\r
\r
  const words = text.split(' ');\r
\r
  return (\r
    <Tag ref={ref} style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', color: 'var(--cg-fg, revert-layer)' }} className={\`m-0 \${className}\`}>\r
      <span style={{ position: 'absolute', width: 1, height: 1, padding: 0, overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' }}>{text}</span>\r
      {words.map((word, w) => (\r
        <span key={w} aria-hidden="true">\r
          <span className="inline-block whitespace-nowrap">\r
            {splitBy === 'words' ? piece(word, w) : Array.from(word).map((char, c) => piece(char, \`\${w}-\${c}\`))}\r
          </span>\r
          {w < words.length - 1 && ' '}\r
        </span>\r
      ))}\r
    </Tag>\r
  );\r
}\r
`;export{e as default};