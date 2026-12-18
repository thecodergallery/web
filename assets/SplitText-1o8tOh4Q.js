var e=`import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';\r
import './SplitText.css';\r
\r
/**\r
 * SplitText — reveals text letter-by-letter (or word-by-word)\r
 * when it scrolls into view. Zero dependencies.\r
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
      className="split-text__piece"\r
      style={{ transitionDelay: \`\${index++ * delay}ms\`, transitionDuration: \`\${duration}ms\` }}\r
    >\r
      {content}\r
    </span>\r
  );\r
\r
  const words = text.split(' ');\r
\r
  return (\r
    <Tag ref={ref} style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', color: 'var(--cg-fg, revert-layer)' }} className={\`split-text split-text--\${from} \${visible ? 'is-visible' : ''} \${className}\`}>\r
      <span style={{ position: 'absolute', width: 1, height: 1, padding: 0, overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' }}>{text}</span>\r
      {words.map((word, w) => (\r
        <span key={w} aria-hidden="true">\r
          <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="split-text__word">\r
            {splitBy === 'words' ? piece(word, w) : Array.from(word).map((char, c) => piece(char, \`\${w}-\${c}\`))}\r
          </span>\r
          {w < words.length - 1 && ' '}\r
        </span>\r
      ))}\r
    </Tag>\r
  );\r
}\r
`;export{e as default};