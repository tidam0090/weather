import { CloudSun, Code2, Database, Layers3, Route } from 'lucide-react';

const stack = [
  { icon: <Code2 />, name: 'React + Vite', description: 'A component-based UI with a fast development server and optimized production builds.' },
  { icon: <Route />, name: 'React Router', description: 'Client-side routes for the Weather, About, and Contact pages without full-page reloads.' },
  { icon: <CloudSun />, name: 'Open-Meteo API', description: 'Live temperature, humidity, wind, precipitation, and weather-code data.' },
  { icon: <Database />, name: 'Browser Local Storage', description: 'Persists the preferred temperature unit and light or dark theme between visits.' },
  { icon: <Layers3 />, name: 'React Hooks', description: 'useState and useEffect manage UI state, asynchronous requests, and preference synchronization.' },
];

export default function About() {
  return <section className="content-page"><p className="eyebrow">ABOUT THE PROJECT</p><h1>Simple weather.<br /><span className="gradient-text">Thoughtfully built.</span></h1><p className="page-intro">Atmos is a responsive, client-side weather application built to make current conditions easy to check. It brings together live data, straightforward navigation, and settings that stay with you.</p><div className="stack-grid">{stack.map(item => <article className="stack-card panel" key={item.name}><div className="stack-icon">{item.icon}</div><h2>{item.name}</h2><p>{item.description}</p></article>)}</div><p className="api-note">No API key required. Open-Meteo provides the weather endpoint used by this project.</p></section>;
}
