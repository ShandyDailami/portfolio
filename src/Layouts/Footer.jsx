import { useLenis } from 'lenis/react';
import { Icon } from '@iconify/react';

export default function Footer() {
  const lenis = useLenis();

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
    <footer className="w-full flex flex-col px-6 md:px-16 lg:px-24 text-white bg-black py-12 border-t-4 border-black">

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 justify-between items-start">

        <div className="md:col-span-5 flex flex-col gap-3">
          <a
            href="#home"
            onClick={(e) => handleScroll(e, '#home')}
            className="font-black text-3xl tracking-tight text-white hover:text-[#FFDE59] transition-colors inline-block w-fit"
          >
            NDY<span className="text-[#FF5757]">.</span>
          </a>
          <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
            Backend Engineer & Software Tester focused on reliable server architecture, clean logic, and edge-case validation.
          </p>
          <span className="inline-block bg-[#5CE1E6] text-black font-bold text-xs px-3 py-1 border border-white shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] w-fit mt-2">
            Available for Internships & Projects
          </span>
        </div>

        <div className="md:col-span-3">
          <span className="block font-bold text-xs uppercase tracking-wider text-[#FFDE59] mb-4">
            Navigation
          </span>
          <ul className="flex flex-col gap-2 font-medium text-sm">
            <li>
              <a
                href="#home"
                onClick={(e) => handleScroll(e, '#home')}
                className="text-gray-300 hover:text-[#5CE1E6] hover:translate-x-1 transition-all inline-block"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                onClick={(e) => handleScroll(e, '#about')}
                className="text-gray-300 hover:text-[#5CE1E6] hover:translate-x-1 transition-all inline-block"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#project"
                onClick={(e) => handleScroll(e, '#project')}
                className="text-gray-300 hover:text-[#5CE1E6] hover:translate-x-1 transition-all inline-block"
              >
                Project
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={(e) => handleScroll(e, '#contact')}
                className="text-gray-300 hover:text-[#5CE1E6] hover:translate-x-1 transition-all inline-block"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 w-full flex flex-col gap-4">
          <span className="block font-bold text-xs uppercase tracking-wider text-[#FFDE59]">
            Find Me
          </span>

          <div className="flex flex-wrap w-full gap-3">
            <a
              href="https://github.com/ShandyDailami"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 bg-white text-black font-bold text-xs px-3 py-2 border border-black shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] hover:bg-[#5CE1E6] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] transition-all"
            >
              <Icon icon="skill-icons:github-dark" className="text-base" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/muhammadshandydailami/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 bg-white text-black font-bold text-xs px-3 py-2 border border-black shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] hover:bg-[#5CE1E6] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] transition-all"
            >
              <Icon icon="skill-icons:linkedin" className="text-base" />
              LinkedIn
            </a>
          </div>
          <a
            href="#contact"
            onClick={(e) => handleScroll(e, '#contact')}
            className="w-full text-center font-bold text-sm bg-[#FF5757] text-white py-2.5 px-4 border border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:bg-[#FFDE59] hover:text-black hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] transition-all mt-2"
          >
            Hire Me
          </a>

        </div>

      </div>

      <hr className="w-full border-gray-800 my-8" />

      <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 gap-2">
        <p>© 2026 NDY. All rights reserved.</p>
      </div>
    </footer>
  );
}