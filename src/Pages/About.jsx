import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Icon } from '@iconify/react';
import img from "../assets/shandy.png";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%",
      }
    });

    tl.from(".about-anim-title", { y: -30, opacity: 0, duration: 0.5 })
      .from(".about-anim-card", { y: 40, opacity: 0, stagger: 0.2, duration: 0.6, ease: "back.out(1.5)" }, "-=0.2")
      .from(".about-anim-photo", { scale: 0.8, opacity: 0, duration: 0.6 }, "-=0.3")
      .from(".about-anim-text", { y: 20, opacity: 0, stagger: 0.1, duration: 0.5 }, "-=0.3");

  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      className="min-h-screen flex flex-col justify-center items-center w-full px-6 md:px-16 lg:px-24 py-20 gap-16 bg-[#0a295e] overflow-hidden"
    >
      <div className="w-full" id="about">
        <h1 className="about-anim-title text-white text-4xl sm:text-5xl font-black mb-6 tracking-tight">
          My Passion
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="about-anim-card rounded-sm bg-[#e6c235] p-6 border-2 border-white shadow-[8px_8px_0px_0px_rgba(255,255,255,1)]">
            <h3 className="rounded-sm text-lg sm:text-xl font-bold bg-[#5CE1E6] text-black inline-block px-3 py-1 border border-black mb-4">
              Backend Engineering
            </h3>
            <p className="text-gray-900 text-sm mb-4 font-semibold">
              Focus on creating efficient server architecture and structured data management.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Laravel', 'Golang', 'RESTful API'].map((skill) => (
                <span key={skill} className="bg-white text-black px-3 py-1 border-2 border-black font-bold text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  {skill}
                </span>
              ))}
            </div>
          </div>


          <div className="about-anim-card rounded-sm bg-[#e6c235] p-6 border-2 border-white shadow-[8px_8px_0px_0px_rgba(255,255,255,1)]">
            <h3 className="rounded-sm text-lg sm:text-xl font-bold bg-[#FF5757] text-white inline-block px-3 py-1 border border-black mb-4">
              Quality Assurance & Testing
            </h3>
            <p className="text-gray-900 text-sm mb-4 font-semibold">
              Focus on validating data integrity, API reliability, and eliminating error gaps.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Jest', 'Postman'].map((skill) => (
                <span key={skill} className="bg-white text-black px-3 py-1 border-2 border-black font-bold text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

        <div className="lg:col-span-4 flex justify-center">
          <div className="about-anim-photo rounded-sm relative bg-[#FFDE59] border-2 border-white p-2 shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] w-full">
            <img
              src={img}
              alt="Shandy"
              className="rounded-sm border border-white"
            />
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-4">
          <h1 className="about-anim-text text-white text-4xl sm:text-5xl font-black mb-2 tracking-tight">
            About Me
          </h1>

          <p className="about-anim-text text-gray-200 text-base font-normal leading-relaxed">
            Hi, I'm Shandy. I am a tech-driven developer who loves bridging the gap between writing functional server logic and ensuring its bulletproof quality. My journey in software engineering is driven by a simple principle: code should not only work, but it must also be sustainable, well-tested, and secure.
          </p>
          <p className="about-anim-text text-gray-200 text-base font-normal leading-relaxed">
            Whether designing efficient relational database schemas or simulating rigorous edge-case testing, I approach development with a defensive mindset. I thrive in challenging environments where data integrity and system reliability are paramount.
          </p>

          <div className="about-anim-text grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
            <div className="rounded-sm bg-[#5CE1E6] p-4 border-2 border-white shadow-[6px_6px_0px_0px_rgba(255,255,255,1)] font-bold text-black">
              <span className="block text-xs uppercase tracking-wider text-gray-800 mb-1">Current Focus</span>
              Backend Development, RESTful API & Software QA
            </div>
            <div className="rounded-sm bg-[#FFDE59] p-4 border-2 border-white shadow-[6px_6px_0px_0px_rgba(255,255,255,1)] font-bold text-black">
              <span className="block text-xs uppercase tracking-wider text-gray-800 mb-1">Mindset</span>
              Clean Code, Scalability & Defensive Testing
            </div>
          </div>

          <div className="about-anim-text mt-2">
            <div className="rounded-sm bg-[#FF5757] p-4 border-2 border-white shadow-[6px_6px_0px_0px_rgba(255,255,255,1)] font-bold text-black">
              <span className="block text-xs uppercase tracking-wider text-white mb-2">Tech Skills</span>
              <div className="flex flex-wrap gap-4 text-3xl sm:text-4xl text-white">
                <Icon icon="skill-icons:laravel-dark" />
                <Icon icon="skill-icons:golang" />
                <Icon icon="skill-icons:jest" />
                <Icon icon="skill-icons:postgresql-light" />
                <Icon icon="skill-icons:mysql-light" />
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}