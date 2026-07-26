import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { useLenis } from 'lenis/react';
import gsap from 'gsap';
import img from "../assets/shandy.png";
import foto from "../assets/foto.jpeg";

export default function Home() {
  const containerRef = useRef(null);
  const lenis = useLenis();

  const scrollToContact = () => {
    if (lenis) {
      lenis.scrollTo('#contact', { offset: -80, duration: 1.2 });
    } else {
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useGSAP(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "back.out(1.5)" } });

      tl.fromTo(".home-anim-badge", { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 })
        .fromTo(".home-anim-title", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.2")
        .fromTo(".home-anim-desc", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, "-=0.3")

        .fromTo(".home-anim-btn",
          { scale: 0.8, opacity: 0 },
          { scale: 1, opacity: 1, stagger: 0.15, duration: 0.4 },
          "-=0.2"
        )

        .fromTo(".home-anim-card", { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6 }, "-=0.4")
        .fromTo(".home-anim-floating", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, "-=0.2");
    }, containerRef);

    return () => ctx.revert();
  }, { scope: containerRef });

  return (
    <section
      id="home"
      ref={containerRef}
      /* TAMBAHAN: pt-28 (padding top untuk mobile) agar tidak tertutup header, 
         serta pb-16 agar floating badge di bawah foto tidak terpotong */
      className="min-h-screen lg:h-dvh px-6 md:px-16 lg:px-24 pt-28 sm:pt-32 pb-16 lg:py-12 flex items-center bg-[#fffde8] overflow-hidden"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        <div className="lg:col-span-7 flex flex-col items-start">

          <span className="home-anim-badge rounded-sm font-[Poppins] inline-block bg-[#5CE1E6] text-black font-bold mb-5 px-4 py-1.5 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            Hi, My name is Shandy
          </span>

          <h1 className="home-anim-title mb-5 text-4xl sm:text-5xl lg:text-6xl text-black font-black leading-tight tracking-tight">
            Architecting Backends with Break-Proof Logic.
          </h1>

          <p className="home-anim-desc rounded-sm bg-white p-5 w-full lg:w-[90%] mb-6 border-2 border-black text-gray-800 font-medium leading-relaxed shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            I am a Backend Engineer dedicated to writing clean, modular code and designing efficient database architectures. My focus on code quality naturally extends into Software Testing, where I apply deep attention to detail to validate edge cases, ensure data integrity, and guarantee system reliability before production.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={scrollToContact}
              className="home-anim-btn rounded-sm font-[Poppins] font-bold px-6 py-3 bg-[#FF5C5C] text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer"
            >
              Get In Touch
            </button>

            <a
              href="/CV_Muhammad Shandy Dailami.pdf"
              download="CV_Muhammad Shandy Dailami.pdf"
              className="home-anim-btn rounded-sm font-[Poppins] font-bold px-6 py-3 bg-white text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer inline-flex items-center justify-center"
            >
              Download CV
            </a>
          </div>

        </div>

        <div className="lg:col-span-5 flex justify-center items-center relative mt-6 lg:mt-0">

          <div className="home-anim-card relative bg-[#FFDE59] border-2 border-black p-4 rounded-md shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] w-full max-w-md">
            <img
              src={foto}
              alt="Shandy"
              className="w-full h-auto object-cover rounded-sm border border-black bg-white/20"
            />

            <div className="home-anim-floating absolute -bottom-6 -left-4 sm:-left-8 flex items-center justify-between gap-4 text-white bg-slate-900 rounded-lg border-2 border-black px-4 py-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] w-[calc(100%+2rem)] sm:w-[calc(100%+3rem)]">
              <div className="flex items-center gap-3">
                <img
                  className="w-10 h-10 rounded-md border border-white object-cover"
                  src={img}
                  alt="Shandy Mini"
                />
                <div>
                  <p className="font-bold text-sm leading-none">@shandydailami</p>
                  <p className="font-bold text-xs text-green-400 mt-1 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                    Online
                  </p>
                </div>
              </div>
              <button
                onClick={scrollToContact}
                className="bg-white text-black border border-black px-3 py-1.5 font-bold text-xs rounded hover:bg-[#5CE1E6] transition-colors cursor-pointer"
              >
                Contact Me
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}