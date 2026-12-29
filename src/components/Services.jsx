import React from 'react';
import { FaLaptopCode, FaMobileAlt, FaPaintBrush, FaServer, FaRocket, FaTools } from 'react-icons/fa';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

function Services() {
  const observerResult = useIntersectionObserver({ threshold: 0.1 });
  const ref = Array.isArray(observerResult) ? observerResult[0] : observerResult?.ref;
  const isVisible = Array.isArray(observerResult) ? observerResult[1] : (observerResult?.isIntersecting ?? true);

  const services = [
    {
      icon: FaLaptopCode,
      title: "Frontend Development",
      desc: "Building fast, interactive, and modern single-page web applications using React, Next.js, and Tailwind CSS."
    },
    {
      icon: FaPaintBrush,
      title: "UI/UX Design & Prototyping",
      desc: "Crafting clean, user-friendly interfaces with smooth animations and attention to every visual detail."
    },
    {
      icon: FaMobileAlt,
      title: "Responsive Web Design",
      desc: "Ensuring your website looks and works flawlessly across desktops, tablets, and mobile screens."
    },
    {
      icon: FaServer,
      title: "API Integration & Backend",
      desc: "Connecting frontends seamlessly with RESTful APIs, databases, and authentication systems."
    },
    {
      icon: FaRocket,
      title: "Performance & SEO Optimization",
      desc: "Speeding up load times, optimizing core web vitals, and improving search engine visibility."
    },
    {
      icon: FaTools,
      title: "Maintenance & Support",
      desc: "Providing continuous updates, bug fixes, and feature enhancements to keep your site running smoothly."
    }
  ];

  return (
    <section
      id="services"
      ref={ref}
      className="relative py-24 px-6 bg-white overflow-hidden"
    >
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full">
            What I Do
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-black mt-4 tracking-tight">
            Services & Solutions
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4 text-base md:text-lg">
            Delivering end-to-end web development solutions tailored to bring your ideas to life with modern technologies.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                style={{ transitionDelay: `${index * 100}ms` }}
                className={`bg-gray-50/60 hover:bg-white rounded-2xl p-8 border border-gray-200/80 hover:border-black shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-500 group ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <div className="w-14 h-14 bg-white border border-gray-200 rounded-xl flex items-center justify-center text-2xl text-black mb-6 group-hover:bg-black group-hover:text-white group-hover:border-black transition-colors duration-300">
                  <Icon />
                </div>
                <h3 className="text-xl font-bold text-black mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
