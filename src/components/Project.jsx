import React from 'react';
import { FaGithub, FaExternalLinkAlt, FaFolderOpen } from 'react-icons/fa';
import { portfolio } from '../data/Project';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

function Project() {
  const observerResult = useIntersectionObserver({ threshold: 0.1 });
  const ref = Array.isArray(observerResult) ? observerResult[0] : observerResult?.ref;
  const isVisible = Array.isArray(observerResult) ? observerResult[1] : (observerResult?.isIntersecting ?? true);

  return (
    <section
      id="projects"
      ref={ref}
      className="relative py-24 px-6 bg-white overflow-hidden"
    >
      {/* Subtle Background Glow */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-black mt-4 tracking-tight">
            Featured Projects
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4 text-base md:text-lg">
            A selection of my recent web development projects built with modern frontend technologies.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolio.map((project, index) => (
            <div
              key={index}
              style={{ transitionDelay: `${index * 120}ms` }}
              className={`bg-gray-50/70 hover:bg-white rounded-2xl p-7 border border-gray-200/80 hover:border-black shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <div>
                {/* Top Bar: Folder Icon & Links */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-2xl text-black group-hover:bg-black group-hover:text-white transition-colors duration-300">
                    <FaFolderOpen />
                  </div>

                  <div className="flex items-center space-x-3">
                    {project.Github && (
                      <a
                        href={project.Github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub Repository"
                        className="p-2.5 rounded-lg bg-white border border-gray-200 text-gray-700 hover:text-black hover:border-black transition-all"
                      >
                        <FaGithub className="text-lg" />
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Live Demo"
                        className="p-2.5 rounded-lg bg-white border border-gray-200 text-gray-700 hover:text-black hover:border-black transition-all"
                      >
                        <FaExternalLinkAlt className="text-base" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Project Title & Description */}
                <h3 className="text-xl font-bold text-black mb-3 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              {/* Tech Stack Tags */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-200/70">
                {project.tech.map((techItem, i) => (
                  <span
                    key={i}
                    className="text-xs font-mono font-medium px-3 py-1 rounded-full bg-white border border-gray-200 text-gray-700"
                  >
                    {techItem}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Project;
