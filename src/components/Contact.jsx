import React, { useState } from 'react';
import { FaEnvelope, FaGithub, FaInstagram, FaCopy, FaCheck, FaPaperPlane, FaArrowUp } from 'react-icons/fa';
import { contact } from '../data/contact';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

function Contact() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const observerResult = useIntersectionObserver({ threshold: 0.15 });
  const ref = Array.isArray(observerResult) ? observerResult[0] : observerResult?.ref;
  const isVisible = Array.isArray(observerResult) ? observerResult[1] : (observerResult?.isIntersecting ?? true);

  const email = "ams341.almaghrabi@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getIcon = (label) => {
    if (label.toLowerCase().includes('email')) return <FaEnvelope />;
    if (label.toLowerCase().includes('github')) return <FaGithub />;
    if (label.toLowerCase().includes('instagram')) return <FaInstagram />;
    return null;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    e.target.reset();
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative pt-24 pb-12 px-6 bg-gray-50/70 overflow-hidden"
    >
      {/* Background Glows */}
      <div className="absolute top-10 left-1/3 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-20 right-1/3 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full">
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-black mt-4 tracking-tight">
            Let's Work Together
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto mt-4 text-base md:text-lg">
            Have a project in mind or just want to say hi? Feel free to reach out through any of the platforms below.
          </p>
        </div>

        {/* Main Contact Card */}
        <div
          className={`bg-white rounded-3xl p-8 md:p-12 border border-gray-200/80 shadow-sm transition-all duration-700 delay-150 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

            {/* Left Side: Direct Links & Copy Email */}
            <div className="lg:col-span-6 space-y-6">
              <h3 className="text-2xl font-bold text-black">
                Connect Directly
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                I'm currently open for freelance projects, collaborations, and frontend opportunities. Click below to connect or copy my email directly.
              </p>

              {/* Copy Email Box */}
              <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-xl p-3.5">
                <span className="text-sm font-mono text-gray-700 truncate pr-2">
                  {email}
                </span>
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center space-x-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-semibold text-black hover:border-black transition-all cursor-pointer shrink-0"
                >
                  {copied ? (
                    <>
                      <FaCheck className="text-green-600" />
                      <span className="text-green-600">Copied!</span>
                    </>
                  ) : (
                    <>
                      <FaCopy />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Dynamic Buttons from contact.js */}
              <div className="flex flex-wrap gap-3 pt-2">
                {contact.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    target={item.href.startsWith('mailto:') ? '_self' : '_blank'}
                    rel="noopener noreferrer"
                    className={`${item.className} inline-flex items-center space-x-2`}
                  >
                    {getIcon(item.label)}
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Right Side: Quick Message Form */}
            <div className="lg:col-span-6 bg-gray-50/70 rounded-2xl p-6 border border-gray-200/70">
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-black transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-black transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows="3"
                    required
                    placeholder="Tell me about your project..."
                    className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-black transition-colors resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-black text-white font-medium rounded-xl hover:bg-gray-800 transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>{submitted ? "Message Sent!" : "Send Message"}</span>
                  <FaPaperPlane className="text-xs" />
                </button>
              </form>
            </div>

          </div>
        </div>

        {/* Footer & Back to Top */}
        <footer className="mt-16 pt-8 border-t border-gray-200/80 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Ahmed.Dev. All rights reserved.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center space-x-2 text-gray-700 hover:text-black font-medium transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <FaArrowUp className="text-xs" />
          </button>
        </footer>
      </div>
    </section>
  );
}

export default Contact;
