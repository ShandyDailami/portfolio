import { useRef, useState, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Icon } from '@iconify/react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projects';


export default function Project() {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);


  useGSAP(() => {
    if (isVisible) {
      gsap.fromTo(
        ".project-card",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "back.out(1.4)"
        }
      );
    }
  }, [isVisible]);

  return (
    <section
      id="project"
      ref={containerRef}
      className="min-h-screen flex flex-col justify-center items-center py-20 px-6 md:px-16 lg:px-24 bg-[#ffca3d] overflow-hidden"
    >
      <h1 className="text-4xl sm:text-5xl font-black mb-12 text-black tracking-tight text-center">
        Featured Projects<span className="text-[#FF5757]">.</span>
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl">
        {projectsData.map((project) => (
          <div
            key={project.id}
            className="project-card flex flex-col justify-between rounded-lg border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] bg-white overflow-hidden hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all"
          >
            <div className="border-b-2 border-black overflow-hidden aspect-video bg-gray-100">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-top transition-transform duration-300"
              />
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold border-2 border-black rounded-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                      style={{ backgroundColor: tag.bg, color: tag.text }}
                    >
                      <Icon icon={tag.icon} className="text-sm" />
                      {tag.name}
                    </span>
                  ))}
                </div>

                <h2 className="font-black text-2xl mb-2 text-black tracking-tight">{project.title}</h2>
                <p className="text-gray-700 text-sm font-medium leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-2">
                {/* <a
                  href={project.liveUrl}
                  className="flex-1 text-center font-[Poppins] font-bold text-sm px-4 py-2 bg-black text-white border-2 border-black rounded-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-[#5CE1E6] hover:text-black hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
                >
                  Live Site
                </a> */}
                <a
                  href={project.codeUrl}
                  className="flex-1 text-center font-[Poppins] font-bold text-sm px-4 py-2 bg-white text-black border-2 border-black rounded-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FFDE59] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
                >
                  Code
                </a>
                <Link
                  to={`/project/${project.id}`}
                  className="flex-1 text-center font-[Poppins] font-bold text-sm px-4 py-2 bg-black text-white border-2 border-black rounded-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-[#5CE1E6] hover:text-black transition-all"
                >
                  Detail
                </Link>
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}