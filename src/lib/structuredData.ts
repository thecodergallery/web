// JSON-LD for each pre-rendered page. Only states what the page itself shows.
import { getItem, installCommand, registry } from '@/registry';
import { categoryQuestions, itemsIn, kindOf, publishedCategoryPages } from '@/lib/categoryPages';
import { aiFaq } from '@/lib/aiFaq';
import { courseIndex, flatLessons, getCourseIndex, lessonCount } from '@/lib/learn';
import { SITE, type Head } from '@/lib/useSeo';

const REPO = 'https://github.com/thecodergallery/web';
const LICENSE = `${REPO}/blob/main/LICENSE`;
const ORG = { '@id': `${SITE}/#organization` };
type Node = Record<string, unknown>;

const crumbs = (...items: [name: string, path: string][]): Node => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })),
});
const list = (items: { name: string; path: string }[]): Node => ({
  '@type': 'ItemList',
  numberOfItems: items.length,
  itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, url: SITE + x.path })),
});
const faq = (questions: [string, string][]): Node => ({
  '@type': 'FAQPage',
  mainEntity: questions.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

export function structuredData(route: string, head: Head): Node | null {
  if (head.noindex) return null;
  const url = SITE + route;
  const graph: Node[] = [];
  const [, area, a, b] = route.split('/');

  if (route === '/') {
    graph.push(
      { '@type': 'Organization', ...ORG, name: 'CoderGallery', url: `${SITE}/`, logo: `${SITE}/codergallery-social.png`, sameAs: ['https://instagram.com/codergallery', 'https://github.com/thecodergallery'] },
      { '@type': 'WebSite', '@id': `${SITE}/#website`, name: 'CoderGallery', url: `${SITE}/`, description: head.description, inLanguage: 'en', publisher: ORG },
    );
  } else if (route === '/components') {
    graph.push({ '@type': 'CollectionPage', name: head.title, description: head.description, url, mainEntity: list(registry.map((r) => ({ name: r.name, path: `/components/${r.slug}` }))) }, crumbs(['Components', '/components']));
  } else if (area === 'components') {
    const page = publishedCategoryPages.find((p) => p.slug === a);
    const item = getItem(a);
    if (page) {
      graph.push(
        { '@type': 'CollectionPage', name: page.heading, description: page.intro, url, mainEntity: list(itemsIn(page.category).map((r) => ({ name: r.name, path: `/components/${r.slug}` }))) },
        faq(categoryQuestions(page)),
        crumbs(['Components', '/components'], [page.heading, route]),
      );
    } else if (item) {
      const parent = publishedCategoryPages.find((p) => p.category === item.category);
      graph.push(
        {
          '@type': 'SoftwareSourceCode',
          name: item.name,
          description: item.tagline,
          url,
          codeRepository: REPO,
          programmingLanguage: ['JavaScript', 'TypeScript'],
          runtimePlatform: 'React',
          license: LICENSE,
          isAccessibleForFree: true,
          keywords: ['React', kindOf(item), item.category, 'Tailwind CSS', 'shadcn CLI'].join(', '),
          text: installCommand(item.slug),
          publisher: ORG,
        },
        crumbs(['Components', '/components'], ...(parent ? [[parent.heading, `/components/${parent.slug}`] as [string, string]] : []), [item.name, route]),
      );
    } else graph.push({ '@type': 'TechArticle', headline: head.title.split(' | ')[0], description: head.description, url, publisher: ORG }, crumbs(['Components', '/components'], [head.title.split(' · ')[0], route]));
  } else if (route === '/ai') {
    graph.push(
      { '@type': 'SoftwareApplication', name: 'CoderGallery MCP server', description: head.description, url, applicationCategory: 'DeveloperApplication', operatingSystem: 'Any', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, publisher: ORG },
      faq(aiFaq),
      crumbs(['Use with AI', '/ai']),
    );
  } else if (route === '/learn') {
    graph.push(list(courseIndex.map((c) => ({ name: c.title, path: `/learn/${c.slug}` }))), crumbs(['Learn', '/learn']));
  } else if (area === 'learn') {
    const course = getCourseIndex(a);
    if (!course) return null;
    if (!b) {
      graph.push(
        { '@type': 'Course', name: `Learn ${course.title}`, description: course.description, url, provider: { '@type': 'Organization', ...ORG, name: 'CoderGallery', url: `${SITE}/` }, isAccessibleForFree: true, inLanguage: 'en', educationalLevel: 'Beginner', hasPart: flatLessons(course).map((l) => ({ '@type': 'LearningResource', name: l.title, url: `${SITE}/learn/${a}/${l.slug}` })) },
        crumbs(['Learn', '/learn'], [course.title, route]),
      );
    } else {
      const lesson = flatLessons(course).find((l) => l.slug === b);
      if (!lesson) return null;
      graph.push(
        { '@type': 'LearningResource', name: lesson.title, description: head.description, url, learningResourceType: 'Lesson', educationalLevel: 'Beginner', isAccessibleForFree: true, inLanguage: 'en', teaches: lesson.title, isPartOf: { '@type': 'Course', name: `Learn ${course.title}`, description: `${course.description} ${lessonCount(course)} lessons.`, url: `${SITE}/learn/${a}`, provider: { '@type': 'Organization', ...ORG, name: 'CoderGallery', url: `${SITE}/` } }, publisher: ORG },
        crumbs(['Learn', '/learn'], [course.title, `/learn/${a}`], [lesson.title, route]),
      );
    }
  }
  return graph.length ? { '@context': 'https://schema.org', '@graph': graph } : null;
}
