var e=`import { useEffect, useId, type CSSProperties, useRef, useState, type ReactNode } from 'react';\r
import './MorphingModalCards.css';\r
\r
export interface ModalCard {\r
  title: string;\r
  image: string;\r
  label: string;\r
  description: ReactNode;\r
}\r
export interface MorphingModalCardsProps {\r
  items?: ModalCard[];\r
  radius?: number;\r
  blur?: number;\r
  duration?: number;\r
  className?: string;\r
}\r
const prints = [\r
  {\r
    title: 'Last light',\r
    label: 'Mount Fuji',\r
    image: 'https://codergallery.com/prints/fuji.svg',\r
    description:\r
      'The last strip of sunlight catches the summit. Below the snow line, the mountain has already turned blue.',\r
  },\r
  {\r
    title: 'Salt air',\r
    label: 'The coast',\r
    image: 'https://codergallery.com/prints/coast.svg',\r
    description:\r
      'From the cliff path, the surf looks like a thin white thread. Down on the rocks, it’s loud enough to drown out every other sound.',\r
  },\r
  {\r
    title: 'Wind lines',\r
    label: 'The dunes',\r
    image: 'https://codergallery.com/prints/dunes.svg',\r
    description:\r
      'A night of wind has erased yesterday’s footprints. A fresh set of ripples runs all the way to the ridge.',\r
  },\r
];\r
\r
export default function MorphingModalCards({\r
  items = prints,\r
  radius = 22,\r
  blur = 10,\r
  duration = 460,\r
  className = '',\r
}: MorphingModalCardsProps) {\r
  const [card, setCard] = useState<ModalCard | null>(null);\r
  const id = useId();\r
  const dialog = useRef<HTMLDialogElement>(null);\r
  const trigger = useRef<HTMLButtonElement | null>(null);\r
  const motion = useRef<Animation | null>(null);\r
  function transition(reverse = false) {\r
    const panel = dialog.current!,\r
      from = trigger.current!;\r
    if (reverse && motion.current?.playState === 'running') {\r
      motion.current.playbackRate = -Math.abs(motion.current.playbackRate);\r
      return;\r
    }\r
    const a = from.getBoundingClientRect(),\r
      b = panel.getBoundingClientRect();\r
    const transform =\r
      'translate(' +\r
      (a.left - b.left) +\r
      'px,' +\r
      (a.top - b.top) +\r
      'px) scale(' +\r
      a.width / b.width +\r
      ',' +\r
      a.height / b.height +\r
      ')';\r
    const anim = panel.animate(\r
      [\r
        { transform, opacity: 0.6 },\r
        { transform: 'none', opacity: 1 },\r
      ],\r
      {\r
        duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : duration,\r
        easing: 'linear(0, .34 10%, .75 23%, .97 38%, 1.025 53%, 1 80%, 1)',\r
        direction: reverse ? 'reverse' : 'normal',\r
      },\r
    );\r
    motion.current = anim;\r
    anim.onfinish = () => {\r
      if (reverse || anim.playbackRate < 0) {\r
        panel.close();\r
        setCard(null);\r
      }\r
      motion.current = null;\r
    };\r
  }\r
  useEffect(() => {\r
    const panel = dialog.current;\r
    if (!card || !panel || panel.open) return;\r
    panel.showModal();\r
    transition();\r
  }, [card]);\r
  useEffect(() => {\r
    if (!card) return;\r
    const root = document.documentElement,\r
      old = root.style.overflow;\r
    root.style.overflow = 'hidden';\r
    return () => {\r
      root.style.overflow = old;\r
    };\r
  }, [card]);\r
  return (\r
    <div className={'mm-grid ' + className}>\r
      {items.map((item, i) => (\r
        <button\r
          key={i}\r
          type="button"\r
          className="mm-tile"\r
          style={{ borderRadius: radius }}\r
          aria-haspopup="dialog"\r
          onClick={(e) => {\r
            trigger.current = e.currentTarget;\r
            setCard(item);\r
          }}\r
        >\r
          <img className="mm-photo" src={item.image} alt="" />\r
          <span className="mm-caption">\r
            <span className="mm-label">{item.label}</span>\r
            {item.title}\r
          </span>\r
          <span aria-hidden="true" className="mm-plus">\r
            +\r
          </span>\r
        </button>\r
      ))}\r
      <dialog\r
        ref={dialog}\r
        aria-labelledby={id}\r
        className="mm-panel"\r
        style={{ borderRadius: radius, '--mm-blur': blur + 'px' } as CSSProperties}\r
        onCancel={(e) => {\r
          e.preventDefault();\r
          transition(true);\r
        }}\r
        onClick={(e) => {\r
          if (e.target === e.currentTarget) transition(true);\r
        }}\r
      >\r
        {card && (\r
          <div>\r
            <img className="mm-hero" alt="" src={card.image} />\r
            <button type="button" aria-label="Close" className="mm-close" onClick={() => transition(true)}>\r
              ×\r
            </button>\r
            <div style={{ padding: '24px 28px 30px' }}>\r
              <span className="mm-label">{card.label}</span>\r
              <h2 id={id} style={{ fontSize: 32, lineHeight: 1.1, margin: '6px 0 12px' }}>\r
                {card.title}\r
              </h2>\r
              <div style={{ lineHeight: 1.6, fontSize: 16 }}>{card.description}</div>\r
            </div>\r
          </div>\r
        )}\r
      </dialog>\r
    </div>\r
  );\r
}\r
`;export{e as default};