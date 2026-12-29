import { FaGithub, FaDiscord, FaInstagram, FaTwitter } from 'react-icons/fa';

export const home = {
  greeting: "Hello There 😊 I'm",
  name: "Ahmed Almaghrabi",
  roles: [
    "Frontend Developer",
    "UI/UX Designer",
    "Coder",
    "React Developer",
    "Blogger",
    "Add-On Developer"
  ],
  description: "I build modern, responsive, and user-centric web applications. Specializing in React, JavaScript, HTML, CSS, and Tailwind CSS, I turn creative UI/UX designs into clean, functional, and interactive digital experiences.",
  stauts: [
    { number: "6+", label: "Years Experience" },
    { number: "25+", label: "Projects Completed" },
    { number: "100%", label: "Client Satisfaction" }
  ],
  socialLinks: [
    {
      name: "Github",
      link: "https://github.com/Ahmed8Code",
      icon: FaGithub,
    },

    {
      name: "Discord",
      link: "https://discord.com/users/1528651800431824988",
      icon: FaDiscord,
    },

    {
      name: "Instagram",
      link: "https://instagram.com/ams111.dev",
      icon: FaInstagram,
    },

    {
      name: "twitter",
      link: "https://x.com/Ahmed_Devloper",
      icon: FaTwitter
    }
  ]
}
