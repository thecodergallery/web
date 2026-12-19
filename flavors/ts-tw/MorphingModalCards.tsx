import { useEffect, useId, type CSSProperties, useRef, useState, type ReactNode } from 'react';

export interface ModalCard {
  title: string;
  image: string;
  label: string;
  description: ReactNode;
}
export interface MorphingModalCardsProps {
  items?: ModalCard[];
  radius?: number;
  blur?: number;
  duration?: number;
  className?: string;
}
const prints = [
  {
    title: 'Last light',
    label: 'Mount Fuji',
    image: 'https://codergallery.com/prints/fuji.svg',
    description:
      'The last strip of sunlight catches the summit. Below the snow line, the mountain has already turned blue.',
  },
  {
    title: 'Salt air',
    label: 'The coast',
    image: 'https://codergallery.com/prints/coast.svg',
    description:
      'From the cliff path, the surf looks like a thin white thread. Down on the rocks, it’s loud enough to drown out every other sound.',
  },
  {
    title: 'Wind lines',
    label: 'The dunes',
    image: 'https://codergallery.com/prints/dunes.svg',
    description:
      'A night of wind has erased yesterday’s footprints. A fresh set of ripples runs all the way to the ridge.',
  },
];

export default function MorphingModalCards({
  items = prints,
  radius = 22,
  blur = 10,
  duration = 460,
  className = '',
}: MorphingModalCardsProps) {
  const [card, setCard] = useState<ModalCard | null>(null);
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const motion = useRef<Animation | null>(null);
  function transition(reverse = false) {
    const panel = dialog.current!,
      from = trigger.current!;
    if (reverse && motion.current?.playState === 'running') {
      motion.current.playbackRate = -Math.abs(motion.current.playbackRate);
      return;
    }
    const a = from.getBoundingClientRect(),
      b = panel.getBoundingClientRect();
    const transform =
      'translate(' +
      (a.left - b.left) +
      'px,' +
      (a.top - b.top) +
      'px) scale(' +
      a.width / b.width +
      ',' +
      a.height / b.height +
      ')';
    const anim = panel.animate(
      [
        { transform, opacity: 0.6 },
        { transform: 'none', opacity: 1 },
      ],
      {
        duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : duration,
        easing: 'linear(0, .34 10%, .75 23%, .97 38%, 1.025 53%, 1 80%, 1)',
        direction: reverse ? 'reverse' : 'normal',
      },
    );
    motion.current = anim;
    anim.onfinish = () => {
      if (reverse || anim.playbackRate < 0) {
        panel.close();
        setCard(null);
      }
      motion.current = null;
    };
  }
  useEffect(() => {
    const panel = dialog.current;
    if (!card || !panel || panel.open) return;
    panel.showModal();
    transition();
  }, [card]);
  useEffect(() => {
    if (!card) return;
    const root = document.documentElement,
      old = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = old;
    };
  }, [card]);
  return (
    <div
      className={
        'grid grid-cols-[repeat(auto-fit,minmax(min(100%,170px),1fr))] gap-[14px] w-full max-w-[840px] m-auto ' +
        className
      }
    >
      {items.map((item, i) => (
        <button
          key={i}
          type="button"
          className="relative isolate overflow-hidden aspect-[4/5] bg-[#182332] border-0 p-0 cursor-pointer text-white text-left group"
          style={{ borderRadius: radius }}
          aria-haspopup="dialog"
          onClick={(e) => {
            trigger.current = e.currentTarget;
            setCard(item);
          }}
        >
          <img
            className="absolute inset-0 w-full h-full object-cover motion-safe:transition-transform duration-500 motion-safe:group-hover:scale-105"
            src={item.image}
            alt=""
          />
          <span className="absolute inset-x-0 bottom-0 px-[18px] pt-[75px] pb-5 bg-[linear-gradient(transparent,#080f19ed)] text-2xl font-semibold leading-tight tracking-tight">
            <span className="block uppercase font-mono font-semibold text-[11px] leading-[2] tracking-[.15em]">
              {item.label}
            </span>
            {item.title}
          </span>
          <span
            aria-hidden="true"
            className="absolute right-[14px] top-[14px] grid place-items-center rounded-full size-[38px] text-white bg-[#10182299] border border-solid border-white/40 text-2xl leading-none cursor-pointer p-0"
          >
            +
          </span>
        </button>
      ))}
      <dialog
        ref={dialog}
        aria-labelledby={id}
        className="fixed inset-0 m-auto w-[min(92vw,490px)] max-h-[90dvh] overflow-auto overscroll-contain origin-top-left border-0 p-0 bg-[#fffaf1] text-[#182332] text-left backdrop:bg-black/60 backdrop:[backdrop-filter:blur(var(--mm-blur))]"
        style={{ borderRadius: radius, '--mm-blur': blur + 'px' } as CSSProperties}
        onCancel={(e) => {
          e.preventDefault();
          transition(true);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) transition(true);
        }}
      >
        {card && (
          <div>
            <img className="block w-full h-[min(45dvh,360px)] object-cover" alt="" src={card.image} />
            <button
              type="button"
              aria-label="Close"
              className="absolute right-[14px] top-[14px] grid place-items-center rounded-full size-[38px] text-white bg-[#10182299] border border-solid border-white/40 text-2xl leading-none cursor-pointer p-0"
              onClick={() => transition(true)}
            >
              ×
            </button>
            <div style={{ padding: '24px 28px 30px' }}>
              <span className="block uppercase font-mono font-semibold text-[11px] leading-[2] tracking-[.15em]">
                {card.label}
              </span>
              <h2 id={id} style={{ fontSize: 32, lineHeight: 1.1, margin: '6px 0 12px' }}>
                {card.title}
              </h2>
              <div style={{ lineHeight: 1.6, fontSize: 16 }}>{card.description}</div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
