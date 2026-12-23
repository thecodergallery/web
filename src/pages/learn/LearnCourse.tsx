import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { flatLessons, getCourseIndex, lessonCount, useProgress } from '@/lib/learn';
import { useSeo } from '@/lib/useSeo';
import NotFound from '@/pages/NotFound';

const RING = 2 * Math.PI * 52;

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
  const share = done.length / lessons.length;

  return (
    <div className="container pg cp">
      <header className="cp-side">
        <Link to="/learn" className="h-link text-sm"><ArrowLeft size={15} /> All courses</Link>
        <h1 className="hm-display"><span className="hm-mask"><span>{course.title}</span></span></h1>
        <p className="hm-lead hm-rise" style={{ ['--i' as string]: 2 }}>{course.description}</p>
        <div className="cp-start hm-rise" style={{ ['--i' as string]: 3 }}>
          <svg viewBox="0 0 120 120" role="img" aria-label={`${done.length} of ${lessons.length} lessons done`}>
            <circle cx="60" cy="60" r="52" />
            <circle cx="60" cy="60" r="52" strokeDasharray={RING} strokeDashoffset={RING * (1 - share)} opacity={share ? 1 : 0} />
            <text x="60" y="61">{Math.round(share * 100)}%</text>
          </svg>
          <div>
            <p>{done.length ? 'Up next' : 'First lesson'}</p>
            <strong>{next.title}</strong>
          </div>
        </div>
        <Link to={`/learn/${course.slug}/${next.slug}`} className="main-action hm-rise" style={{ ['--i' as string]: 4 }}>
          {done.length ? 'Continue' : 'Start the course'} <ArrowRight size={16} className="hm-arrow" />
        </Link>
      </header>

      <ol className="cp-modules">
        {course.modules.map((m) => {
          const finished = m.lessons.filter((l) => done.includes(l.slug)).length;
          return (
            <li key={m.id}>
              <div className="cp-module">
                <h2>{m.title}</h2>
                <span>{finished ? `${finished} of ${m.lessons.length} done` : `${m.lessons.length} lessons`}</span>
              </div>
              <ul>
                {m.lessons.map((l) => {
                  const isDone = done.includes(l.slug);
                  return (
                    <li key={l.slug}>
                      <Link to={`/learn/${course.slug}/${l.slug}`} data-done={isDone || undefined}>
                        <i aria-hidden="true">{isDone && <Check size={13} strokeWidth={3} />}</i>
                        <span>{l.title}</span>
                        {isDone && <span className="sr-only">Completed</span>}
                        <ArrowRight size={16} />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
