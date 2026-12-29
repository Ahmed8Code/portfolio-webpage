import React from 'react';
import Nav from './components/Nav';
import useIntersectionObserver from './hooks/useIntersectionObserver';
import useScrollToTop from './hooks/useScrollToTop';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Project from './components/Project';
import Contact from './components/Contact'



const App = () => {
  const hasAnimated = useIntersectionObserver();
  const showScrollTop = useScrollToTop();

  return (
    <div className="min-h-screen bg-white text-black">
      <Nav />
      <Hero />
      <About />
      <Services />
      <Skills />
      <Project />
      <Contact />
    </div>
  );
}

export default App;
