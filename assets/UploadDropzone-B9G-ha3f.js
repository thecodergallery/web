var e=`import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type DragEvent } from 'react';
import './UploadDropzone.css';

export type UploadStatus = 'queued' | 'uploading' | 'done' | 'error' | 'canceled' | 'invalid';

/** What onUpload gets besides the file. */
export interface UploadContext {
  /** Report progress from 0 to 100. */
  onProgress: (percent: number) => void;
  /** Aborted when the person cancels or removes the file, or the component unmounts. */
  signal: AbortSignal;
}

/** One row in the file list. */
export interface UploadItem {
  id: string;
  file: File;
  status: UploadStatus;
  /** 0 to 100. */
  progress: number;
  /** Readable reason for invalid and error rows. */
  error?: string | undefined;
  /** Object URL of the image preview, revoked when the row goes. */
  preview?: string | undefined;
}

/**
 * UploadDropzone — a mint-green drop area with a file list. Drop files or
 * press it to browse; each file gets a thumbnail (images), its size, a
 * progress bar and cancel, retry and remove buttons. Checks accept, size and
 * count with readable errors, and announces every change politely. Without
 * onUpload it runs a sample upload that never leaves the browser.
 */
export interface UploadDropzoneProps {
  radius?: number;
  zoneHeight?: number;
  /** Same syntax as the input's accept attribute, e.g. 'image/*,.pdf'. Empty accepts anything. */
  accept?: string;
  /** Largest file in bytes. 0 means no limit. */
  maxSize?: number;
  /** Most files kept at once (rejected rows do not count). */
  maxFiles?: number;
  multiple?: boolean;
  /** Uploads one file. Resolve when done, reject (throw an Error) to show its message. Without it a sample upload runs. */
  onUpload?: (file: File, context: UploadContext) => Promise<unknown>;
  /** Called with every accepted file whenever the list changes. */
  onFilesChange?: (files: File[]) => void;
  /** Big line inside the drop area. */
  title?: string;
  /** Line under it. Defaults to the rules (types, size, count). */
  hint?: string;
  /** Accessible name of the file list. */
  listLabel?: string;
  disabled?: boolean;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const svg = (d: string, size = 18) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const ICON_UP = 'M12 16V5m0 0-4.5 4.5M12 5l4.5 4.5M5 15v2.5A1.5 1.5 0 0 0 6.5 19h11a1.5 1.5 0 0 0 1.5-1.5V15';
const ICON_X = 'M6 6l12 12M18 6 6 18';
const ICON_STOP = 'M8 8h8v8H8z';
const ICON_RETRY = 'M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5';
const ICON_OK = 'M5 12.5 10 17l9-10';

function formatBytes(n: number): string {
  if (n < 1024) return n + ' B';
  if (n < 1024 * 1024) return (n / 1024).toFixed(n < 10 * 1024 ? 1 : 0) + ' KB';
  if (n < 1024 * 1024 * 1024) return (n / (1024 * 1024)).toFixed(1).replace(/\\.0$/, '') + ' MB';
  return (n / (1024 * 1024 * 1024)).toFixed(1).replace(/\\.0$/, '') + ' GB';
}

function accepts(file: File, accept: string): boolean {
  const rules = accept.split(',').map((r) => r.trim().toLowerCase()).filter(Boolean);
  if (!rules.length) return true;
  const name = file.name.toLowerCase();
  const type = (file.type || '').toLowerCase();
  return rules.some((r) => (r.startsWith('.') ? name.endsWith(r) : r.endsWith('/*') ? type.startsWith(r.slice(0, -1)) : type === r));
}

/** Plain words for the accept rules, e.g. 'images, PDF'. */
function describeAccept(accept: string): string {
  return accept
    .split(',')
    .map((r) => r.trim())
    .filter(Boolean)
    .map((r) => (r.endsWith('/*') ? r.slice(0, -2) + ' files' : r.startsWith('.') ? r.slice(1).toUpperCase() : (r.split('/')[1] ?? r).toUpperCase()))
    .join(', ');
}

const extOf = (name: string) => {
  const dot = name.lastIndexOf('.');
  return dot > 0 && dot > name.length - 7 ? name.slice(dot + 1).toUpperCase() : 'FILE';
};
const plural = (n: number, word: string) => n + ' ' + word + (n === 1 ? '' : 's');

/** Sample upload: fakes progress with timers, nothing leaves the browser. Files named with "fail" fail. */
function sampleUpload(file: File, { onProgress, signal }: UploadContext): Promise<void> {
  return new Promise((resolve, reject) => {
    let pct = 0;
    let timer = 0;
    const fail = /fail/i.test(file.name);
    const stop = () => {
      window.clearTimeout(timer);
      signal.removeEventListener('abort', onAbort);
    };
    const onAbort = () => {
      stop();
      reject(new DOMException('Upload canceled', 'AbortError'));
    };
    const tick = () => {
      pct = Math.min(100, pct + 7 + Math.random() * 16);
      onProgress(pct);
      if (fail && pct > 50) {
        stop();
        reject(new Error('The sample server turned this file down'));
      } else if (pct >= 100) {
        stop();
        resolve();
      } else timer = window.setTimeout(tick, 140 + Math.random() * 180);
    };
    if (signal.aborted) return onAbort();
    signal.addEventListener('abort', onAbort);
    timer = window.setTimeout(tick, 180);
  });
}

export default function UploadDropzone({
  radius = 16,
  zoneHeight = 200,
  accept = 'image/*,.pdf',
  maxSize = 5 * 1024 * 1024,
  maxFiles = 6,
  multiple = true,
  onUpload,
  onFilesChange,
  title = 'Drop files here or browse',
  hint,
  listLabel = 'Files',
  disabled = false,
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  id: anchor,
  className = '',
}: UploadDropzoneProps) {
  const uid = useId();
  const [items, setItems] = useState<UploadItem[]>([]);
  const [dragging, setDragging] = useState(false);
  const [message, setMessage] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const zoneButtonRef = useRef<HTMLButtonElement>(null);
  const urls = useRef(new Map<string, string>());
  /** Previews of removed rows, freed after the row's image has left the page. */
  const stale = useRef<string[]>([]);
  const controllers = useRef(new Map<string, AbortController>());
  const lastPct = useRef(new Map<string, number>());
  const rowButtons = useRef(new Map<string, HTMLButtonElement>());
  const depth = useRef(0);
  const seq = useRef(0);
  const focusAfter = useRef<string | null>(null);
  const itemsRef = useRef(items);
  const upload = useRef(onUpload);
  const filesChange = useRef(onFilesChange);
  useLayoutEffect(() => {
    upload.current = onUpload;
    filesChange.current = onFilesChange;
    itemsRef.current = items;
  });

  // Unmount: stop every upload (sample timers stop with them) and free every preview.
  useEffect(() => {
    const u = urls.current;
    const c = controllers.current;
    return () => {
      c.forEach((ctrl) => ctrl.abort());
      c.clear();
      u.forEach((url) => URL.revokeObjectURL(url));
      u.clear();
      stale.current.forEach((url) => URL.revokeObjectURL(url));
      stale.current = [];
    };
  }, []);

  // Free removed previews once the render without their image is on the page.
  useEffect(() => {
    if (stale.current.length === 0) return;
    stale.current.forEach((url) => URL.revokeObjectURL(url));
    stale.current = [];
  });

  // Tell the parent about accepted files, only when the set of files changes.
  const keptKey = items.filter((i) => i.status !== 'invalid').map((i) => i.id).join(',');
  const reported = useRef('');
  useEffect(() => {
    if (reported.current === keptKey) return;
    reported.current = keptKey;
    filesChange.current?.(itemsRef.current.filter((i) => i.status !== 'invalid').map((i) => i.file));
  }, [keptKey]);

  // After a row is removed, put focus on a neighbour (or the drop area).
  useEffect(() => {
    const target = focusAfter.current;
    if (target === null) return;
    focusAfter.current = null;
    (rowButtons.current.get(target) ?? zoneButtonRef.current)?.focus();
  }, [items]);

  const say = (text: string) => setMessage((m) => (m === text ? text + '\xA0' : text));
  const patch = (id: string, next: Partial<UploadItem>) => setItems((list) => list.map((it) => (it.id === id ? { ...it, ...next } : it)));

  const start = (id: string, file: File) => {
    controllers.current.get(id)?.abort();
    const ctrl = new AbortController();
    controllers.current.set(id, ctrl);
    lastPct.current.set(id, 0);
    patch(id, { status: 'uploading', progress: 0, error: undefined });
    const onProgress = (value: number) => {
      if (ctrl.signal.aborted) return;
      const p = Math.max(0, Math.min(100, Math.round(Number.isFinite(value) ? value : 0)));
      if (lastPct.current.get(id) === p) return;
      lastPct.current.set(id, p);
      patch(id, { progress: p });
    };
    const run = upload.current ?? sampleUpload;
    Promise.resolve()
      .then(() => run(file, { onProgress, signal: ctrl.signal }))
      .then(
        () => {
          if (ctrl.signal.aborted) return;
          controllers.current.delete(id);
          patch(id, { status: 'done', progress: 100 });
          say(file.name + ' uploaded.');
        },
        (err: unknown) => {
          if (ctrl.signal.aborted) return;
          controllers.current.delete(id);
          const reason = err instanceof Error && err.message ? err.message : 'Upload failed';
          patch(id, { status: 'error', error: reason });
          say(file.name + ' failed: ' + reason + '.');
        },
      );
  };

  const addFiles = (incoming: File[]) => {
    if (disabled || !incoming.length) return;
    const list = multiple ? incoming : incoming.slice(0, 1);
    let kept = multiple ? itemsRef.current.filter((i) => i.status !== 'invalid').length : 0;
    const added: UploadItem[] = [];
    const rejected: string[] = [];
    for (const file of list) {
      const id = uid + '-f' + seq.current++;
      let error: string | undefined;
      if (!accepts(file, accept)) error = 'This file type is not accepted. Use ' + describeAccept(accept) + '.';
      else if (maxSize > 0 && file.size > maxSize) error = 'Too large: ' + formatBytes(file.size) + '. The limit is ' + formatBytes(maxSize) + '.';
      else if (maxFiles > 0 && kept >= maxFiles) error = 'Not added: the limit is ' + plural(maxFiles, 'file') + '.';
      if (error) {
        added.push({ id, file, status: 'invalid', progress: 0, error });
        rejected.push(file.name);
        continue;
      }
      kept++;
      let preview: string | undefined;
      if (file.type.startsWith('image/')) {
        preview = URL.createObjectURL(file);
        urls.current.set(id, preview);
      }
      added.push({ id, file, status: 'queued', progress: 0, preview });
    }
    if (!multiple) {
      // A single-file dropzone replaces what it had.
      for (const old of itemsRef.current) drop(old.id);
      setItems(added);
    } else setItems((prev) => [...prev, ...added]);
    for (const it of added) if (it.status === 'queued') start(it.id, it.file);
    const ok = added.length - rejected.length;
    say(
      (ok ? plural(ok, 'file') + ' added. ' : '') +
        (rejected.length ? plural(rejected.length, 'file') + ' not added: ' + rejected.join(', ') + '. See the list for why.' : ''),
    );
  };

  /** Stops the upload and frees the preview of one row. */
  const drop = (id: string) => {
    controllers.current.get(id)?.abort();
    controllers.current.delete(id);
    lastPct.current.delete(id);
    const url = urls.current.get(id);
    if (url) {
      stale.current.push(url);
      urls.current.delete(id);
    }
  };

  const remove = (it: UploadItem) => {
    const list = itemsRef.current;
    const at = list.findIndex((x) => x.id === it.id);
    const next = list[at + 1] ?? list[at - 1];
    focusAfter.current = next ? next.id : '';
    drop(it.id);
    setItems((prev) => prev.filter((x) => x.id !== it.id));
    say(it.file.name + ' removed.');
  };

  const cancel = (it: UploadItem) => {
    // Stop the upload but keep the preview: the row stays on screen.
    controllers.current.get(it.id)?.abort();
    controllers.current.delete(it.id);
    lastPct.current.delete(it.id);
    patch(it.id, { status: 'canceled' });
    say('Upload of ' + it.file.name + ' canceled.');
  };

  const onDrag = (e: DragEvent<HTMLDivElement>) => {
    if (disabled || !Array.from(e.dataTransfer.types).includes('Files')) return;
    e.preventDefault();
    if (e.type === 'dragenter') depth.current++;
    if (e.type === 'dragleave') depth.current = Math.max(0, depth.current - 1);
    if (e.type === 'dragover') {
      e.dataTransfer.dropEffect = 'copy';
      if (!depth.current) depth.current = 1;
    }
    setDragging(depth.current > 0);
  };
  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    depth.current = 0;
    setDragging(false);
    if (disabled) return;
    addFiles(Array.from(e.dataTransfer.files));
  };

  const rules = hint ?? [accept ? describeAccept(accept) : 'Any file', maxSize > 0 ? 'up to ' + formatBytes(maxSize) + ' each' : '', multiple && maxFiles > 0 ? 'max ' + plural(maxFiles, 'file') : ''].filter(Boolean).join(' · ');
  const hintId = uid + '-hint';
  const demo = !onUpload;
  const vars = { '--drop-radius': Math.max(0, radius) + 'px', '--drop-height': Math.max(100, zoneHeight) + 'px', '--drop-accent-prop': accent } as CSSProperties;

  const statusText = (it: UploadItem) =>
    it.status === 'uploading' ? it.progress + '%' : it.status === 'queued' ? 'Waiting' : it.status === 'done' ? 'Uploaded' : it.status === 'canceled' ? 'Canceled' : (it.error ?? 'Failed');

  return (
    <div id={anchor} data-mech="upload-dropzone" className={'cg-drop ' + className} data-theme={theme} data-decoration={decoration} style={vars}>
      <div className="cg-drop__zone" data-dragging={dragging || undefined} data-disabled={disabled || undefined} onDragEnter={onDrag} onDragOver={onDrag} onDragLeave={onDrag} onDrop={onDrop}>
        <input
          ref={inputRef}
          className="cg-drop__input"
          type="file"
          accept={accept || undefined}
          multiple={multiple}
          disabled={disabled}
          tabIndex={-1}
          aria-hidden="true"
          onChange={(e) => {
            addFiles(Array.from(e.target.files ?? []));
            e.target.value = '';
          }}
        />
        <button data-m="well pane" ref={zoneButtonRef} type="button" className="cg-drop__button" disabled={disabled} aria-describedby={hintId} onClick={() => inputRef.current?.click()}>
          <span data-m="cap" className="cg-drop__badge" aria-hidden="true">
            {svg(ICON_UP, 24)}
          </span>
          <span className="cg-drop__title">{dragging ? 'Release to add' : title}</span>
          <span id={hintId} className="cg-drop__hint">
            {rules}
          </span>
        </button>
      </div>
      {demo && (
        <p data-m="note" className="cg-drop__demo">
          <span className="cg-drop__dot" aria-hidden="true" />
          Demo upload: progress is simulated and files stay in your browser.
        </p>
      )}
      {items.length > 0 && (
        <ul className="cg-drop__list" aria-label={listLabel}>
          {items.map((it) => {
            const statusId = it.id + '-status';
            const busy = it.status === 'uploading' || it.status === 'queued';
            const style = { '--drop-p': it.progress } as CSSProperties;
            return (
              <li data-m="drop pane" key={it.id} className="cg-drop__row" data-status={it.status}>
                <span className="cg-drop__thumb" aria-hidden="true">
                  {it.preview ? <img src={it.preview} alt="" decoding="async" className="cg-drop__img" /> : <span className="cg-drop__ext">{extOf(it.file.name)}</span>}
                  {it.status === 'done' && <span className="cg-drop__check">{svg(ICON_OK, 14)}</span>}
                </span>
                <span className="cg-drop__info">
                  <span className="cg-drop__name" title={it.file.name}>
                    {it.file.name}
                  </span>
                  <span className="cg-drop__meta">
                    <span className="cg-drop__size">{formatBytes(it.file.size)}</span>
                    <span id={statusId} className="cg-drop__status">
                      {statusText(it)}
                    </span>
                  </span>
                  {it.status !== 'invalid' && (
                    <span data-m="gauge"
                      className="cg-drop__bar"
                      style={style}
                      role="progressbar"
                      aria-label={'Upload of ' + it.file.name}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={it.progress}
                      aria-valuetext={statusText(it)}
                    >
                      <span className="cg-drop__fill" />
                    </span>
                  )}
                </span>
                <span className="cg-drop__actions">
                  {(it.status === 'error' || it.status === 'canceled') && (
                    <button data-m="key" type="button" className="cg-drop__act" aria-label={'Retry ' + it.file.name} onClick={(e) => {
                      const row = e.currentTarget.closest('li');
                      start(it.id, it.file);
                      // Retry turns into Cancel: stay on it.
                      window.setTimeout(() => {
                        if (document.activeElement === document.body) row?.querySelector<HTMLElement>('button')?.focus({ preventScroll: true });
                      }, 60);
                    }}>
                      {svg(ICON_RETRY)}
                    </button>
                  )}
                  {busy ? (
                    <button data-m="key"
                      type="button"
                      className="cg-drop__act"
                      aria-label={'Cancel upload of ' + it.file.name}
                      aria-describedby={statusId}
                      ref={(el) => {
                        if (el) rowButtons.current.set(it.id, el);
                        else rowButtons.current.delete(it.id);
                      }}
                      onClick={() => cancel(it)}
                    >
                      {svg(ICON_STOP)}
                    </button>
                  ) : (
                    <button data-m="key"
                      type="button"
                      className="cg-drop__act"
                      aria-label={'Remove ' + it.file.name}
                      aria-describedby={statusId}
                      ref={(el) => {
                        if (el) rowButtons.current.set(it.id, el);
                        else rowButtons.current.delete(it.id);
                      }}
                      onClick={() => remove(it)}
                    >
                      {svg(ICON_X)}
                    </button>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      )}
      <div className="cg-drop__sr" role="status" aria-live="polite">
        {message}
      </div>
    </div>
  );
}
`;export{e as default};