import { useRef } from 'react';
import { useLenis } from 'lenis/react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function Header() {
  const lenis = useLenis();
  const navRef = useRef(null);

  // Animasi GSAP Muncul dari Atas
  useGSAP(() => {
    gsap.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: 0.2, // Memberi sedikit jeda agar tidak terlalu mendadak
        ease: "bounce.out", // Menggunakan bounce animation
      }
    );
  }, []);

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(targetId, { offset: -80, duration: 1.2 });
    } else {
      const element = document.querySelector(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="flex justify-center items-center">
      <nav
        ref={navRef}
        className="rounded-md z-50 fixed top-5 w-[90%] sm:w-[80%] md:w-[60%] lg:w-1/2 py-3 px-6 bg-white flex justify-between items-center border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
      >
        <a
          href="#home"
          onClick={(e) => handleScroll(e, '#home')}
          className="font-black text-2xl tracking-tight text-black hover:bg-[#FFDE59] px-1 transition-colors border border-transparent hover:border-black"
        >
          NDY<span className="text-[#FF5757]">.</span>
        </a>

        <ul className="flex items-center gap-2 sm:gap-4 font-bold text-sm sm:text-base">
          <li>
            <a
              href="#home"
              onClick={(e) => handleScroll(e, '#home')}
              className="px-3 py-1 rounded hover:bg-[#5CE1E6] border border-transparent hover:border-black hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all inline-block"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              onClick={(e) => handleScroll(e, '#about')}
              className="px-3 py-1 rounded hover:bg-[#5CE1E6] border border-transparent hover:border-black hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all inline-block"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#project"
              onClick={(e) => handleScroll(e, '#project')}
              className="px-3 py-1 rounded hover:bg-[#5CE1E6] border border-transparent hover:border-black hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all inline-block"
            >
              Project
            </a>
          </li>
          <li>
            <a
              href="#contact"
              onClick={(e) => handleScroll(e, '#contact')}
              className="px-3 py-1 rounded bg-[#FFDE59] hover:bg-[#FF5757] hover:text-white border border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all inline-block"
            >
              Contact
            </a>
          </li>
        </ul>

      </nav>
    </div>
  );
}