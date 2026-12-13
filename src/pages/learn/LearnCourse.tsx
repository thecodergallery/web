import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { flatLessons, getCourseIndex, lessonCount, useProgress } from '@/lib/learn';
import { useSeo } from '@/lib/useSeo';
import NotFound from '@/pages/NotFound';
import { PageHeader } from '@/components/site/PageHeader';
import { Reveal } from '@/components/site/Reveal';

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
    <div className="container max-w-4xl pb-16 pt-32 sm:pt-40">
      <PageHeader
        eyebrow={
          <Link to="/learn" className="h-link !text-[11.5px]">
            <ArrowLeft size={13} className="h-arrow" /> The reading room
          </Link>
        }
        aside={course.tagline}
        title={course.title}
        lede={course.description}
      >
        <Reveal i={3}>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link to={`/learn/${course.slug}/${next.slug}`} className="h-btn">
              {done.length ? 'Continue' : 'Start the course'} <ArrowRight size={16} className="h-arrow" />
            </Link>
            <span className="meta">
              {course.modules.length} modules · {lessons.length} lessons · {done.length} done
            </span>
          </div>
        </Reveal>
      </PageHeader>

      <ol className="mt-16">
        {course.modules.map((m, mi) => (
          <li key={m.id} className="rule-2 grid gap-4 pb-10 pt-8 sm:grid-cols-[9rem_1fr] sm:gap-8">
            <div>
              <span className="meta">Module {String(mi + 1).padStart(2, '0')}</span>
              <h2 className="mt-2 text-xl font-medium tracking-tight">{m.title}</h2>
            </div>
            <ul>
              {m.lessons.map((l, li) => {
                const n = starts[mi] + li + 1;
                const isDone = done.includes(l.slug);
                return (
                  <li key={l.slug} className={li ? 'rule' : ''}>
                    <Link to={`/learn/${course.slug}/${l.slug}`} className="work group flex items-center gap-4 py-3.5 text-[15px]">
                      <span className={`meta w-6 shrink-0 ${isDone ? '!text-[color:var(--h-accent)]' : ''}`}>{isDone ? <Check size={14} /> : String(n).padStart(2, '0')}</span>
                      <span className="work-title flex-1">{l.title}</span>
                      <ArrowRight size={15} className="h-arrow muted opacity-0 transition group-hover:opacity-100" />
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
