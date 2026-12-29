import React, { useState, useEffect } from 'react';
import { home } from '../data/Hero';

function Hero() {
  const [text, setText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // تأثير الكتابة المتحركة (Typewriter Effect)
  useEffect(() => {
    const currentRole = home.roles[roleIndex];
    const typingSpeed = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(currentRole.substring(0, text.length + 1));
        if (text === currentRole) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setText(currentRole.substring(0, text.length - 1));
        if (text === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % home.roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      const navHeight = 60;
      window.scrollTo({
        top: element.offsetTop - navHeight,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-6 overflow-hidden bg-white"
    >
      {/* إضاءات الخلفية الناعمة (Glowing Background Visuals) */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl z-0 pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-400/20 rounded-full blur-3xl z-0 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-300/15 rounded-full blur-3xl z-0 pointer-events-none"></div>

      {/* المحتوى المتوسط */}
      <div className="relative z-10 max-w-4xl mx-auto w-full text-center flex flex-col items-center">
        {/* التحية */}
        <p className="text-lg font-medium text-gray-600 mb-3">
          {home.greeting}
        </p>

        {/* الاسم */}
        <h1 className="text-4xl md:text-6xl font-bold text-black mb-4 tracking-tight">
          {home.name}
        </h1>

        {/* المسميات الوظيفية المتحركة */}
        <div className="text-2xl md:text-3xl font-semibold text-gray-700 mb-6 h-10 flex items-center justify-center">
          <span>I'm a </span>
          <span className="text-black ml-2 border-r-2 border-black pr-1 animate-pulse">
            {text}
          </span>
        </div>

        {/* الوصف */}
        <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8 max-w-2xl">
          {home.description}
        </p>

        {/* الأزرار */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <button
            onClick={() => scrollToSection('#projects')}
            className="px-7 py-3 bg-black text-white font-medium rounded-lg hover:bg-gray-800 hover:shadow-lg transition-all cursor-pointer"
          >
            View My Work
          </button>
          <button
            onClick={() => scrollToSection('#contact')}
            className="px-7 py-3 bg-white/80 backdrop-blur-sm border border-black text-black font-medium rounded-lg hover:bg-black hover:text-white transition-all cursor-pointer"
          >
            Contact Me
          </button>
        </div>

        {/* أيقونات التواصل الاجتماعي */}
        <div className="flex items-center justify-center space-x-6 mb-12">
          {home.socialLinks.map((social, index) => {
            const IconComponent = social.icon;
            return (
              <a
                key={index}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="text-2xl text-gray-700 hover:text-black hover:scale-110 transition-all"
              >
                <IconComponent />
              </a>
            );
          })}
        </div>

        {/* الإحصائيات (stauts) */}
        <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200/80 w-full max-w-xl">
          {home.stauts.map((stat, index) => (
            <div key={index} className="text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-black">
                {stat.number}
              </h3>
              <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
