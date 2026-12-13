import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { courseIndex, flatLessons, lessonCount, useProgress, type CourseIndex } from '@/lib/learn';
import { useSeo } from '@/lib/useSeo';
import { PageHeader } from '@/components/site/PageHeader';
import { Reveal } from '@/components/site/Reveal';

const total = courseIndex.reduce((n, c) => n + lessonCount(c), 0);
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];

function CourseCard({ course, n }: { course: CourseIndex; n: number }) {
  const done = useProgress(course.slug);
  const lessons = flatLessons(course);
  const count = lessons.length;
  const pct = Math.round((done.length / count) * 100);
  const next = lessons.find((l) => !done.includes(l.slug)) ?? lessons[0];
  return (
    <div className="panel-h work group relative flex h-full flex-col p-7 sm:p-8">
      <div className="flex items-baseline justify-between gap-4">
        <span className="serif-num text-3xl">{ROMAN[n] ?? n + 1}.</span>
        <span className="meta">
          {course.modules.length} modules · {count} lessons
        </span>
      </div>
      <h2 className="mt-6 text-3xl font-medium tracking-tight">
        <Link to={`/learn/${course.slug}`} className="work-title after:absolute after:inset-0">
          {course.title}
        </Link>
      </h2>
      <p className="meta mt-2">{course.tagline}</p>
      <p className="muted mt-4 flex-1 text-[15px] leading-relaxed">{course.description}</p>
      <div className="mt-8">
        <div className="h-px overflow-hidden bg-[color:var(--h-line-2)]">
          <div className="h-full bg-[color:var(--h-accent)] transition-[width]" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="meta">{done.length ? `${done.length} of ${count} done` : 'Not started'}</span>
          <Link to={`/learn/${course.slug}/${next.slug}`} className="h-link relative z-10">
            {done.length ? 'Continue' : 'Start'} <ArrowRight size={14} className="h-arrow" />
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
    <div className="container pb-16 pt-32 sm:pt-40">
      <PageHeader
        eyebrow="The reading room"
        aside={`${courseIndex.length} courses · ${total} lessons`}
        title={<>Read it. Run it. <em>Get it.</em></>}
        lede={`${total} short lessons, from your first console.log to typed React apps. No account and no paywall. Your progress is saved on this device.`}
      />

      <dl className="rule-2 mt-14 grid grid-cols-1 sm:grid-cols-3">
        {[
          ['Plain English', 'Explanations without jargon'],
          ['Runnable code', 'Open any example in the playground'],
          ['Quick check', 'A short quiz after each lesson'],
        ].map(([t, d], i) => (
          <div key={t} className={`py-6 ${i ? 'sm:border-l sm:border-[color:var(--h-line)] sm:pl-7' : ''}`}>
            <dt className="meta">{t}</dt>
            <dd className="muted mt-2 text-[15px]">{d}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {courseIndex.map((c, i) => (
          <Reveal key={c.slug} i={i} className="h-full">
            <CourseCard course={c} n={i} />
          </Reveal>
        ))}
      </div>
      <p className="meta mt-10">Suggested order: JavaScript, then React, then TypeScript.</p>
    </div>
  );
}
