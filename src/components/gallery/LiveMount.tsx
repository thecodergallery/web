import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';

/** Mounts its children only while on screen, so a grid of live demos stays light. */
export function LiveMount({ children, className = '', ...rest }: { children: ReactNode; className?: string } & HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: '150px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} {...rest}>
      {on ? children : null}
    </div>
  );
}
