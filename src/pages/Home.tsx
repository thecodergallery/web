import { LatestPosts } from '@/components/site/LatestPosts';
import { registry } from '@/registry';
import { useSeo } from '@/lib/useSeo';
import { Hero } from './home/Hero';
import { Wall } from './home/Wall';
import { Playground } from './home/Playground';
import { AgentScene } from './home/AgentScene';
import { Templates } from './home/Templates';
import { Ending, Learn, Questions } from './home/Closing';
import './home/home.css';

export default function Home() {
  useSeo(
    'CoderGallery: free animated React components, sections and templates',
    `Explore ${registry.length} free React components, sections and templates. Customise live previews, copy the code or install with the shadcn CLI.`,
    '/',
  );
  return (
    <div className="hm" id="top">
      <Hero />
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
