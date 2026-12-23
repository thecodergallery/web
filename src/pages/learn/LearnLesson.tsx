import { useEffect, useMemo, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Play } from 'lucide-react';
import { flatLessons, getCourseIndex, lessonDescription, playgroundLink, setLessonDone, useCourse, useProgress, type CourseIndex } from '@/lib/learn';
import { renderMarkdown } from '@/lib/markdown';
import { useSeo } from '@/lib/useSeo';
import { CodeView } from '@/components/learn/CodeView';
import { Quiz } from '@/components/learn/Quiz';
import NotFound from '@/pages/NotFound';

function LessonNav({ course, current, done }: { course: CourseIndex; current: string; done: string[] }) {
  return (
    <nav aria-label={`${course.title} lessons`} className="space-y-5 text-[14px]">
      {course.modules.map((m) => (
        <div key={m.id}>
          <div className="mb-2 px-3 font-medium">{m.title}</div>
          <ul>
            {m.lessons.map((l) => {
              const active = l.slug === current;
              return (
                <li key={l.slug}>
                  <Link
                    to={`/learn/${course.slug}/${l.slug}`}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center gap-2.5 rounded-full px-3 py-1.5 transition ${active ? 'bg-[color:var(--h-sunk)] text-[color:var(--h-ink)]' : 'muted hover:text-[color:var(--h-ink)]'}`}
                  >
                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${done.includes(l.slug) ? 'bg-[color:var(--h-accent)]' : 'bg-[color:var(--h-line-2)]'}`} />
                    <span className="truncate">{l.title}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export default function LearnLesson() {
  const { course: courseSlug, lesson: lessonSlug } = useParams();
  const index = getCourseIndex(courseSlug);
  const course = useCourse(index?.slug);
  const done = useProgress(courseSlug ?? '');
  const all = index ? flatLessons(index) : [];
  const pos = all.findIndex((l) => l.slug === lessonSlug);
  const meta = all[pos];
  const lesson = course?.modules.flatMap((m) => m.lessons).find((l) => l.slug === lessonSlug);
  const html = useMemo(() => (lesson ? renderMarkdown(lesson.content) : ''), [lesson]);
  const play = useMemo(() => (lesson ? playgroundLink(lesson) : null), [lesson]);

  useSeo(
    meta && index ? `${meta.title}: ${index.title} lesson ${pos + 1} | CoderGallery` : 'Not found | CoderGallery',
    lesson ? lessonDescription(lesson.content) : meta ? `${meta.title}, a free ${index?.title} lesson on CoderGallery.` : '',
    `/learn/${courseSlug}/${lessonSlug}`,
  );

  const side = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // keep the current lesson visible in the sidebar
    const box = side.current;
    const el = box?.querySelector<HTMLElement>('[aria-current="page"]');
    if (box && el) box.scrollTop = el.offsetTop - box.clientHeight / 3;
  }, [lessonSlug]);

  if (!index || !meta) return <NotFound />;
  const prev = all[pos - 1];
  const next = all[pos + 1];
  const isDone = done.includes(meta.slug);
  const ts = index.lang === 'ts';

  return (
    <div className="container pg ls">
      <div className="ls-bar" aria-hidden="true" />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div ref={side} className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-8 pr-2">
            <Link to={`/learn/${index.slug}`} className="h-link mb-6 text-sm">
              <ArrowLeft size={15} className="h-arrow" /> {index.title}
            </Link>
            <LessonNav course={index} current={meta.slug} done={done} />
          </div>
        </aside>

        <article className="mx-auto w-full max-w-3xl">
          <details className="panel-h mb-8 p-4 lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium">
              {index.title} · lesson {pos + 1} of {all.length} <ChevronDown size={16} />
            </summary>
            <div className="mt-4 max-h-[60vh] overflow-y-auto">
              <LessonNav course={index} current={meta.slug} done={done} />
            </div>
          </details>

          <p className="muted text-[15px]">{meta.module}, lesson {pos + 1} of {all.length}</p>
          <h1 className="hm-title ls-title mt-3">{meta.title}</h1>

          {!lesson ? (
            <div className="mt-10 space-y-3" aria-busy="true">
              {[90, 75, 85, 60].map((w) => (
                <div key={w} className="h-4 animate-pulse rounded bg-raised" style={{ width: `${w}%` }} />
              ))}
            </div>
          ) : (
            <>
              <div className="lesson-prose prose mt-8 max-w-none" dangerouslySetInnerHTML={{ __html: html }} />

              {lesson.code && (
                <div className="mt-10">
                  <CodeView
                    code={lesson.code}
                    ts={ts}
                    label="Example"
                    actions={
                      play && (
                        <Link to={play} className="ls-run">
                          <Play size={13} /> Open in playground
                        </Link>
                      )
                    }
                  />
                </div>
              )}
              {lesson.output && (
                <div className="code-card mt-3">
                  <div className="code-card-bar"><span>Output</span></div>
                  <pre className="code-block overflow-auto whitespace-pre-wrap p-5 !text-[#B3C7A6]">{lesson.output}</pre>
                </div>
              )}

              <Quiz key={meta.slug} questions={lesson.quiz} ts={ts} />
            </>
          )}

          <div className="rule-2 mt-14 flex flex-col gap-4 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <button
              onClick={() => setLessonDone(index.slug, meta.slug, !isDone)}
              className={isDone ? 'alt-action' : 'main-action'}
              aria-pressed={isDone}
            >
              <Check size={16} /> {isDone ? 'Completed' : 'Mark as complete'}
            </button>
            <div className="flex gap-2">
              {prev && (
                <Link to={`/learn/${index.slug}/${prev.slug}`} className="alt-action" title={prev.title}>
                  <ArrowLeft size={16} /> Previous
                </Link>
              )}
            </div>
          </div>
          <Link
            to={next ? `/learn/${index.slug}/${next.slug}` : '/learn'}
            onClick={() => setLessonDone(index.slug, meta.slug, true)}
            className="ls-next"
          >
            <span>{next ? 'Next lesson' : 'Last lesson done'}</span>
            <strong>{next ? next.title : 'Finish the course'}</strong>
            <i aria-hidden="true"><ArrowRight size={22} /></i>
          </Link>
        </article>
      </div>
    </div>
  );
}
