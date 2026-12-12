import { useEffect, useState, useSyncExternalStore } from 'react';
import index from '@/content/learn/index.json';
import type { Lang } from '@/components/playground/run';

export type QuizQuestion = { question: string; code?: string; options: string[]; answer: number; explanation: string };
export type Lesson = { id: string; slug: string; title: string; content: string; code: string; output: string; quiz: QuizQuestion[]; play: { lang: Lang; code: string } | null };
export type Module = { id: string; title: string; summary?: string; lessons: Lesson[] };
export type Course = { slug: string; title: string; tagline: string; description: string; lang: 'js' | 'jsx' | 'ts'; color: string; modules: Module[] };
export type CourseIndex = Omit<Course, 'modules'> & { modules: { id: string; title: string; lessons: { slug: string; title: string }[] }[] };

/** Light listing of every course (titles and slugs only), always in the main bundle. */
export const courseIndex = index as CourseIndex[];
export const getCourseIndex = (slug?: string) => courseIndex.find((c) => c.slug === slug);
export const lessonCount = (c: CourseIndex) => c.modules.reduce((n, m) => n + m.lessons.length, 0);
export const flatLessons = (c: CourseIndex) => c.modules.flatMap((m) => m.lessons.map((l) => ({ ...l, module: m.title })));

/* Full course text is split per course so a lesson only downloads its own course. */
const loaders = import.meta.glob<{ default: Course }>(['@/content/learn/*.json', '!@/content/learn/index.json']);
const cache: Record<string, Course> = {};
const loaderFor = (slug: string) => Object.entries(loaders).find(([p]) => p.endsWith(`/${slug}.json`))?.[1];

export async function loadCourse(slug: string): Promise<Course | undefined> {
  if (cache[slug]) return cache[slug];
  const load = loaderFor(slug);
  if (!load) return undefined;
  cache[slug] = (await load()).default;
  return cache[slug];
}

/** Lets the pre-render step fill the cache so pages render synchronously. */
export async function preloadAllCourses() {
  await Promise.all(courseIndex.map((c) => loadCourse(c.slug)));
}

export function useCourse(slug?: string) {
  const [, loaded] = useState(0);
  useEffect(() => {
    if (!slug || cache[slug]) return;
    let alive = true;
    loadCourse(slug).then(() => alive && loaded((n) => n + 1));
    return () => {
      alive = false;
    };
  }, [slug]);
  return slug ? cache[slug] : undefined;
}

const plain = (md: string) =>
  md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[*_`#>|]/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
/** Plain-text summary of a lesson for meta descriptions. */
export const lessonDescription = (md: string) => {
  const t = plain(md);
  return t.length > 155 ? `${t.slice(0, 152).replace(/\s+\S*$/, '')}…` : t;
};

/* ---------- progress, kept on this device only ---------- */
const KEY = 'cg-learn-progress';
type Progress = Record<string, string[]>; // course slug -> completed lesson slugs
let progress: Progress = {};
const listeners = new Set<() => void>();
function read() {
  try {
    progress = JSON.parse(localStorage.getItem(KEY) || '{}') || {};
  } catch {
    progress = {};
  }
}
if (typeof window !== 'undefined') {
  read();
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) {
      read();
      listeners.forEach((l) => l());
    }
  });
}
const EMPTY: string[] = [];
export function useProgress(course: string) {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => progress[course] ?? EMPTY,
    () => EMPTY,
  );
}
export function setLessonDone(course: string, lesson: string, done: boolean) {
  const list = new Set(progress[course] ?? []);
  if (done) list.add(lesson);
  else list.delete(lesson);
  progress = { ...progress, [course]: [...list] };
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    /* storage blocked: progress lasts for this visit only */
  }
  listeners.forEach((l) => l());
}

/* ---------- "Open in playground" ---------- */
const encode = (s: string) => btoa(unescape(encodeURIComponent(s)));

/** Playground URL for a lesson example. `play` is decided at import time (scripts/import-lessons.mjs):
 *  null when the snippet can't run there (HTML files, packages other than react, partial code). */
export const playgroundLink = (lesson: Lesson) =>
  lesson.play ? `/playground?lang=${lesson.play.lang}&code=${encodeURIComponent(encode(lesson.play.code))}` : null;
