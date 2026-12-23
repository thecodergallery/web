import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { courseIndex, flatLessons, lessonCount, useProgress, type CourseIndex } from '@/lib/learn';
import { useSeo } from '@/lib/useSeo';
import { useInView } from '@/lib/motion';
import { PageHeader } from '@/components/site/PageHeader';
import { CourseDemo } from './CourseDemos';

const total = courseIndex.reduce((n, c) => n + lessonCount(c), 0);

function CourseRow({ course }: { course: CourseIndex }) {
  const ref = useInView<HTMLElement>(0.2);
  const done = useProgress(course.slug);
  const lessons = flatLessons(course);
  const next = lessons.find((l) => !done.includes(l.slug)) ?? lessons[0];
  return (
    <article ref={ref} className="lc hm-reveal">
      <div className="lc-copy">
        <h2><Link to={`/learn/${course.slug}`}>{course.title}</Link></h2>
        <p>{course.description}</p>
        <div className="lc-progress" role="img" aria-label={`${done.length} of ${lessons.length} lessons done`}>
          <i style={{ width: `${(done.length / lessons.length) * 100}%` }} />
        </div>
        <p className="lc-count">{done.length ? `${done.length} of ${lessons.length} lessons done` : `${lessons.length} lessons in ${course.modules.length} modules`}</p>
        <div className="hm-actions">
          <Link to={`/learn/${course.slug}/${next.slug}`} className="main-action">{done.length ? 'Continue' : 'Start'} <ArrowRight size={16} className="hm-arrow" /></Link>
          <Link to={`/learn/${course.slug}`} className="alt-action">See all lessons</Link>
        </div>
      </div>
      <div className="lc-stage"><CourseDemo slug={course.slug} /></div>
    </article>
  );
}

export default function LearnIndex() {
  useSeo(
    'Learn JavaScript, React and TypeScript free | CoderGallery',
    `${total} free, beginner-friendly lessons on JavaScript, React and TypeScript. Read, copy the code, run it in the playground. No account needed.`,
    '/learn',
  );
  return (
    <div className="container pg">
      <PageHeader
        title="Read it. Run it."
        quiet="Get it."
        lede={`${total} short lessons in plain English, from your first console.log to typed React apps. Every example runs in your browser, and each lesson ends with a quick quiz. No account needed.`}
      />
      <div className="lc-list">
        {courseIndex.map((c) => <CourseRow key={c.slug} course={c} />)}
      </div>
      <p className="muted mt-8">New to all three? Take them in this order. Your progress is saved on this device.</p>
    </div>
  );
}
