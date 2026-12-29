import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaVuejs,
  FaLinux,
  FaEdge
} from 'react-icons/fa';

import {VscVscode} from 'react-icons/vsc';
import {RiTailwindCssFill, RiNextjsFill } from "react-icons/ri";
import {IoLogoJavascript} from 'react-icons/io';


export const skills = [
  { name: "HTML5", icon: FaHtml5, percentage: 95 },
  { name: "CSS3", icon: FaCss3Alt, percentage: 90 },
  { name: "JavaScript", icon: IoLogoJavascript, percentage: 85 },
  { name: "React.js", icon: FaReact, percentage: 90 },
  { name: "Tailwind CSS", icon: RiTailwindCssFill, percentage: 95 },
  { name: "Vue.js", icon: FaVuejs, percentage: 75 },
  { name: "Next.js", icon: RiNextjsFill, percentage: 80 },
  { name: "Linux", icon: FaLinux, percentage: 85 },
  { name: "VS Code", icon: VscVscode, percentage: 95 },
  { name: "Microsoft Edge", icon: FaEdge, percentage: 90 }
];
