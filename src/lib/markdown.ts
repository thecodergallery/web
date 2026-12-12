import { marked } from 'marked';

marked.use({ gfm: true, breaks: false });

/** Lesson text is our own authored markdown (not user input), so it is rendered as-is. */
export const renderMarkdown = (md: string) => marked.parse(md, { async: false }) as string;
