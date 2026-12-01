import React from 'react';
import { FaReact, FaHtml5, FaCss3Alt, FaBootstrap, FaJsSquare, FaPython, FaLaravel, FaJava } from 'react-icons/fa';
import { SiTailwindcss, SiTypescript, SiGo, SiSupabase, SiMysql, SiFlutter, SiKotlin } from 'react-icons/si';
import { RiNextjsFill } from 'react-icons/ri';
import { IoLogoFirebase } from 'react-icons/io5';

export type SkillItem = {
  name: string;
  icon: React.ReactNode;
  /** What the tool is, in a few words. */
  role: string;
  /** Official site, used by the logo loop. */
  href: string;
  /** Brand color shown when the logo is hovered in the loop. */
  brand?: string;
  /** Project tag names that refer to this tool, when they differ from `name`. */
  aliases?: string[];
};

export type SkillGroup = {
  category: string;
  summary: string;
  items: SkillItem[];
};

export const skills: SkillGroup[] = [
  {
    category: 'Frontend',
    summary: 'Interfaces for the web, from markup to typed React apps',
    items: [
      { name: 'React', icon: <FaReact />, role: 'Component-based UI library', href: 'https://react.dev', brand: '#61dafb' },
      { name: 'Next.js', icon: <RiNextjsFill />, role: 'React framework, routing and rendering', href: 'https://nextjs.org', aliases: ['NextJS'] },
      { name: 'TypeScript', icon: <SiTypescript />, role: 'JavaScript with static types', href: 'https://www.typescriptlang.org', brand: '#3178c6' },
      { name: 'JavaScript', icon: <FaJsSquare />, role: 'Language of the browser', href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', brand: '#f7df1e' },
      { name: 'Tailwind', icon: <SiTailwindcss />, role: 'Utility-first CSS', href: 'https://tailwindcss.com', brand: '#38bdf8' },
      { name: 'Bootstrap', icon: <FaBootstrap />, role: 'CSS component framework', href: 'https://getbootstrap.com', brand: '#7952b3' },
      { name: 'HTML', icon: <FaHtml5 />, role: 'Page structure and semantics', href: 'https://developer.mozilla.org/en-US/docs/Web/HTML', brand: '#e34f26' },
      { name: 'CSS', icon: <FaCss3Alt />, role: 'Layout and styling', href: 'https://developer.mozilla.org/en-US/docs/Web/CSS', brand: '#2965f1' },
    ],
  },
  {
    category: 'Backend',
    summary: 'APIs, data and automation behind the apps',
    items: [
      { name: 'Golang', icon: <SiGo />, role: 'APIs with Go Fiber', href: 'https://go.dev', brand: '#00add8', aliases: ['Go'] },
      { name: 'Laravel', icon: <FaLaravel />, role: 'PHP framework, Laravel 12', href: 'https://laravel.com', brand: '#ff2d20' },
      { name: 'Python', icon: <FaPython />, role: 'Scripting and automation', href: 'https://www.python.org', brand: '#ffd43b' },
      { name: 'MySQL', icon: <SiMysql />, role: 'Relational database', href: 'https://www.mysql.com', brand: '#4479a1' },
      { name: 'Supabase', icon: <SiSupabase />, role: 'Postgres backend, auth and storage', href: 'https://supabase.com', brand: '#3ecf8e' },
      { name: 'Firebase', icon: <IoLogoFirebase />, role: 'Auth, database and hosting', href: 'https://firebase.google.com', brand: '#ffca28' },
    ],
  },
  {
    category: 'Mobile',
    summary: 'Android and cross-platform apps',
    items: [
      { name: 'Flutter', icon: <SiFlutter />, role: 'Cross-platform apps from one codebase', href: 'https://flutter.dev', brand: '#54c5f8' },
      { name: 'Kotlin', icon: <SiKotlin />, role: 'Native Android', href: 'https://kotlinlang.org', brand: '#7f52ff' },
      { name: 'Java', icon: <FaJava />, role: 'Android and the JVM', href: 'https://dev.java', brand: '#f89820' },
    ],
  },
];

export const projects = [
  {
    id: 'task-tracker-loco21pro',
    title: 'Task Tracker Loco21Pro',
    description:
      'Website tracking tugas untuk pelaksanaan event Loco21Pro. Memudahkan koordinasi dan pemantauan progres tugas antar divisi secara real-time.',
    longDescription:
      'Task Tracker Loco21Pro adalah sistem manajemen tugas berbasis web yang dirancang khusus untuk mendukung pelaksanaan event Loco21Pro. Aplikasi ini memungkinkan koordinator event memantau perkembangan tugas setiap divisi secara real-time, mengatur prioritas pekerjaan, dan memastikan semua tanggung jawab terlaksana tepat waktu. Dilengkapi dengan fitur notifikasi, pelaporan progres, dan manajemen anggota tim.',
    tags: ['NextJS', 'React', 'ExpressJS'],
    image: '/project/tasktrackerloco/loco.png',
    status: 'Done' as const,
    gradient: 'from-zinc-950 to-zinc-900',
  },
  {
    id: 'bot-auto-click',
    title: 'Bot Auto Click',
    description:
      'Sistem Bot Auto Click untuk Android Virtual Device (AVD). Mengotomatiskan interaksi layar pada emulator Android secara presisi dan efisien.',
    longDescription:
      'Bot Auto Click adalah sistem otomatisasi yang dirancang untuk Android Virtual Device (AVD). Bot ini mampu mengeksekusi serangkaian aksi klik, gestur, dan input teks secara otomatis pada emulator Android dengan ketepatan koordinat yang tinggi. Cocok untuk keperluan pengujian aplikasi, simulasi interaksi pengguna, dan otomatisasi tugas berulang pada lingkungan Android tanpa memerlukan intervensi manual.',
    tags: ['Python', 'ADB', 'Android Studio', 'AVD'],
    image: '/project/botAutoClick/Autoclick.png',
    status: 'On Progress' as const,
    gradient: 'from-zinc-900 to-zinc-950',
  },
  {
    id: 'Comopay',
    title: 'Comopay - Sport Booking System',
    description:
      'Aplikasi sistem booking online yang di lengkapi fitur wallet sebagai cost untuk melakukan booking',
    longDescription:
      'Aplikasi ini adalah platform pemesanan layanan (booking) modern yang dirancang untuk memberikan pengalaman transaksi yang cepat, aman, dan tanpa hambatan. Menggabungkan kemudahan penjadwalan dengan sistem pembayaran terpusat melalui fitur In-App Wallet, platform ini secara efektif menghilangkan kerumitan proses pembayaran manual dan mempercepat konfirmasi pesanan.',
    tags: ['Golang', 'Flutter', 'NextJS'],
    image: '/project/comopay/c4.png',
    status: 'On Progress' as const,
    gradient: 'from-zinc-900 to-zinc-950',
  },
];

export type Project = (typeof projects)[number];

export const navItems = [
  {
    label: 'home',
    href: '#hero',
    ariaLabel: 'Home',
    rotation: -8,
    bgColor: '#18181b',
    textColor: '#fafafa',
    hoverStyles: { bgColor: '#1d4ed8', textColor: '#ffffff' }
  },
  {
    label: 'skills',
    href: '#skills',
    ariaLabel: 'Skills',
    rotation: 8,
    bgColor: '#18181b',
    textColor: '#fafafa',
    hoverStyles: { bgColor: '#1d4ed8', textColor: '#ffffff' }
  },
  {
    label: 'projects',
    href: '#projects',
    ariaLabel: 'Projects',
    rotation: -8,
    bgColor: '#18181b',
    textColor: '#fafafa',
    hoverStyles: { bgColor: '#1d4ed8', textColor: '#ffffff' }
  },
  {
    label: 'contact',
    href: 'mailto:hello@potah.dev',
    ariaLabel: 'Contact',
    rotation: 8,
    bgColor: '#18181b',
    textColor: '#fafafa',
    hoverStyles: { bgColor: '#1d4ed8', textColor: '#ffffff' }
  }
];

/** Short names of the projects whose tags mention this tool, e.g. "Comopay". */
export function projectsUsing(item: SkillItem): string[] {
  const names = [item.name, ...(item.aliases ?? [])].map((n) => n.toLowerCase());
  return projects
    .filter((project) => project.tags.some((tag) => names.includes(tag.toLowerCase())))
    .map((project) => project.title.split(' - ')[0]);
}
