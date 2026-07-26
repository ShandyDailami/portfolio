import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { projectsData } from '../data/projects';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const project = projectsData.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#fffde8] flex flex-col justify-center items-center px-6">
        <h1 className="text-4xl font-black mb-4">Project Not Found 404</h1>
        <button
          onClick={() => navigate('/')}
          className="bg-[#FF5757] text-white font-bold px-6 py-3 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FFDE59] hover:text-black transition-all"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <article className="min-h-screen bg-[#fffde8] py-16 px-6 md:px-16 lg:px-24">
      {/* Back Button */}
      <div className="max-w-5xl mx-auto mb-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-bold text-sm bg-white text-black px-4 py-2 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-[#5CE1E6] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
        >
          ← Back to Portfolio
        </Link>
      </div>

      <div className="max-w-5xl mx-auto flex flex-col gap-10">

        {/* Header Section */}
        <div>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="flex items-center gap-1.5 px-3 py-1 text-xs font-bold border-2 border-black rounded-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                style={{ backgroundColor: tag.bg, color: tag.text }}
              >
                <Icon icon={tag.icon} className="text-sm" />
                {tag.name}
              </span>
            ))}
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-black tracking-tight mb-4">
            {project.title}
          </h1>
          <p className="text-xl font-medium text-gray-700 leading-relaxed">
            {project.subtitle || project.description}
          </p>
        </div>

        {/* Hero Image */}
        <div className="rounded-lg border-2 border-black overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-white aspect-video">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Project Meta Info (Role, Timeline, Action) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#FFDE59] p-6 rounded-lg border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] font-bold text-black">
          <div>
            <span className="block text-xs uppercase tracking-wider text-gray-800">Role</span>
            <p className="text-base mt-1">{project.role}</p>
          </div>
          <div>
            <span className="block text-xs uppercase tracking-wider text-gray-800">Timeline</span>
            <p className="text-base mt-1">{project.timeline}</p>
          </div>
          <div className="flex items-center gap-3 pt-2 sm:pt-0">
            <a
              href={project.liveUrl}
              className="flex-1 text-center font-bold text-xs py-2 bg-black text-white border-2 border-black rounded-sm shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] hover:bg-[#5CE1E6] hover:text-black transition-all"
            >
              Live Demo
            </a>
            <a
              href={project.codeUrl}
              className="flex-1 text-center font-bold text-xs py-2 bg-white text-black border-2 border-black rounded-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FF5757] hover:text-white transition-all"
            >
              Source Code
            </a>
          </div>
        </div>
        {/* TEAM / COLLABORATORS SECTION */}
        {project.team && project.team.length > 0 && (
          <section className="bg-[#FFDE59] p-6 rounded-lg border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-black">
            <h2 className="text-xl font-black mb-4 flex items-center gap-2">
              👥 Team & Collaborators
            </h2>
            <div className="flex flex-wrap gap-4">
              {project.team.map((member, idx) => (
                <a
                  key={idx}
                  href={member.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 bg-white px-4 py-2 rounded-sm border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-[#5CE1E6] hover:translate-x-[1px] hover:translate-y-[1px] transition-all font-bold text-sm"
                >
                  <Icon icon="skill-icons:linkedin" className="text-lg" />
                  <span>{member.name}</span>
                  <span className="text-xs bg-black text-white px-2 py-0.5 rounded-xs font-normal">
                    {member.role}
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* 1. PROJECT OVERVIEW */}
        <section className="bg-white p-8 rounded-lg border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <h2 className="text-2xl font-black mb-3 text-black flex items-center gap-2">
            <span className="bg-[#5CE1E6] px-2 py-0.5 border border-black text-sm">01</span> Project Overview
          </h2>
          <p className="text-gray-800 leading-relaxed font-medium">
            {project.overview}
          </p>
        </section>

        {/* 2. THE PROBLEM & 3. THE SOLUTION GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Problem */}
          <section className="bg-[#FF5757] text-white p-8 rounded-lg border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-black mb-3 text-white flex items-center gap-2">
                <span className="bg-black text-white px-2 py-0.5 border border-white text-sm">02</span> The Problem
              </h2>
              <p className="text-white/90 leading-relaxed font-medium">
                {project.problem}
              </p>
            </div>
          </section>

          {/* Solution */}
          <section className="bg-[#5CE1E6] text-black p-8 rounded-lg border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-black mb-3 text-black flex items-center gap-2">
                <span className="bg-white text-black px-2 py-0.5 border border-black text-sm">03</span> The Solution
              </h2>
              <p className="text-black/90 leading-relaxed font-medium">
                {project.solution}
              </p>
            </div>
          </section>
        </div>

        {/* 4. KEY FEATURES */}
        <section className="bg-white p-8 rounded-lg border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <h2 className="text-2xl font-black mb-6 text-black flex items-center gap-2">
            <span className="bg-[#FFDE59] px-2 py-0.5 border border-black text-sm">04</span> Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.keyFeatures?.map((feature, idx) => (
              <div
                key={idx}
                className="bg-[#fffde8] p-5 rounded-md border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                <h3 className="font-bold text-lg mb-2 text-black">{feature.title}</h3>
                <p className="text-gray-700 text-sm font-medium leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </article>
  );
}