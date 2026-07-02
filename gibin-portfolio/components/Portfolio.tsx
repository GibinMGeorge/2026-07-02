"use client";

import { motion } from "framer-motion";
import {
  ArrowRight, BriefcaseBusiness, CheckCircle2, ChevronRight, CloudCog, Code2,
  Download, ExternalLink, Github, GraduationCap, Linkedin, Mail, MapPin,
  Menu, Moon, ServerCog, Sparkles, Sun, X, Zap
} from "lucide-react";
import { useEffect, useState } from "react";

const nav = ["About", "Experience", "Projects", "Skills", "Education", "Contact"];
const skills = {
  Languages: ["Java", "Python", "JavaScript", "TypeScript", "SQL", "C", "C++"],
  Technologies: ["Spring Boot", "REST APIs", "GraphQL", "Cassandra", "MongoDB", "PostgreSQL", "MySQL", "Kubernetes", "Docker", "Jenkins", "AWS", "Splunk", "Postman"],
  Practices: ["Git", "CI/CD", "Agile", "Scrum", "SDLC"],
};
const projects = [
  {
    index: "01", title: "Heart Attack Risk Prediction System", type: "Cloud ML Platform",
    description: "An end-to-end healthcare analytics platform processing patient records and simulated vital observations to support heart attack risk prediction.",
    detail: "Automated data ingestion, preprocessing, model training, and deployment pipelines across AWS.",
    tech: ["Python", "SageMaker", "S3", "Athena", "SNS", "XGBoost", "Scikit-Learn", "Pandas"],
    accent: "from-indigo-500/25 via-blue-500/10 to-transparent",
  },
  {
    index: "02", title: "AI-Powered Video Content Discovery", type: "Applied AI",
    description: "An intelligent platform that transcribes videos, extracts key topics and phrases, and generates searchable metadata using AWS AI services.",
    detail: "NLP workflows for automated content analysis, classification, and knowledge discovery.",
    tech: ["Python", "AWS Transcribe", "AWS Comprehend", "NLP", "S3", "Machine Learning"],
    accent: "from-cyan-500/20 via-teal-500/10 to-transparent",
  },
  {
    index: "03", title: "Expense Reimbursement System", type: "Full-stack Platform",
    description: "A full-stack platform streamlining employee reimbursement requests, approval workflows, and real-time status tracking.",
    detail: "Secure role-based access, REST APIs, and PostgreSQL-backed data management.",
    tech: ["Java", "Spring Boot", "React", "PostgreSQL", "REST APIs"],
    accent: "from-violet-500/20 via-fuchsia-500/10 to-transparent",
  },
];

const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: .55 },
};

function SectionTitle({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <motion.div {...reveal} className="mb-10 max-w-2xl">
      <p className="mb-3 font-mono text-xs uppercase tracking-[.22em] text-indigo-300">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-[-.035em] text-white md:text-4xl">{title}</h2>
      {copy && <p className="mt-4 leading-7 text-zinc-400">{copy}</p>}
    </motion.div>
  );
}

export default function Portfolio() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");
    const initialTheme = savedTheme === "light" ? "light" : "dark";
    setTheme(initialTheme);
    document.documentElement.classList.toggle("light", initialTheme === "light");
    document.documentElement.classList.toggle("dark", initialTheme === "dark");
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
    document.documentElement.classList.toggle("light", nextTheme === "light");
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
  };

  return (
    <main className="site-bg min-h-screen overflow-hidden">
      <div className="grid-fade pointer-events-none absolute inset-x-0 top-0 h-[820px]" />
      <div className="orb pointer-events-none absolute left-[15%] top-44 h-40 w-40 rounded-full bg-indigo-600/20" />
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/[.06] bg-[#08090c]/75 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#top" className="font-mono text-sm font-semibold tracking-tight text-white">
            GMG<span className="text-indigo-400">.</span>
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-zinc-400 transition hover:text-white">{item}</a>)}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="theme-toggle flex h-9 w-9 items-center justify-center rounded-full border hairline text-zinc-400 transition hover:bg-white/5 hover:text-white"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <a href="mailto:gibinmgeorge18@gmail.com" className="hidden items-center gap-2 rounded-full border hairline px-4 py-2 text-xs font-medium text-zinc-200 transition hover:bg-white/5 md:flex">
              Let&apos;s talk <ArrowRight size={14} />
            </a>
            <button onClick={() => setOpen(!open)} className="rounded-md p-2 text-zinc-300 md:hidden" aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
          </div>
        </div>
        {open && <div className="border-t hairline bg-[#0b0c10] px-5 py-4 md:hidden">{nav.map(item => <a onClick={() => setOpen(false)} key={item} href={`#${item.toLowerCase()}`} className="block py-3 text-zinc-300">{item}</a>)}</div>}
      </nav>

      <section id="top" className="relative mx-auto flex min-h-[790px] max-w-6xl items-center px-5 pb-20 pt-28">
        <div className="relative z-10 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-7 inline-flex items-center gap-2 rounded-full border hairline bg-white/[.03] px-3 py-1.5 text-xs text-zinc-300">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /></span>
            Denver, Colorado · Open to opportunities
          </motion.div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .1 }} className="mb-4 font-mono text-sm text-indigo-300">SOFTWARE ENGINEER</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="text-gradient text-5xl font-semibold leading-[1.03] tracking-[-.055em] sm:text-6xl md:text-8xl">
            Gibin M George
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18, duration: .6 }} className="mt-7 max-w-2xl text-lg leading-8 text-zinc-400 md:text-xl">
            Building scalable enterprise applications, modernizing backend systems, and exploring cloud-powered AI solutions.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .28 }} className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-indigo-100">View projects <ArrowRight size={16} /></a>
            <a href="/Gibin_George_SDE.pdf" download className="flex items-center gap-2 rounded-lg border hairline bg-white/[.03] px-5 py-3 text-sm font-medium text-white transition hover:bg-white/[.07]"><Download size={16} /> Download résumé</a>
            <a href="#contact" className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-zinc-400 transition hover:text-white">Contact me <ChevronRight size={16} /></a>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .55 }} className="mt-16 flex flex-wrap gap-x-7 gap-y-3 font-mono text-[11px] uppercase tracking-widest text-zinc-600">
            {["Java 21", "Spring Boot", "Kubernetes", "AWS", "Distributed Systems"].map(x => <span key={x}>{x}</span>)}
          </motion.div>
        </div>
      </section>

      <section id="about" className="border-y hairline bg-black/10 py-24">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 md:grid-cols-[.8fr_1.2fr]">
          <SectionTitle eyebrow="01 / About" title="Engineering resilient systems for the real world." />
          <motion.div {...reveal} className="space-y-5 text-base leading-8 text-zinc-400">
            <p className="text-xl leading-8 text-zinc-200">Software Engineer experienced in developing and modernizing enterprise applications with Java, Spring Boot, microservices, Kubernetes, and cloud technologies.</p>
            <p>At Spectrum, I contribute to application modernization, API development, production support, automated testing, CI/CD, and Kubernetes-based deployments.</p>
            <p>I&apos;m pursuing an M.S. in Information Technology at Arizona State University, driven by a fascination with backend engineering, distributed systems, cloud platforms, and artificial intelligence.</p>
            <div className="grid grid-cols-3 gap-3 pt-5">
              {[["Java 21", "Modernization"], ["Cloud", "Infrastructure"], ["AI / ML", "Exploration"]].map(([a,b]) => <div key={a} className="card rounded-xl p-4"><p className="font-mono text-sm text-white">{a}</p><p className="mt-1 text-xs text-zinc-500">{b}</p></div>)}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-6xl px-5 py-28">
        <SectionTitle eyebrow="02 / Experience" title="Where I’ve made an impact." copy="Modernizing critical enterprise services and helping teams ship with confidence." />
        <motion.div {...reveal} className="card relative rounded-2xl p-6 md:p-9">
          <div className="absolute bottom-10 left-[35px] top-11 w-px bg-gradient-to-b from-indigo-400 via-indigo-400/30 to-transparent md:left-[51px]" />
          <div className="relative grid gap-7 pl-12 md:grid-cols-[240px_1fr] md:pl-14">
            <div>
              <div className="absolute left-[-4px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-400 ring-4 ring-indigo-400/15"><div className="h-1.5 w-1.5 rounded-full bg-white" /></div>
              <p className="font-mono text-xs text-indigo-300">JUN 2025 — PRESENT</p>
              <h3 className="mt-4 text-xl font-semibold text-white">Software Engineer</h3>
              <p className="mt-1 text-sm text-zinc-400">Spectrum <span className="text-zinc-600">via Infosys</span></p>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-zinc-500"><MapPin size={13} /> Denver, Colorado</p>
            </div>
            <div>
              <ul className="space-y-3.5 text-sm leading-6 text-zinc-400">
                {[
                  "Migrated enterprise services from Java 11 to Java 21 and upgraded applications to Spring Boot 2.7.",
                  "Performed dependency and framework migrations across shared libraries and Cassandra components.",
                  "Developed REST APIs and microservices; led onboarding and service integration efforts.",
                  "Built automated unit and integration tests, performed peer reviews, and strengthened delivery quality.",
                  "Supported Kubernetes deployments, image updates, validation, and production troubleshooting with Splunk.",
                ].map(x => <li key={x} className="flex gap-3"><CheckCircle2 className="mt-1 shrink-0 text-indigo-400" size={16} />{x}</li>)}
              </ul>
              <div className="mt-7 flex flex-wrap gap-2">{["Java", "Spring Boot", "Microservices", "Kubernetes", "Splunk", "Cassandra", "Docker", "Jenkins"].map(x => <span key={x} className="rounded-md border hairline bg-white/[.025] px-2.5 py-1 font-mono text-[11px] text-zinc-400">{x}</span>)}</div>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="projects" className="border-y hairline bg-black/10 py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionTitle eyebrow="03 / Selected work" title="Ideas, engineered into systems." copy="A selection of cloud, machine learning, and full-stack projects built around practical problems." />
          <div className="grid gap-5 lg:grid-cols-3">
            {projects.map((p, i) => (
              <motion.article {...reveal} transition={{ delay: i * .08, duration: .55 }} key={p.title} className="card group relative flex min-h-[475px] flex-col overflow-hidden rounded-2xl p-6 transition duration-300 hover:-translate-y-1">
                <div className={`absolute inset-x-0 top-0 h-44 bg-gradient-to-b ${p.accent}`} />
                <div className="relative">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-zinc-500"><span>{p.index}</span><span>{p.type}</span></div>
                  <div className="my-8 flex h-16 w-16 items-center justify-center rounded-2xl border hairline bg-black/20 text-indigo-300">{i === 0 ? <CloudCog size={29} /> : i === 1 ? <Sparkles size={28} /> : <ServerCog size={29} />}</div>
                  <h3 className="text-xl font-semibold leading-7 tracking-tight text-white">{p.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-zinc-400">{p.description}</p>
                  <p className="mt-3 text-xs leading-5 text-zinc-500">{p.detail}</p>
                </div>
                <div className="relative mt-auto pt-6">
                  <div className="mb-6 flex flex-wrap gap-1.5">{p.tech.map(x => <span key={x} className="rounded bg-white/[.05] px-2 py-1 font-mono text-[10px] text-zinc-400">{x}</span>)}</div>
                  <div className="flex gap-3">
                    <span className="flex items-center gap-2 text-xs text-zinc-600"><ExternalLink size={14} /> Demo soon</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-6xl px-5 py-28">
        <SectionTitle eyebrow="04 / Toolkit" title="The tools behind the work." />
        <div className="grid gap-5 md:grid-cols-3">
          {Object.entries(skills).map(([group, list], i) => (
            <motion.div {...reveal} transition={{ delay: i * .08, duration: .5 }} key={group} className="card rounded-2xl p-6">
              <div className="mb-6 flex items-center gap-3"><div className="rounded-lg border hairline bg-white/[.04] p-2 text-indigo-300">{i === 0 ? <Code2 size={18}/> : i === 1 ? <Zap size={18}/> : <BriefcaseBusiness size={18}/>}</div><h3 className="font-medium text-white">{group}</h3></div>
              <div className="flex flex-wrap gap-2">{list.map(x => <motion.span whileHover={{ y: -2, borderColor: "rgba(165,180,252,.45)" }} key={x} className="rounded-lg border hairline bg-black/20 px-3 py-2 font-mono text-xs text-zinc-400">{x}</motion.span>)}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="education" className="border-y hairline bg-black/10 py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionTitle eyebrow="05 / Education" title="Always learning. Always building." />
          <div className="grid gap-5 md:grid-cols-2">
            {[["2025 — 2026", "Master of Science", "Information Technology", "Arizona State University"], ["2019 — 2023", "Bachelor of Technology", "Information Technology", "APJ Abdul Kalam Technological University"]].map((x, i) => (
              <motion.div {...reveal} transition={{ delay: i * .1 }} key={x[1]} className="card group rounded-2xl p-7 transition hover:-translate-y-1">
                <div className="flex items-start justify-between"><div className="rounded-xl border hairline bg-white/[.04] p-3 text-indigo-300"><GraduationCap size={22} /></div><span className="font-mono text-xs text-zinc-500">{x[0]}</span></div>
                <h3 className="mt-8 text-xl font-semibold text-white">{x[1]}</h3><p className="mt-1 text-sm text-indigo-200">{x[2]}</p><p className="mt-4 text-sm text-zinc-500">{x[3]}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative mx-auto max-w-6xl px-5 py-32 text-center">
        <motion.div {...reveal}>
          <p className="font-mono text-xs uppercase tracking-[.22em] text-indigo-300">06 / Contact</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-[-.045em] text-white md:text-6xl">Let’s build something that matters.</h2>
          <p className="mx-auto mt-6 max-w-xl leading-7 text-zinc-400">I&apos;m always open to meaningful engineering challenges, thoughtful conversations, and ambitious teams.</p>
          <a href="mailto:gibinmgeorge18@gmail.com" className="mt-9 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-indigo-100"><Mail size={17} /> Send me an email</a>
          <div className="mt-10 flex justify-center gap-4">
            <a aria-label="LinkedIn" href="https://www.linkedin.com/in/gibin-m-george" target="_blank" rel="noreferrer" className="rounded-full border hairline p-3 text-zinc-400 transition hover:border-indigo-300/30 hover:text-white"><Linkedin size={19}/></a>
            <a aria-label="GitHub" href="https://github.com/GibinMGeorge" target="_blank" rel="noreferrer" className="rounded-full border hairline p-3 text-zinc-400 transition hover:border-indigo-300/30 hover:text-white"><Github size={19}/></a>
            <a aria-label="Email" href="mailto:gibinmgeorge18@gmail.com" className="rounded-full border hairline p-3 text-zinc-400 transition hover:border-indigo-300/30 hover:text-white"><Mail size={19}/></a>
          </div>
        </motion.div>
      </section>
      <footer className="border-t hairline">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-7 text-xs text-zinc-600 sm:flex-row"><span>© 2026 Gibin M George</span><span className="font-mono">Designed & engineered with intention.</span></div>
      </footer>
    </main>
  );
}
