import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, Terminal } from 'lucide-react';
import { courseIndex, flatLessons, lessonCount, useProgress, type CourseIndex } from '@/lib/learn';
import { useSeo } from '@/lib/useSeo';

const total = courseIndex.reduce((n, c) => n + lessonCount(c), 0);

function CourseCard({ course }: { course: CourseIndex }) {
  const done = useProgress(course.slug);
  const lessons = flatLessons(course);
  const count = lessons.length;
  const pct = Math.round((done.length / count) * 100);
  const next = lessons.find((l) => !done.includes(l.slug)) ?? lessons[0];
  return (
    <div className="card-spot flex flex-col p-6">
      <div className="flex items-center justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-xl font-mono text-sm font-semibold text-[#0C1014]" style={{ background: course.color }}>
          {course.lang.toUpperCase()}
        </span>
        <span className="mono-label text-fg-3">
          {course.modules.length} modules · {count} lessons
        </span>
      </div>
      <h2 className="mt-6 text-2xl">
        <Link to={`/learn/${course.slug}`} className="after:absolute after:inset-0">
          {course.title}
        </Link>
      </h2>
      <p className="mt-1 text-sm text-brand">{course.tagline}</p>
      <p className="mt-3 flex-1 text-[15px] text-fg-2">{course.description}</p>
      <div className="mt-6">
        <div className="h-1.5 overflow-hidden rounded-full bg-raised">
          <div className="h-full rounded-full bg-brand-gradient transition-[width]" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-fg-3">
          <span>{done.length ? `${done.length} of ${count} done` : 'Not started'}</span>
          <Link to={`/learn/${course.slug}/${next.slug}`} className="relative z-10 inline-flex items-center gap-1 font-medium text-foreground hover:text-brand">
            {done.length ? 'Continue' : 'Start'} <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function LearnIndex() {
  useSeo(
    'Learn JavaScript, React and TypeScript free | CoderGallery',
    `${total} free, beginner-friendly lessons on JavaScript, React and TypeScript. Read, copy the code, run it in the playground. No account needed.`,
    '/learn',
  );
  return (
    <div className="container pb-16 pt-36">
      <div className="mono-label text-brand">Learn</div>
      <h1 className="display mt-3 text-5xl sm:text-6xl">
        Read it. Run it. <span className="text-brand-gradient">Get it.</span>
      </h1>
      <p className="lede mt-4 max-w-2xl">
        {total} short lessons, from your first console.log to typed React apps. No account and no paywall. Your progress is saved on this device.
      </p>
      <div className="mt-6 flex flex-wrap gap-4 text-sm text-fg-2">
        <span className="inline-flex items-center gap-2"><BookOpen size={16} className="text-brand" /> Plain-English explanations</span>
        <span className="inline-flex items-center gap-2"><Terminal size={16} className="text-brand" /> Code you can run in the playground</span>
        <span className="inline-flex items-center gap-2"><Check size={16} className="text-brand" /> Quick quiz after each lesson</span>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {courseIndex.map((c) => (
          <CourseCard key={c.slug} course={c} />
        ))}
      </div>
      <p className="mt-10 text-sm text-fg-3">Suggested order: JavaScript, then React, then TypeScript.</p>
    </div>
  );
}
