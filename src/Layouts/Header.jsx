import { useRef, useState } from 'react';
import { useLenis } from 'lenis/react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Icon } from '@iconify/react';

export default function Header() {
  const lenis = useLenis();
  const navRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  // Animasi GSAP Muncul dari Atas
  useGSAP(() => {
    gsap.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: 0.2,
        ease: "bounce.out",
      }
    );
  }, []);

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    setIsOpen(false); // Otomatis tutup menu mobile saat link diklik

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
        className="rounded-md z-50 fixed top-5 w-[92%] sm:w-[85%] md:w-[70%] lg:w-1/2 py-3 px-5 sm:px-6 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
      >
        <div className="flex justify-between items-center">
          <a
            href="#home"
            onClick={(e) => handleScroll(e, '#home')}
            className="font-black text-2xl tracking-tight text-black hover:bg-[#FFDE59] px-1 transition-colors border border-transparent hover:border-black"
          >
            NDY<span className="text-[#FF5757]">.</span>
          </a>

          <ul className="hidden md:flex items-center gap-3 lg:gap-4 font-bold text-sm lg:text-base">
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

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-1.5 bg-[#FFDE59] border-2 border-black rounded shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[1px] active:translate-y-[1px] cursor-pointer"
            aria-label="Toggle Menu"
          >
            <Icon icon={isOpen ? "lucide:x" : "lucide:menu"} className="text-2xl text-black" />
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 pt-4 border-t-2 border-black">
            <ul className="flex flex-col gap-2 font-bold text-center">
              <li>
                <a
                  href="#home"
                  onClick={(e) => handleScroll(e, '#home')}
                  className="block py-2 rounded bg-[#fffde8] hover:bg-[#5CE1E6] border border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleScroll(e, '#about')}
                  className="block py-2 rounded bg-[#fffde8] hover:bg-[#5CE1E6] border border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#project"
                  onClick={(e) => handleScroll(e, '#project')}
                  className="block py-2 rounded bg-[#fffde8] hover:bg-[#5CE1E6] border border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
                >
                  Project
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleScroll(e, '#contact')}
                  className="block py-2 rounded bg-[#FFDE59] hover:bg-[#FF5757] hover:text-white border border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </div>
  );
}