var e=`import { useRef } from 'react';
import './Dock.css';

/**
 * Dock — a macOS-style dock: icons swell smoothly as the cursor passes
 * over them, with labels on hover. Zero dependencies.
 *
 * items: [{ icon: <svg/>, label: 'Home', href: '#', onClick: fn }]
 */
/** @param {Record<string, any>} props */
export default function Dock({
  items = [],
  decoration = 'none',
  baseSize = 48, // px
  magnification = 78, // px at the cursor
  distance = 140, // px of influence
  id,
  className = '',
}) {
  const refs = useRef([]);

  const size = (d) => {
    if (d > distance) return baseSize;
    const t = Math.cos((d / distance) * (Math.PI / 2)); // 1 at cursor → 0 at edge
    return baseSize + (magnification - baseSize) * t;
  };

  const onMove = (e) => {
    refs.current.forEach((el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const s = size(Math.abs(e.clientX - (r.left + r.width / 2)));
      el.style.width = el.style.height = \`\${s}px\`;
    });
  };

  const onLeave = () => {
    refs.current.forEach((el) => {
      if (el) el.style.width = el.style.height = \`\${baseSize}px\`;
    });
  };

  return (
    <nav id={id}
      data-mech="dock"
      className={\`dock \${className}\`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        background: 'var(--cg-bg, #0b0b0c)',
        '--cg-decoration': decoration === 'none' ? 'none' : undefined,
        '--dock-base': \`\${baseSize}px\`,
      }}
    >
      {items.map((item, i) => {
        const Tag = item.href ? 'a' : 'button';
        return (
          <Tag
            key={item.label || i}
            ref={(el) => (refs.current[i] = el)}
            className="dock__item"
            href={item.href}
            onClick={item.onClick}
            aria-label={item.label}
          >
            <span className="dock__icon">{item.icon}</span>
            {item.label && (
              <span data-m="cap" className="dock__label">
                {item.label}
              </span>
            )}
          </Tag>
        );
      })}
    </nav>
  );
}
`;export{e as default};