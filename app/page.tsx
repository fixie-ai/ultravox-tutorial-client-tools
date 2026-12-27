import Demo from '@/components/Demo';
import demoConfig from '@/app/demo-config';

// This runs on the server, so the browser gets the title and overview, but not the rest of
// demo-config.ts, such as the system prompt.
export default function Home() {
  return <Demo title={demoConfig.title} overview={demoConfig.overview} />;
}
