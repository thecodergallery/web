import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { flatLessons, getCourseIndex, lessonCount, useProgress } from '@/lib/learn';
import { useSeo } from '@/lib/useSeo';
import NotFound from '@/pages/NotFound';

export default function LearnCourse() {
  const { course: slug } = useParams();
  const course = getCourseIndex(slug);
  const done = useProgress(slug ?? '');
  useSeo(
    course ? `Learn ${course.title}: ${lessonCount(course)} free lessons | CoderGallery` : 'Not found | CoderGallery',
    course ? `${course.description} ${lessonCount(course)} free lessons with runnable code. No sign-up.` : '',
    `/learn/${slug}`,
  );
  if (!course) return <NotFound />;
  const lessons = flatLessons(course);
  const next = lessons.find((l) => !done.includes(l.slug)) ?? lessons[0];
  const starts = course.modules.map((_, i) => course.modules.slice(0, i).reduce((s, m) => s + m.lessons.length, 0));

  return (
    <div className="container max-w-4xl pb-16 pt-36">
      <Link to="/learn" className="inline-flex items-center gap-1.5 text-sm text-fg-2 hover:text-foreground">
        <ArrowLeft size={15} /> All courses
      </Link>
      <div className="mono-label mt-6 text-brand">{course.tagline}</div>
      <h1 className="display mt-3 text-5xl sm:text-6xl">{course.title}</h1>
      <p className="lede mt-4 max-w-2xl">{course.description}</p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Link to={`/learn/${course.slug}/${next.slug}`} className="btn-primary">
          {done.length ? 'Continue' : 'Start the course'} <ArrowRight size={17} className="btn-arrow" />
        </Link>
        <span className="text-sm text-fg-3">
          {course.modules.length} modules · {lessons.length} lessons · {done.length} done
        </span>
      </div>

      <ol className="mt-14 space-y-6">
        {course.modules.map((m, mi) => (
          <li key={m.id} className="panel p-6">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs text-fg-3">{String(mi + 1).padStart(2, '0')}</span>
              <h2 className="text-xl">{m.title}</h2>
            </div>
            <ul className="mt-4 divide-y divide-line-subtle">
              {m.lessons.map((l, li) => {
                const n = starts[mi] + li + 1;
                const isDone = done.includes(l.slug);
                return (
                  <li key={l.slug}>
                    <Link to={`/learn/${course.slug}/${l.slug}`} className="group flex items-center gap-3 py-3 text-[15px]">
                      <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border text-[11px] ${isDone ? 'border-transparent bg-brand-gradient text-[hsl(var(--primary-foreground))]' : 'border-line-strong text-fg-3'}`}>
                        {isDone ? <Check size={13} /> : n}
                      </span>
                      <span className="flex-1 text-fg-2 transition group-hover:text-foreground">{l.title}</span>
                      <ArrowRight size={15} className="text-fg-3 opacity-0 transition group-hover:opacity-100" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
