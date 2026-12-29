import React, { useState } from 'react';
import { skills } from '../data/skills';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const observerResult = useIntersectionObserver({ threshold: 0.15 });
  const ref = Array.isArray(observerResult) ? observerResult[0] : observerResult?.ref;
  const isVisible = Array.isArray(observerResult) ? observerResult[1] : (observerResult?.isIntersecting ?? true);

  const categories = ['All', 'Frontend', 'Frameworks', 'Tools & OS'];

  // تصنيف المهارات تلقائياً بناءً على بيانات ملف skills.js
  const getSkillCategory = (name) => {
    if (['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'].includes(name)) return 'Frontend';
    if (['React.js', 'Vue.js', 'Next.js'].includes(name)) return 'Frameworks';
    return 'Tools & OS';
  };

  const filteredSkills = activeCategory === 'All'
    ? skills
    : skills.filter((skill) => getSkillCategory(skill.name) === activeCategory);

  return (
    <section
      id="skills"
      ref={ref}
      className="relative py-24 px-6 bg-gray-50/70 overflow-hidden"
    >
      {/* Background Glows */}
      <div className="absolute top-10 left-1/4 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-12 transition-all duration-700 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full">
            Tech Stack
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-black mt-4 tracking-tight">
            Skills & Technologies
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4 text-base md:text-lg">
            Filter through my technical toolkit, frameworks, and daily development environment.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          className={`flex flex-wrap justify-center gap-3 mb-14 transition-all duration-700 delay-150 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                activeCategory === category
                  ? 'bg-black text-white shadow-lg scale-105'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-black hover:text-black'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Grid with Animated Progress Bars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <div
                key={skill.name}
                style={{ transitionDelay: `${index * 60}ms` }}
                className={`bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm hover:border-black hover:shadow-xl hover:-translate-y-1.5 transition-all duration-500 group ${
                  isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center space-x-3.5">
                    <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-2xl text-black group-hover:bg-black group-hover:text-white group-hover:rotate-6 transition-all duration-300">
                      <IconComponent />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-black">{skill.name}</h3>
                      <span className="text-xs font-mono text-gray-400">
                        {getSkillCategory(skill.name)}
                      </span>
                    </div>
                  </div>
                  <span className="text-sm font-bold font-mono bg-gray-100 px-3 py-1 rounded-lg text-black">
                    {skill.percentage}%
                  </span>
                </div>

                {/* Animated Progress Bar */}
                <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-linear-to-r from-gray-800 via-black to-blue-600 rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: isVisible ? `${skill.percentage}%` : '0%'
                    }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
