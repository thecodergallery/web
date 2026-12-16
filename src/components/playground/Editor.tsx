import { useEffect, useRef } from 'react';
import { EditorState, Prec } from '@codemirror/state';
import { EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter, drawSelection } from '@codemirror/view';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { bracketMatching, indentOnInput } from '@codemirror/language';
import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete';
import { javascript } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';

interface Props {
  value: string;
  language: 'javascript' | 'typescript' | 'react';
  onChange: (code: string) => void;
  onRun: () => void;
}

export default function Editor({ value, language, onChange, onRun }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView | null>(null);
  const cb = useRef({ onChange, onRun });
  useEffect(() => {
    cb.current = { onChange, onRun };
  }, [onChange, onRun]);

  useEffect(() => {
    const state = EditorState.create({
      doc: value,
      extensions: [
        lineNumbers(),
        highlightActiveLineGutter(),
        highlightActiveLine(),
        drawSelection(),
        history(),
        indentOnInput(),
        bracketMatching(),
        closeBrackets(),
        javascript({ jsx: language === 'react', typescript: language === 'typescript' }),
        oneDark,
        // Re-tint One Dark to the gallery's warm stage colours.
        EditorView.theme(
          {
            '&': { backgroundColor: '#121210', color: '#CFCBC2' },
            '.cm-gutters': { backgroundColor: '#121210', color: '#5A5852', border: 'none' },
            '.cm-activeLine': { backgroundColor: 'rgb(236 232 223 / .04)' },
            '.cm-activeLineGutter': { backgroundColor: 'rgb(236 232 223 / .04)', color: '#A29E94' },
            '&.cm-focused .cm-selectionBackground, .cm-selectionBackground, ::selection': { backgroundColor: 'rgb(179 199 166 / .22) !important' },
            '.cm-cursor': { borderLeftColor: '#ECE8DF' },
          },
          { dark: true },
        ),
        keymap.of([
          { key: 'Mod-Enter', run: () => (cb.current.onRun(), true) },
          ...closeBracketsKeymap,
          ...defaultKeymap,
          ...historyKeymap,
          indentWithTab,
        ]),
        EditorView.updateListener.of((u) => {
          if (u.docChanged) cb.current.onChange(u.state.doc.toString());
        }),
        Prec.highest(EditorView.theme({
          '&': { height: '100%', fontSize: '13.5px', backgroundColor: '#121210' },
          '.cm-scroller': { fontFamily: "'Geist Mono', ui-monospace, monospace", lineHeight: '1.7' },
          '.cm-gutters': { backgroundColor: '#121210', border: 'none' },
          '.cm-activeLine, .cm-activeLineGutter': { backgroundColor: 'rgb(255 255 255 / 0.04)' },
        }, { dark: true })),
      ],
    });
    view.current = new EditorView({ state, parent: host.current! });
    return () => view.current?.destroy();
    // The editor is recreated when the language changes (the page keys it by language).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Replace the document when the value changes from outside (reset, template switch).
  useEffect(() => {
    const v = view.current;
    if (v && v.state.doc.toString() !== value) {
      v.dispatch({ changes: { from: 0, to: v.state.doc.length, insert: value } });
    }
  }, [value]);

  return <div ref={host} className="h-full overflow-hidden" />;
}
