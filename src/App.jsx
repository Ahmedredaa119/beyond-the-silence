import { useCallback, useEffect, useState } from 'react';
import Loader from './components/Loader.jsx';
import Starfield from './components/Starfield.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Hero from './sections/Hero.jsx';
import Journey from './sections/Journey.jsx';
import Explore from './sections/Explore.jsx';
import Museum from './sections/Museum.jsx';
import Timeline from './sections/Timeline.jsx';
import Discover from './sections/Discover.jsx';
import About from './sections/About.jsx';
import { useActiveSection, useReveal, useSpotlight, scrollToId } from './hooks/useSite.js';
import { preloadThumbs } from './three/thumbnails.js';
import './styles/components.css';
import './styles/footer.css';

const SECTIONS = ['home', 'journey', 'explore', 'museum', 'timeline', 'discover', 'quiz', 'about', 'mission', 'team'];

export default function App() {
  const [museumModel, setMuseumModel] = useState('voyager');
  const { active, visited } = useActiveSection(SECTIONS);
  useReveal();
  useSpotlight();

  useEffect(() => {
    preloadThumbs(['shuttle', 'lunarModule', 'astronaut', 'voyager', 'hubble', 'curiosity', 'cassini', 'newHorizons', 'jwst', 'rocket', 'rover']);
  }, []);

  const openInMuseum = useCallback((model) => {
    setMuseumModel(model);
    scrollToId('museum');
  }, []);

  return (
    <>
      <Loader />
      <Starfield />
      <a className="skip" href="#explore">Skip to content</a>
      <Navbar active={active} />
      <main>
        <Hero />
        <Journey visited={visited} />
        <Explore onOpenMuseum={openInMuseum} />
        <Museum model={museumModel} setModel={setMuseumModel} />
        <Timeline onOpenCraft={openInMuseum} />
        <Discover />
        <About />
      </main>
      <Footer />
    </>
  );
}
