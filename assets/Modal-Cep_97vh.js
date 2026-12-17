var e=`import { useEffect, useRef, useState, type ReactNode } from 'react';\r
export type ModalAction = { label: ReactNode; onClick?: () => void };\r
export type ModalVariant = 'solid' | 'outline' | 'ghost';\r
\r
export interface ModalProps {\r
  primaryAction?: ModalAction;\r
  secondaryAction?: ModalAction;\r
  primaryVariant?: ModalVariant;\r
  secondaryVariant?: ModalVariant;\r
  open?: boolean;\r
  onOpenChange?: (open: boolean) => void;\r
  trigger?: ReactNode;\r
  title?: string;\r
  children?: ReactNode;\r
\r
  theme?: 'light' | 'dark';\r
  accent?: string;\r
  className?: string;\r
}\r
export default function Modal({\r
  open,\r
  onOpenChange,\r
  primaryAction,\r
  secondaryAction,\r
  primaryVariant = 'solid',\r
  secondaryVariant = 'outline',\r
  trigger = 'Open dialog',\r
  title = 'Details',\r
  children,\r
  theme = 'dark',\r
  accent = '#72e6bd',\r
  className = '',\r
}: ModalProps) {\r
  const accentColor = 'var(--cg-accent, ' + accent + ')';\r
  function action(item: ModalAction | undefined, variant: ModalVariant) {\r
    if (!item) return null;\r
    const solid = variant === 'solid';\r
    return (\r
      <button\r
        type="button"\r
        onClick={() => item.onClick ? item.onClick() : change(false)}\r
        style={{\r
          cursor: 'pointer',\r
          font: 'inherit',\r
          borderRadius: 999,\r
          padding: '10px 18px',\r
          border: '1px solid ' + (variant === 'ghost' ? 'transparent' : accentColor),\r
          background: solid ? accentColor : 'transparent',\r
          color: solid ? 'var(--cg-on-accent, #101318)' : accentColor,\r
        }}\r
      >\r
        {item.label}\r
      </button>\r
    );\r
  }\r
  const [local, setLocal] = useState(false);\r
  const visible = open ?? local;\r
  const ref = useRef<HTMLDialogElement>(null);\r
  function change(next: boolean) {\r
    if (open === undefined) setLocal(next);\r
    onOpenChange?.(next);\r
  }\r
  useEffect(() => {\r
    const dialog = ref.current;\r
    if (!dialog || !visible) return;\r
    const previous = document.activeElement;\r
    dialog.showModal();\r
    return () => {\r
      dialog.close();\r
      if (previous instanceof HTMLElement) previous.focus();\r
    };\r
  }, [visible]);\r
  return (\r
    <>\r
      {trigger != null && (\r
        <button\r
          className="rounded-full px-5 py-3 text-black cursor-pointer"\r
          style={{ fontFamily: 'var(--cg-font-body, revert-layer)', background: 'var(--cg-accent, ' + accent + ')' }}\r
          type="button"\r
          aria-haspopup="dialog"\r
          onClick={() => change(true)}\r
        >\r
          {trigger}\r
        </button>\r
      )}\r
      <dialog\r
        ref={ref}\r
        aria-modal="true"\r
        aria-label={title}\r
        className={\r
          'm-auto w-[min(90vw,28rem)] max-h-[85dvh] overflow-auto rounded-2xl border p-6 backdrop:bg-black/60 ' +\r
          className\r
        }\r
        style={{ fontFamily: 'var(--cg-font-body, revert-layer)',\r
          background: theme === 'dark' ? 'var(--cg-card,#171a21)' : 'var(--cg-card,#fff)',\r
          color: theme === 'dark' ? 'var(--cg-fg,#fff)' : 'var(--cg-fg,#171a21)',\r
          borderColor: 'var(--cg-border, var(--cg-accent, ' + accent + '))',\r
        }}\r
        onCancel={(e) => {\r
          e.preventDefault();\r
          change(false);\r
        }}\r
        onClose={(e) => {\r
          if (!e.currentTarget.open && visible) change(false);\r
        }}\r
        onKeyDown={(e) => {\r
          if (e.key !== 'Tab') return;\r
          const nodes = Array.from(\r
            e.currentTarget.querySelectorAll<HTMLElement>(\r
              'a[href],button,input,textarea,select,[tabindex],[contenteditable]',\r
            ),\r
          ).filter((el) => el.tabIndex >= 0 && !el.matches(':disabled') && el.getClientRects().length);\r
          const first = nodes[0],\r
            last = nodes[nodes.length - 1];\r
          if (e.shiftKey && document.activeElement === first) {\r
            e.preventDefault();\r
            last?.focus();\r
          } else if (!e.shiftKey && document.activeElement === last) {\r
            e.preventDefault();\r
            first?.focus();\r
          }\r
        }}\r
      >\r
        <header className="flex justify-between items-center mb-4 text-xl [&>button]:cursor-pointer">\r
          <strong style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>{title}</strong>\r
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" aria-label="Close dialog" onClick={() => change(false)}>\r
            ×\r
          </button>\r
        </header>\r
        {children}\r
        {(primaryAction || secondaryAction) && (\r
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>\r
            {action(secondaryAction, secondaryVariant)}\r
            {action(primaryAction, primaryVariant)}\r
          </div>\r
        )}\r
      </dialog>\r
    </>\r
  );\r
}\r
`;export{e as default};