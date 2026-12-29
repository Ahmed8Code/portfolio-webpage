import React, { useState, useEffect } from 'react';
import { CiMenuBurger } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";

function Nav() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      const navHeight = 60;
      const elementPosition = element.offsetTop - navHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
      closeMobileMenu(); // يقفل القائمة تلقائياً بعد ما تضغط على أي قسم
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "#home", title: "Home" },
    { href: "#about", title: "About" },
    { href: "#services", title: "Services" },
    { href: "#skills", title: "Skills" },
    { href: "#contact", title: "Contact" }
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled || isMobileMenuOpen ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* الشعار */}
          <div
            className="text-xl font-bold text-black transition-colors cursor-pointer hover:opacity-80"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              closeMobileMenu();
            }}
          >
            Ahmed.Dev
          </div>

          {/* قائمة الكمبيوتر (Desktop Menu) */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`transition-colors ${isScrolled ? 'text-gray-600 hover:text-black' : 'text-gray-700 hover:text-black'}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
              >
                {item.title}
              </a>
            ))}
          </div>

          {/* زر فتح وإغلاق قائمة الجوال (Mobile Menu Button) */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMobileMenu}
              className="text-2xl text-black focus:outline-none cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <IoMdClose /> : <CiMenuBurger />}
            </button>
          </div>
        </div>

        {/* الروابط المنسدلة للجوال (Mobile Menu Dropdown) */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 flex flex-col space-y-4 border-t border-gray-100 pt-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-gray-700 hover:text-black font-medium transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
              >
                {item.title}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Nav;
