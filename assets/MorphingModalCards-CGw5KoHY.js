var e=`import { useEffect, useId, type CSSProperties, useRef, useState, type ReactNode } from 'react';\r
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
    <div\r
      className={\r
        'grid grid-cols-[repeat(auto-fit,minmax(min(100%,170px),1fr))] gap-[14px] w-full max-w-[840px] m-auto ' +\r
        className\r
      }\r
    >\r
      {items.map((item, i) => (\r
        <button\r
          key={i}\r
          type="button"\r
          className="relative isolate overflow-hidden aspect-[4/5] bg-[#182332] border-0 p-0 cursor-pointer text-white text-left group"\r
          style={{ borderRadius: radius }}\r
          aria-haspopup="dialog"\r
          onClick={(e) => {\r
            trigger.current = e.currentTarget;\r
            setCard(item);\r
          }}\r
        >\r
          <img\r
            className="absolute inset-0 w-full h-full object-cover motion-safe:transition-transform duration-500 motion-safe:group-hover:scale-105"\r
            src={item.image}\r
            alt=""\r
          />\r
          <span className="absolute inset-x-0 bottom-0 px-[18px] pt-[75px] pb-5 bg-[linear-gradient(transparent,#080f19ed)] text-2xl font-semibold leading-tight tracking-tight">\r
            <span className="block uppercase font-mono font-semibold text-[11px] leading-[2] tracking-[.15em]">\r
              {item.label}\r
            </span>\r
            {item.title}\r
          </span>\r
          <span\r
            aria-hidden="true"\r
            className="absolute right-[14px] top-[14px] grid place-items-center rounded-full size-[38px] text-white bg-[#10182299] border border-solid border-white/40 text-2xl leading-none cursor-pointer p-0"\r
          >\r
            +\r
          </span>\r
        </button>\r
      ))}\r
      <dialog\r
        ref={dialog}\r
        aria-labelledby={id}\r
        className="fixed inset-0 m-auto w-[min(92vw,490px)] max-h-[90dvh] overflow-auto overscroll-contain origin-top-left border-0 p-0 bg-[#fffaf1] text-[#182332] text-left backdrop:bg-black/60 backdrop:[backdrop-filter:blur(var(--mm-blur))]"\r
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
            <img className="block w-full h-[min(45dvh,360px)] object-cover" alt="" src={card.image} />\r
            <button\r
              type="button"\r
              aria-label="Close"\r
              className="absolute right-[14px] top-[14px] grid place-items-center rounded-full size-[38px] text-white bg-[#10182299] border border-solid border-white/40 text-2xl leading-none cursor-pointer p-0"\r
              onClick={() => transition(true)}\r
            >\r
              ×\r
            </button>\r
            <div style={{ padding: '24px 28px 30px' }}>\r
              <span className="block uppercase font-mono font-semibold text-[11px] leading-[2] tracking-[.15em]">\r
                {card.label}\r
              </span>\r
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