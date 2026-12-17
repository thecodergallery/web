var e=`import { useEffect, useRef, useState } from 'react';\r
import './SplitText.css';\r
\r
/**\r
 * SplitText — reveals text letter-by-letter (or word-by-word)\r
 * when it scrolls into view. Zero dependencies.\r
 */\r
export default function SplitText({\r
  text = 'Hello, CoderGallery!',\r
  splitBy = 'chars', // 'chars' | 'words'\r
  delay = 35, // ms between each piece\r
  duration = 700, // ms for each piece\r
  from = 'bottom', // 'bottom' | 'top' | 'blur'\r
  threshold = 0.2,\r
  as: Tag = 'p',\r
  className = '',\r
}) {\r
  const ref = useRef(null);\r
  const [visible, setVisible] = useState(false);\r
\r
  useEffect(() => {\r
    const el = ref.current;\r
    if (!el) return;\r
    const io = new IntersectionObserver(\r
      ([entry]) => {\r
        if (entry.isIntersecting) {\r
          setVisible(true);\r
          io.disconnect();\r
        }\r
      },\r
      { threshold }\r
    );\r
    io.observe(el);\r
    return () => io.disconnect();\r
  }, [threshold]);\r
\r
  let index = 0;\r
  const piece = (content, key) => (\r
    <span\r
      key={key}\r
      className="split-text__piece"\r
      style={{\r
        transitionDelay: \`\${index++ * delay}ms\`,\r
        transitionDuration: \`\${duration}ms\`,\r
      }}\r
    >\r
      {content}\r
    </span>\r
  );\r
\r
  const words = text.split(' ');\r
\r
  return (\r
    <Tag\r
      ref={ref}\r
      style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', color: 'var(--cg-fg, revert-layer)' }} className={\`split-text split-text--\${from} \${visible ? 'is-visible' : ''} \${className}\`}\r
    >\r
      <span style={{ position: 'absolute', width: 1, height: 1, padding: 0, overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' }}>{text}</span>\r
      {words.map((word, w) => (\r
        <span key={w} aria-hidden="true">\r
          <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="split-text__word">\r
            {splitBy === 'words'\r
              ? piece(word, w)\r
              : Array.from(word).map((char, c) => piece(char, \`\${w}-\${c}\`))}\r
          </span>\r
          {w < words.length - 1 && ' '}\r
        </span>\r
      ))}\r
    </Tag>\r
  );\r
}\r
`;export{e as default};