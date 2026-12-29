import React from 'react';
import { FaCode, FaRocket, FaLightbulb, FaTerminal } from 'react-icons/fa';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

function About() {
  const observerResult = useIntersectionObserver({ threshold: 0.15 });
  const ref = Array.isArray(observerResult) ? observerResult[0] : observerResult?.ref;
  const isVisible = Array.isArray(observerResult) ? observerResult[1] : (observerResult?.isIntersecting ?? true);

  const principles = [
    {
      icon: FaCode,
      title: "Clean & Scalable Code",
      desc: "Writing maintainable, modular, and well-structured code built to scale without technical debt."
    },
    {
      icon: FaRocket,
      title: "High Performance",
      desc: "Delivering fast load times, smooth animations, and seamless responsiveness across all devices."
    },
    {
      icon: FaLightbulb,
      title: "Creative Problem Solving",
      desc: "Turning complex requirements into intuitive, modern, and user-centered digital interfaces."
    }
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-24 px-6 bg-gray-50/70 overflow-hidden"
    >
      {/* Subtle Background Glows */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-purple-400/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full">
            About Me
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-black mt-4 tracking-tight">
            Beyond Just Writing Code
          </h2>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

          {/* Left Main Card: Bio + Terminal */}
          <div
            className={`lg:col-span-7 bg-white rounded-2xl p-8 border border-gray-200/80 shadow-sm hover:shadow-md transition-all duration-700 delay-150 transform flex flex-col justify-between ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div>
              <div className="flex items-center space-x-2 text-gray-400 mb-6">
                <FaTerminal className="text-black" />
                <span className="text-xs font-mono uppercase tracking-widest">developer_profile.json</span>
              </div>

              <h3 className="text-2xl font-bold text-black mb-4">
                Hey! I'm Ahmed — A Developer Who Loves Crafting Digital Experiences.
              </h3>

              <p className="text-gray-600 leading-relaxed mb-6">
                I bridge the gap between modern UI/UX design and clean engineering to build fast, responsive, and engaging web applications. My focus goes beyond making things look good—I care deeply about performance, accessibility, and writing code that lasts.
              </p>
            </div>

            {/* Mini Terminal Box */}
            <div className="bg-gray-900 text-gray-100 rounded-xl p-4 font-mono text-xs md:text-sm overflow-x-auto">
              <div className="flex items-center space-x-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
              </div>
              <p className="text-green-400">$ whoami</p>
              <p className="text-gray-300 mt-1">
                &gt; Full-Stack Minded | UI/UX Enthusiast | Problem Solver 🚀
              </p>
            </div>
          </div>

          {/* Right Side Cards: Core Principles */}
          <div className="lg:col-span-5 flex flex-col gap-4 justify-between">
            {principles.map((item, index) => {
              const Icon = item.icon;
              const delays = ['delay-200', 'delay-300', 'delay-500'];
              return (
                <div
                  key={index}
                  className={`bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm hover:border-black hover:-translate-y-1 transition-all duration-700 ${delays[index]} transform group ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-gray-100 rounded-xl text-black group-hover:bg-black group-hover:text-white transition-colors">
                      <Icon className="text-xl" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-black mb-1">
                        {item.title}
                      </h4>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
