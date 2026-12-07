"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Cpu,
  Code2,
  Layers3,
  Mail,
  ArrowLeft,
  ArrowUpLeft,
  Menu,
  X,
  BriefcaseBusiness,
  Sparkles,
  Monitor,
  ChevronDown,
  Globe,
  Terminal,
  Database,
  ExternalLink,
} from "lucide-react";

import ContactForm from "@/components/ContactForm";

const skills = [
  { name: "HTML / CSS / JavaScript", category: "Frontend", icon: Code2 },
  { name: "TypeScript", category: "Programming", icon: Terminal },
  { name: "React.js / Next.js", category: "Frontend Framework", icon: Layers3 },
  { name: "Node.js", category: "Backend", icon: Cpu },
  { name: "Python / Django", category: "Backend Framework", icon: Database },
  { name: "DRF / Express.js", category: "API Development", icon: Globe },
];

const projects = [
  {
    number: "01",
    title: "چاپخانه مجتبی",
    subtitle: "Mojtaba Printing House",
    description: "طراحی و توسعه وب‌سایت حرفه‌ای برای چاپخانه مجتبی با امکان سفارش آنلاین، نمایش محصولات چاپی و رابط کاربری مدرن.",
    tags: ["Next.js", "UI/UX", "Responsive"],
    link: "https://chapmojtaba.ir",
    image: "/portfolio/chapmojtaba.jpg",
    icon: Monitor,
  },
  {
    number: "02",
    title: "ویلا پلاس",
    subtitle: "VilaPlus",
    description: "سایت معرفی و رزرو ویلا و اقامتگاه‌های گردشگری با طراحی زیبا و تجربه کاربری روان.",
    tags: ["Web Development", "Tourism", "Responsive"],
    link: "https://vilaplus.aliashouri.ir",
    image: "/portfolio/vilaplus.jpg",
    icon: Globe,
  },
  {
    number: "03",
    title: "آلیـنبورگ",
    subtitle: "Alinborg",
    description: "طراحی سایت اختصاصی برای برند یا کسب‌وکار با تمرکز بر هویت بصری و تجربه کاربری مدرن.",
    tags: ["Next.js", "Branding", "UI/UX"],
    link: "https://alinborg.aliashouri.ir",
    image: "/portfolio/alinborg.jpg",
    icon: Sparkles,
  },
  {
    number: "04",
    title: "عباس ویلا",
    subtitle: "Abbas Villa",
    description: "وب‌سایت معرفی ویلا و خدمات اقامتی با گالری تصاویر و امکان ارتباط سریع.",
    tags: ["Web Design", "Hospitality", "Responsive"],
    link: "https://abbasvilla.aliashouri.ir",
    image: "/portfolio/abbasvilla.jpg",
    icon: Monitor,
  },
  {
    number: "05",
    title: "ای‌بای‌کیپر",
    subtitle: "EBikeeper",
    description: "پلتفرم یا وب‌سایت مرتبط با دوچرخه برقی و خدمات نگهداری و اجاره.",
    tags: ["Web App", "IoT", "Responsive"],
    link: "https://ebikeeper.aliashouri.ir",
    image: "/portfolio/ebikeeper.jpg",
    icon: Cpu,
  },
  {
    number: "06",
    title: "رویال لند",
    subtitle: "Royal Land",
    description: "طراحی سایت املاک و مستغلات با تمرکز بر نمایش پروژه‌ها و امکانات.",
    tags: ["Real Estate", "UI/UX", "Next.js"],
    link: "https://royalland.aliashouri.ir",
    image: "/portfolio/royalland.jpg",
    icon: Globe,
  },
  {
    number: "07",
    title: "کاملیا",
    subtitle: "Kamelia",
    description: "وب‌سایت اختصاصی با طراحی زیبا و مدرن برای کسب‌وکار یا برند کاملیا.",
    tags: ["Web Design", "Branding", "Responsive"],
    link: "https://kamelia.aliashouri.ir",
    image: "/portfolio/kamelia.jpg",
    icon: Sparkles,
  },
  {
    number: "08",
    title: "تالار الهه شهر",
    subtitle: "Talar Elahe Shahr",
    description: "سایت معرفی تالار و سالن برگزاری مراسم با گالری و اطلاعات تماس.",
    tags: ["Event Venue", "UI/UX", "Responsive"],
    link: "https://talar-elahe-shahr.aliashouri.ir",
    image: "/portfolio/talar-elahe-shahr.jpg",
    icon: Monitor,
  },
  {
    number: "09",
    title: "ترمینال",
    subtitle: "Terminal",
    description: "پروژه تعاملی یا داشبورد با ظاهر ترمینال و طراحی مدرن.",
    tags: ["Interactive", "UI", "Next.js"],
    link: "https://terminal.aliashouri.ir",
    image: "/portfolio/terminal.jpg",
    icon: Terminal,
  },
  {
    number: "10",
    title: "بهرام بستنی",
    subtitle: "Bahram Bastani",
    description: "وب‌سایت کافه یا بستنی‌فروشی با منو و طراحی جذاب برای مشتریان.",
    tags: ["Cafe", "Food", "Responsive"],
    link: "https://bahram-bastani.aliashouri.ir",
    image: "/portfolio/bahram-bastani.jpg",
    icon: Sparkles,
  },
  {
    number: "11",
    title: "تک‌گیگ",
    subtitle: "TakGig",
    description: "پلتفرم یا سایت مرتبط با گیگ‌اکانومی و خدمات فریلنسری.",
    tags: ["Platform", "Web App", "UI/UX"],
    link: "https://takgig.aliashouri.ir",
    image: "/portfolio/takgig.jpg",
    icon: Layers3,
  },
  {
    number: "12",
    title: "سایبرکوین",
    subtitle: "CyberCoin",
    description: "پروژه مرتبط با ارز دیجیتال یا کریپتو با رابط کاربری مدرن.",
    tags: ["Crypto", "Web3", "Next.js"],
    link: "https://cybercoin.aliashouri.ir",
    image: "/portfolio/cybercoin.jpg",
    icon: Database,
  },
  {
    number: "13",
    title: "میسا کافه",
    subtitle: "Maysa Cafe",
    description: "طراحی سایت کافه میسا با منوی دیجیتال و فضای بصری گرم.",
    tags: ["Cafe", "Hospitality", "Responsive"],
    link: "https://maysa-cafe.aliashouri.ir",
    image: "/portfolio/maysa-cafe.jpg",
    icon: Monitor,
  },
  {
    number: "14",
    title: "آرکا هوم",
    subtitle: "Arka Home",
    description: "وب‌سایت فروشگاهی یا معرفی محصولات خانگی و دکوراسیون.",
    tags: ["E-commerce", "Home", "UI/UX"],
    link: "https://arkahome.aliashouri.ir",
    image: "/portfolio/arkahome.jpg",
    icon: Globe,
  },
  {
    number: "15",
    title: "رستوران آرکاداش",
    subtitle: "Arkadas Restaurant",
    description: "سایت رستوران با منو، رزرو و طراحی جذاب برای مشتریان.",
    tags: ["Restaurant", "Food", "Responsive"],
    link: "https://arkadas-restaurant.aliashouri.ir",
    image: "/portfolio/arkadas-restaurant.jpg",
    icon: Sparkles,
  },
  {
    number: "16",
    title: "سایبر ای‌آی",
    subtitle: "CyberAI",
    description: "پروژه مرتبط با هوش مصنوعی با رابط کاربری پیشرفته.",
    tags: ["AI", "Web App", "Next.js"],
    link: "https://cyberai.aliashouri.ir",
    image: "/portfolio/cyberai.jpg",
    icon: Cpu,
  },
  {
    number: "17",
    title: "سیمپلوت راک اسپرینگز",
    subtitle: "Simplot Rock Springs",
    description: "وب‌سایت شرکتی یا صنعتی با طراحی حرفه‌ای و اطلاعات جامع.",
    tags: ["Corporate", "Industry", "Responsive"],
    link: "https://simplot-rock-springs.aliashouri.ir",
    image: "/portfolio/simplot-rock-springs.jpg",
    icon: BriefcaseBusiness,
  },
  {
    number: "18",
    title: "ات کافه",
    subtitle: "At Cafe",
    description: "طراحی سایت کافه با فضای مدرن و تمرکز بر تجربه کاربری.",
    tags: ["Cafe", "UI/UX", "Responsive"],
    link: "https://at-cafe.aliashouri.ir",
    image: "/portfolio/at-cafe.jpg",
    icon: Monitor,
  },
  {
    number: "19",
    title: "علی آشوری",
    subtitle: "Ali Ashouri Portfolio",
    description: "سایت شخصی و نمونه‌کارهای علی آشوری، توسعه‌دهنده وب.",
    tags: ["Portfolio", "Personal", "Next.js"],
    link: "https://aliashouri.ir",
    image: "/portfolio/aliashouri.jpg",
    icon: Code2,
  },
];

const sectionLinks = [
  { href: "#about", label: "درباره من" },
  { href: "#skills", label: "مهارت‌ها" },
  { href: "#experience", label: "تجربه کاری" },
  { href: "#projects", label: "نمونه‌کارها" },
];

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-2 text-xs font-semibold text-blue-600 dark:text-blue-300">
        <Sparkles size={14} />
        {eyebrow}
      </span>

      <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>

      <p className="mt-5 text-sm leading-8 text-slate-600 dark:text-slate-400 sm:text-base">{description}</p>
    </div>
  );
}

function ProjectPreview({ image, title }: { image: string; title: string }) {
  return (
    <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-900 sm:h-52">
      <Image
        src={image}
        alt={`پیش‌نمایش ${title}`}
        fill
        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 24 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <main
      dir="rtl"
      className="min-h-screen overflow-hidden bg-white text-slate-800 selection:bg-blue-500 selection:text-white dark:bg-[#080d18] dark:text-slate-200"
    >
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-2xl dark:border-white/[0.07] dark:bg-[#080d18]/80">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#about" aria-label="بازگشت به ابتدای صفحه" className="group flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-sm font-black text-white shadow-lg shadow-blue-600/20 transition group-hover:rotate-3 group-hover:scale-105">
              AA
            </span>

            <span>
              <span className="block text-base font-black text-slate-900 dark:text-white">علی آشوری</span>
              <span className="block text-[10px] font-medium tracking-[0.18em] text-slate-500">WEB DEVELOPER</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {sectionLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-600 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 sm:inline-flex"
          >
            <Mail size={16} />
            شروع همکاری
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 dark:border-white/10 dark:text-white md:hidden"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-[#0b1220] md:hidden">
            {sectionLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-4 py-3 text-sm font-medium transition hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-white/5"
              >
                {item.label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white"
            >
              <Mail size={16} />
              ارتباط با من
            </a>
          </nav>
        )}
      </header>

      {/* Hero Banner */}
      <section
        id="about"
        className="relative min-h-[100svh] overflow-hidden bg-[#070b14] pt-[72px]"
      >
        {/* Background Image — person locked on the LEFT, never flipped */}
        <div className="absolute inset-0">
          <Image
            src="/hero-banner.jpg"
            alt="علی آشوری - توسعه‌دهنده وب"
            fill
            priority
            className="object-cover object-[15%_center] sm:object-[18%_center] lg:object-[20%_center]"
            sizes="100vw"
          />
          {/* Overlay: transparent on LEFT (face clear), dark on RIGHT (text readable) */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent from-0% via-[#070b14]/25 via-45% to-[#070b14]/96 to-100%" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070b14]/80 via-transparent to-[#070b14]/25" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_40%,rgba(37,99,235,0.12),transparent_50%)]" />
        </div>

        {/* Content on visual RIGHT (in RTL, justify-start places content on the right) */}
        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-72px)] max-w-7xl items-center justify-start px-5 py-14 sm:px-8 lg:py-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: reduceMotion ? 0 : 0.1 },
              },
            }}
            className="w-full max-w-lg space-y-7 text-right sm:max-w-xl lg:max-w-[28rem]"
          >
            {/* Status badges */}
            <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-end gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-slate-300 backdrop-blur-md">
                SOFTWARE ENGINEER
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-3 py-1.5 text-[11px] font-medium text-blue-200 backdrop-blur-md">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-50" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-blue-400" />
                </span>
                Available for work
              </span>
            </motion.div>

            {/* Heading */}
            <motion.div variants={fadeUp} className="space-y-3">
              <p className="text-sm font-medium tracking-wide text-slate-400 sm:text-base">
                سلام، من
              </p>
              <h1 className="text-4xl font-black leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl">
                علی{" "}
                <span className="bg-gradient-to-l from-blue-400 via-sky-300 to-blue-200 bg-clip-text text-transparent">
                  آشوری
                </span>
              </h1>
              <p className="max-w-md text-base leading-8 text-slate-300/90 sm:text-[17px] sm:leading-9">
                توسعه‌دهنده فول‌استک و مهندس نرم‌افزار.
                <br className="hidden sm:block" />
                ساخت محصولات دیجیتال مدرن، سریع و دقیق.
              </p>
            </motion.div>

            {/* Glass skill chips */}
            <motion.div variants={fadeUp} className="flex flex-wrap justify-end gap-2.5">
              {[
                { label: "Full-Stack", icon: Code2 },
                { label: "Next.js / React", icon: Layers3 },
                { label: "UI Engineering", icon: Monitor },
              ].map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2 text-xs font-medium text-slate-200 backdrop-blur-md transition hover:border-blue-400/35 hover:bg-white/[0.1]"
                >
                  <item.icon size={13} className="text-blue-300" />
                  {item.label}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-end gap-3 pt-1">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-blue-500/40"
              >
                مشاهده نمونه‌کارها
                <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white/25 hover:bg-white/[0.08]"
              >
                <Mail size={15} />
                تماس با من
              </a>
            </motion.div>

            {/* Meta row */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2 border-t border-white/10 pt-6 text-xs text-slate-400"
            >
              <span className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-blue-400" />
                Next.js & Django
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-blue-400" />
                Clean Architecture
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-blue-400" />
                Performance First
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom fade + scroll */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070b14] to-transparent" />
        <a
          href="#skills"
          className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-[10px] tracking-[0.2em] text-slate-500 transition hover:text-slate-300"
        >
          <span>SCROLL</span>
          <ChevronDown size={16} className="animate-bounce opacity-70" />
        </a>
      </section>

      {/* Skills */}
      <section
        id="skills"
        className="border-y border-slate-200/80 bg-slate-50/80 py-24 dark:border-white/[0.06] dark:bg-white/[0.015]"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="TECH STACK"
            title="ابزارهایی برای ساخت ایده‌ها"
            description="تکنولوژی‌هایی که در مسیر توسعه رابط کاربری، سرویس‌های بک‌اند و سیستم‌های نرم‌افزاری استفاده می‌کنم."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill, index) => {
              const Icon = skill.icon;

              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: reduceMotion ? 0 : index * 0.06,
                  }}
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 transition-colors hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/[0.04] dark:border-white/[0.08] dark:bg-white/[0.025] dark:hover:bg-white/[0.045]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:text-blue-400">
                    <Icon size={22} />
                  </span>

                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                      {skill.name}
                    </span>
                    <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">{skill.category}</span>
                  </span>

                  <ArrowUpLeft
                    size={17}
                    className="mr-auto shrink-0 text-slate-300 transition group-hover:text-blue-500"
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="MY JOURNEY"
            title="مسیر حرفه‌ای من"
            description="ترکیبی از دانش نرم‌افزار، سخت‌افزار و توسعه محصولات دیجیتال."
          />

          <div className="mx-auto max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl border border-slate-200/80 bg-slate-50/70 p-6 pr-8 dark:border-white/[0.08] dark:bg-white/[0.025] sm:p-9 sm:pr-12"
            >
              <div className="absolute bottom-8 right-0 top-8 w-1 rounded-l-full bg-gradient-to-b from-blue-500 to-violet-500" />

              <span className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-300">
                <BriefcaseBusiness size={14} />
                ۱۳۹۹ — اکنون
              </span>

              <h3 className="mt-5 text-xl font-black text-slate-900 dark:text-white sm:text-2xl">
                مهندس نرم‌افزار و سخت‌افزار
              </h3>

              <p className="mt-4 text-sm leading-8 text-slate-600 dark:text-slate-400 sm:text-base">
                توسعه سیستم‌های وب با Next.js، پیاده‌سازی سرویس‌های بک‌اند با Django و Node.js و استفاده از دانش
                سخت‌افزاری برای اتصال تجهیزات به نرم‌افزار.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {["Full-stack", "Web Development", "Hardware Integration"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="border-y border-slate-200/80 bg-slate-50/80 py-24 dark:border-white/[0.06] dark:bg-white/[0.015]"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="SELECTED WORK"
            title="پروژه‌هایی که می‌سازم"
            description="نمونه‌هایی از ایده‌ها و راهکارهای نرم‌افزاری؛ با تمرکز بر تجربه کاربری، معماری و عملکرد."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => {
              const Icon = project.icon;
              const hasLink = Boolean(project.link);

              return (
                <motion.article
                  key={project.number}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.5,
                    delay: reduceMotion ? 0 : index * 0.08,
                  }}
                  whileHover={reduceMotion ? undefined : { y: -5 }}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-shadow hover:shadow-2xl hover:shadow-blue-950/[0.06] dark:border-white/[0.08] dark:bg-[#0b1220] dark:hover:shadow-black/20"
                >
                  <ProjectPreview image={project.image} title={project.title} />

                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <span className="text-xs font-bold tracking-widest text-blue-600 dark:text-blue-400">
                        PROJECT / {project.number}
                      </span>
                      <Icon size={19} className="text-slate-400" />
                    </div>

                    <h3 className="text-lg font-black leading-8 text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                      {project.title}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-slate-400">{project.subtitle}</p>

                    <p className="mt-4 flex-1 text-sm leading-7 text-slate-600 dark:text-slate-400">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-slate-100 px-2.5 py-1.5 text-[10px] font-medium text-slate-600 dark:bg-white/[0.06] dark:text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 border-t border-slate-100 pt-4 dark:border-white/[0.08]">
                      {hasLink ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex items-center gap-2 text-sm font-bold text-blue-600 transition hover:text-blue-700 dark:text-blue-400"
                        >
                          مشاهده پروژه
                          <ExternalLink size={15} className="transition-transform group-hover/link:-translate-x-0.5" />
                        </a>
                      ) : (
                        <span className="inline-flex cursor-default items-center gap-2 text-sm font-medium text-slate-400">
                          <Layers3 size={16} />
                          پروژه معرفی‌شده
                        </span>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <p className="mt-8 text-center text-xs leading-7 text-slate-500">
            اسکرین‌شات‌های صفحه اصلی پروژه‌ها. برای مشاهده کامل روی «مشاهده پروژه» کلیک کنید.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative scroll-mt-24 py-24">
        <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-blue-500/[0.07] blur-[100px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="LET'S WORK TOGETHER"
            title="ایده‌ای برای ساختن داری؟"
            description="جزئیات پروژه‌ات را بنویس تا بتوانیم درباره نیازها، امکانات و مسیر اجرای آن صحبت کنیم."
          />

          <div className="mx-auto max-w-2xl">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 bg-slate-50/80 dark:border-white/[0.07] dark:bg-[#060a12]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-8 sm:px-8 md:flex-row">
          <a href="#about" className="text-lg font-black tracking-tight text-slate-900 dark:text-white">
            aliashouri<span className="text-blue-500">.</span>
          </a>

          <p className="text-center text-xs leading-6 text-slate-500">© ۲۰۲۶ علی آشوری. تمامی حقوق محفوظ است.</p>

          <a
            href="#about"
            aria-label="بازگشت به بالای صفحه"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-blue-500/30 hover:text-blue-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"
          >
            <ArrowUpLeft size={19} />
          </a>
        </div>
      </footer>
    </main>
  );
}
