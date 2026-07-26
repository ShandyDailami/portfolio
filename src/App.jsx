import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ReactLenis, useLenis } from 'lenis/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger);

import Header from './Layouts/Header'
import Footer from './Layouts/Footer'
import Home from './Pages/Home'
import About from './Pages/About'
import Project from './Pages/Project'
import Contact from './Pages/Contact'
import ProjectDetail from './Pages/ProjectDetail'
import LoadingScreen from './Components/LoadingScreen'

// Halaman Utama (Home, About, Project, Contact)
function MainPortfolio() {
  const [isLoading, setIsLoading] = useState(true);
  const lenis = useLenis();

  useEffect(() => {
    // 1. Kunci/Buka scroll pada elemen body/HTML browser
    if (isLoading) {
      document.body.style.overflow = 'hidden';
      if (lenis) lenis.stop();
    } else {
      document.body.style.overflow = 'unset';
      if (lenis) lenis.start();
    }

    // 2. Sinkronisasi Lenis dengan GSAP Ticker
    if (lenis) {
      const handleScroll = () => ScrollTrigger.update();
      lenis.on('scroll', handleScroll);

      const updateGsap = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(updateGsap);

      return () => {
        lenis.off('scroll', handleScroll);
        gsap.ticker.remove(updateGsap);
        // Pastikan style overflow dibersihkan saat unmount
        document.body.style.overflow = 'unset';
      };
    }
  }, [isLoading, lenis]);

  return (
    <>
      {isLoading && (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      )}

      <div className={`transition-opacity duration-700 ${isLoading ? 'opacity-0 pointer-events-none h-0 overflow-hidden' : 'opacity-100'}`}>
        <Header />
      </div>

      <main className={`transition-opacity duration-700 ${isLoading ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}`}>
        <Home />
        <About />
        <Project />
        <Contact />
        <Footer />
      </main>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <ReactLenis root options={{ lerp: 0.1, duration: 1.2, smoothWheel: true }}>
        <div className='font-display min-h-screen bg-[#F4F4F4] relative'>
          <Routes>
            <Route path="/" element={<MainPortfolio />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
          </Routes>
        </div>
      </ReactLenis>
    </Router>
  );
}