import { LatestPosts } from '@/components/site/LatestPosts';
import { registry } from '@/registry';
import { useSeo } from '@/lib/useSeo';
import { Hero } from './home/Hero';
import { Looks } from './home/Looks';
import { Wall } from './home/Wall';
import { Playground } from './home/Playground';
import { AgentScene } from './home/AgentScene';
import { Templates } from './home/Templates';
import { Ending, Learn, Questions } from './home/Closing';
import './home/home.css';

export default function Home() {
  useSeo(
    'CoderGallery: free animated React components, sections and templates',
    `Explore ${registry.length} free React components, sections and templates, with three UI styles: Mechanical, Glass and Soft. Copy the code or install with the shadcn CLI.`,
    '/',
  );
  return (
    <div className="hm" id="top">
      <Hero />
      <Looks />
      <Wall />
      <Playground />
      <AgentScene />
      <Templates />
      <Learn />
      <LatestPosts />
      <Questions />
      <Ending />
    </div>
  );
}
