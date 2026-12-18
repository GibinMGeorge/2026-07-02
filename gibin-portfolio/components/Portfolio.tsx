"use client";

import { motion } from "framer-motion";
import {
  ArrowRight, BriefcaseBusiness, CheckCircle2, ChevronRight, CloudCog, Code2,
  Download, ExternalLink, Github, GraduationCap, Linkedin, Mail, MapPin,
  Menu, Moon, ServerCog, ShieldCheck, Sparkles, Sun, X, Zap
} from "lucide-react";
import { useEffect, useState } from "react";
import HeroAvatar from "./HeroAvatar";

const nav = ["About", "Experience", "Projects", "Skills", "Education", "Contact"];
const skills = [
  { title: "Languages", icon: Code2, items: ["Java", "Python", "JavaScript", "TypeScript", "SQL", "Lua", "C", "C++"] },
  { title: "Backend & full stack", icon: ServerCog, items: ["Spring Boot", "Django", "React", "Angular", "REST APIs", "GraphQL", "Microservices", "Nginx / OpenResty"] },
  { title: "AI & machine learning", icon: Sparkles, items: ["Generative AI", "LLMs", "LangChain", "RAG", "Vector embeddings", "Semantic search", "Deep Learning", "NLP", "Computer Vision", "Predictive Analytics", "Scikit-Learn", "XGBoost", "Pandas", "OpenCV"] },
  { title: "Cloud, DevOps & IoT", icon: CloudCog, items: ["AWS", "EC2", "S3", "SageMaker", "Glue", "Athena", "SNS", "AWS Transcribe", "AWS Comprehend", "AWS IoT Core", "Docker", "Kubernetes", "Jenkins", "Splunk", "Raspberry Pi", "MQTT"] },
  { title: "Data & databases", icon: Zap, items: ["Cassandra", "MongoDB", "PostgreSQL", "MySQL", "DynamoDB", "Feature Engineering", "Data Preprocessing", "ML Pipelines", "Model Evaluation", "Real-time Inference"] },
  { title: "Tools & practices", icon: BriefcaseBusiness, items: ["Git", "CI/CD", "Agile", "Scrum", "SDLC", "Unit & Integration Testing", "Code Review", "Postman", "IntelliJ IDEA", "VS Code", "Amazon Q", "Claude", "Kiro", "AI-assisted Automation"] },
];
const careerInterests = [
  "Software Engineering", "Forward Deployed Engineering (FDE)", "Backend Engineering",
  "AI/ML Engineering", "Cloud Engineering", "Full Stack Development",
];
const education = [
  { years: "2026", degree: "Master of Science", subject: "Information Technology", school: "Arizona State University", country: "United States", focus: "Specialization in Artificial Intelligence & Machine Learning" },
  { years: "2023", degree: "Bachelor of Technology", subject: "Information Technology", school: "APJ Abdul Kalam Technological University", country: "India", focus: "" },
];
const projects = [
  {
    index: "01", title: "SmartGuard", type: "IoT & Cloud", icon: ShieldCheck,
    subtitle: "Intrusion detection & remote monitoring", context: "Arizona State University · Dec 2026",
    description: "An intrusion detection and remote monitoring system built with Raspberry Pi 5, Python, OpenCV, and AWS. Camera-based motion detection with a simulated PIR sensor captures timestamped photographic evidence.",
    detail: "Secure MQTT messaging connects the device to AWS IoT Core. IoT Rules store events in DynamoDB and trigger SNS email alerts, while cloud-to-device commands remotely activate or deactivate monitoring.",
    tech: ["Python", "OpenCV", "Raspberry Pi 5", "AWS IoT Core", "DynamoDB", "SNS", "MQTT"],
    accent: "from-emerald-500/20 via-teal-500/10 to-transparent",
  },
  {
    index: "02", title: "Heart Attack Risk Prediction System", type: "Cloud ML Platform", icon: CloudCog,
    subtitle: "Predictive analytics & ML pipelines", context: "Arizona State University · May 2026",
    description: "An end-to-end ML pipeline processing 8,700+ patient records and 25+ health features for cardiovascular risk prediction, with preprocessing workflows covering 140 simulated patient-days across 20 patients.",
    detail: "Trained and deployed XGBoost on SageMaker, connecting S3, Athena, and SNS for data ingestion, risk assessment, and alerts. Design targets: 95% classification accuracy and inference latency below 200 ms.",
    tech: ["Python", "SageMaker", "S3", "Athena", "SNS", "XGBoost", "Scikit-Learn", "Pandas"],
    accent: "from-indigo-500/25 via-blue-500/10 to-transparent",
  },
  {
    index: "03", title: "AI-Powered Video Content Discovery", type: "Applied AI", icon: Sparkles,
    subtitle: "Video search & content insights", context: "Arizona State University · May 2026",
    description: "An intelligent platform that transcribes videos, extracts key topics and phrases, and generates searchable metadata using AWS AI services.",
    detail: "NLP workflows for automated content analysis, classification, and knowledge discovery.",
    tech: ["Python", "AWS Transcribe", "AWS Comprehend", "NLP", "S3", "Machine Learning"],
    accent: "from-cyan-500/20 via-teal-500/10 to-transparent",
  },
  {
    index: "04", title: "Expense Reimbursement System", type: "Full-stack Platform", icon: ServerCog,
    subtitle: "Requests, approvals & status tracking", context: "Full-stack development project",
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
            <button onClick={() => setOpen(!open)} className="rounded-md p-2 text-zinc-300 md:hidden" aria-label="Toggle menu" aria-expanded={open} aria-controls="mobile-navigation">{open ? <X /> : <Menu />}</button>
          </div>
        </div>
        {open && <div id="mobile-navigation" className="mobile-navigation border-t hairline bg-[#0b0c10] px-5 py-4 md:hidden">{nav.map(item => <a onClick={() => setOpen(false)} key={item} href={`#${item.toLowerCase()}`} className="block py-3 text-zinc-300">{item}</a>)}</div>}
      </nav>

      <section id="top" className="relative mx-auto grid min-h-[790px] max-w-6xl content-center items-center gap-x-8 gap-y-10 px-5 pb-16 pt-28 md:grid-cols-[61%_1fr] md:pb-20">
        <div className="relative z-10 min-w-0">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-7 inline-flex items-center gap-2 rounded-full border hairline bg-white/[.03] px-3 py-1.5 text-xs text-zinc-300">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /></span>
            Denver, Colorado · Open to relocation
          </motion.div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .1 }} className="mb-4 font-mono text-sm text-indigo-300">SOFTWARE ENGINEER · BACKEND, CLOUD & AI/ML</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="text-gradient text-5xl font-semibold leading-[1.03] tracking-[-.055em] sm:text-6xl md:text-[clamp(3.75rem,8.4vw,6rem)]">
            Gibin M George
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18, duration: .6 }} className="mt-7 max-w-2xl text-lg leading-8 text-zinc-400 md:text-xl">
            Building enterprise applications with Java and Python, modernizing backend systems, and applying AI/ML to real-world challenges.
          </motion.p>
          <div className="mt-6 flex max-w-2xl items-start gap-2.5 text-sm leading-6 text-zinc-300">
            <ShieldCheck size={18} className="mt-1 shrink-0 text-indigo-300" aria-hidden="true" />
            <p>U.S. Permanent Resident (Green Card holder)<span className="block text-zinc-400">No current or future visa sponsorship required.</span></p>
          </div>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .28 }} className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-indigo-100">View projects <ArrowRight size={16} /></a>
            <a href="/Gibin_George_SDE.pdf" download className="flex items-center gap-2 rounded-lg border hairline bg-white/[.03] px-5 py-3 text-sm font-medium text-white transition hover:bg-white/[.07]"><Download size={16} /> Download résumé</a>
            <a href="#contact" className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-zinc-400 transition hover:text-white">Contact me <ChevronRight size={16} /></a>
          </motion.div>
        </div>
        <HeroAvatar />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .55 }} className="flex flex-wrap gap-x-7 gap-y-3 font-mono text-[11px] uppercase tracking-widest text-zinc-600 md:mt-6">
          {["Java 21", "Python", "Spring Boot", "AWS", "Kubernetes", "AI / ML"].map(x => <span key={x}>{x}</span>)}
        </motion.div>
      </section>

      <section id="about" className="border-y hairline bg-black/10 py-24">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 md:grid-cols-[.8fr_1.2fr]">
          <div>
            <SectionTitle eyebrow="01 / About" title="Engineering resilient systems for the real world." />
            <motion.aside {...reveal} aria-labelledby="career-interests" className="card rounded-2xl p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-indigo-300">What’s next</p>
              <h3 id="career-interests" className="mt-3 text-lg font-semibold text-white">Roles I’m interested in</h3>
              <div className="mt-5 flex flex-wrap gap-2">{careerInterests.map(role => <span key={role} className="rounded-lg border hairline bg-white/[.03] px-3 py-2 text-xs leading-5 text-zinc-300">{role}</span>)}</div>
              <p className="mt-5 text-sm leading-6 text-zinc-400">Based in Denver, Colorado. Open to relocation within the United States.</p>
            </motion.aside>
          </div>
          <motion.div {...reveal} className="space-y-5 text-base leading-8 text-zinc-400">
            <p className="text-xl leading-8 text-zinc-200">Software Engineer with experience in enterprise application development, backend integrations, cloud-native systems, and applied AI/ML.</p>
            <p>At Spectrum, I contribute to application modernization, REST API and microservices development, API gateway routing, production support, automated testing, CI/CD, and Kubernetes-based deployments. I also use Python and AI-assisted tools to streamline engineering workflows.</p>
            <p>My M.S. studies in Information Technology at Arizona State University focus on Artificial Intelligence and Machine Learning, building on a B.Tech. in Information Technology. My projects span predictive analytics, NLP, computer vision, cloud-based ML pipelines, and IoT.</p>
            <p>I’m especially interested in Forward Deployed Engineering: working closely with customers to understand their needs and integrate AI with reliable cloud applications. I value clean code, collaboration, and practical solutions that deliver business impact.</p>
            <div className="grid gap-3 pt-5 sm:grid-cols-3">
              {[["10+ services", "Modernization"], ["Cloud", "Infrastructure"], ["AI / ML", "Applied projects"]].map(([a,b]) => <div key={a} className="card rounded-xl p-4"><p className="font-mono text-sm text-white">{a}</p><p className="mt-1 text-xs text-zinc-500">{b}</p></div>)}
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
                  "Contributed to migrating 10+ services from Java 11 to Java 21 and upgrading applications to Spring Boot 2.7, including shared libraries, dependencies, and Cassandra components.",
                  "Developed and enhanced REST APIs and microservices using Java and Spring Boot, supporting client application onboarding and service integrations.",
                  "Configured API gateway routing with Nginx and Lua, implementing authentication, rate limiting, and traffic routing.",
                  "Used Amazon Q, Claude, and Kiro for code generation, contextual code analysis, and defect identification; developed Python-based automation and AI-assisted regression testing workflows.",
                  "Developed a Python and LangChain application using retrieval-augmented generation (RAG), vector embeddings, and semantic search, targeting a collection of 500+ technical documents.",
                  "Built machine learning and deep learning models with Scikit-Learn and neural networks, using feature engineering and hyperparameter tuning; integrated inference pipelines with REST APIs, Docker, and Kubernetes.",
                  "Managed Kubernetes pods, container image updates, and deployment validation; investigated production and non-production issues with Splunk and application diagnostics.",
                  "Implemented automated unit and integration testing, peer code reviews, and CI/CD practices to improve software quality and release consistency.",
                ].map(x => <li key={x} className="flex gap-3"><CheckCircle2 className="mt-1 shrink-0 text-indigo-400" size={16} />{x}</li>)}
              </ul>
              <div className="mt-7 flex flex-wrap gap-2">{["Java", "Python", "Spring Boot", "Microservices", "Nginx / Lua", "LangChain", "RAG", "Scikit-Learn", "Kubernetes", "Splunk", "Cassandra", "Docker", "Jenkins", "CI/CD"].map(x => <span key={x} className="rounded-md border hairline bg-white/[.025] px-2.5 py-1 font-mono text-[11px] text-zinc-400">{x}</span>)}</div>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="projects" className="border-y hairline bg-black/10 py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionTitle eyebrow="03 / Selected work" title="Ideas, engineered into systems." copy="Academic and development projects spanning IoT, cloud platforms, machine learning, and full-stack applications." />
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((p, i) => (
              <motion.article {...reveal} transition={{ delay: i * .08, duration: .55 }} key={p.title} className="card group relative flex min-h-[475px] flex-col overflow-hidden rounded-2xl p-6 transition duration-300 hover:-translate-y-1">
                <div className={`absolute inset-x-0 top-0 h-44 bg-gradient-to-b ${p.accent}`} />
                <div className="relative">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-zinc-500"><span>{p.index}</span><span>{p.type}</span></div>
                  <div className="my-8 flex h-16 w-16 items-center justify-center rounded-2xl border hairline bg-black/20 text-indigo-300"><p.icon size={29} aria-hidden="true" /></div>
                  <h3 className="text-xl font-semibold leading-7 tracking-tight text-white">{p.title}</h3>
                  <p className="mt-2 text-sm text-indigo-300">{p.subtitle}</p>
                  <p className="mt-2 text-xs leading-5 text-zinc-500">{p.context}</p>
                  <p className="mt-4 text-sm leading-6 text-zinc-400">{p.description}</p>
                  <p className="mt-3 text-xs leading-5 text-zinc-500">{p.detail}</p>
                </div>
                <div className="relative mt-auto pt-6">
                  <div className="mb-6 flex flex-wrap gap-1.5">{p.tech.map(x => <span key={x} className="rounded bg-white/[.05] px-2 py-1 font-mono text-[10px] text-zinc-400">{x}</span>)}</div>
                  <div className="flex gap-3">
                    <span className="flex items-center gap-2 text-xs text-zinc-500"><ExternalLink size={14} /> Demo soon</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-6xl px-5 py-28">
        <SectionTitle eyebrow="04 / Toolkit" title="The tools behind the work." copy="Technologies used across enterprise engineering, academic AI/ML work, and personal projects." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.map(({ title, items, icon: Icon }, i) => (
            <motion.div {...reveal} transition={{ delay: i * .05, duration: .5 }} key={title} className="card rounded-2xl p-6">
              <div className="mb-6 flex items-center gap-3"><div className="rounded-lg border hairline bg-white/[.04] p-2 text-indigo-300"><Icon size={18} aria-hidden="true" /></div><h3 className="font-medium text-white">{title}</h3></div>
              <div className="flex flex-wrap gap-2">{items.map(x => <motion.span whileHover={{ y: -2, borderColor: "rgba(165,180,252,.45)" }} key={x} className="rounded-lg border hairline bg-black/20 px-3 py-2 font-mono text-xs text-zinc-400">{x}</motion.span>)}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="education" className="border-y hairline bg-black/10 py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionTitle eyebrow="05 / Education" title="Always learning. Always building." />
          <div className="grid gap-5 md:grid-cols-2">
            {education.map((item, i) => (
              <motion.div {...reveal} transition={{ delay: i * .1 }} key={item.degree} className="card group rounded-2xl p-7 transition hover:-translate-y-1">
                <div className="flex items-start justify-between"><div className="rounded-xl border hairline bg-white/[.04] p-3 text-indigo-300"><GraduationCap size={22} /></div><span className="font-mono text-xs text-zinc-500">{item.years}</span></div>
                <h3 className="mt-8 text-xl font-semibold text-white">{item.degree}</h3>
                <p className="mt-1 text-sm text-indigo-200">{item.subject}</p>
                <p className="mt-4 text-sm text-zinc-300">{item.school}</p>
                <p className="mt-1 text-xs text-zinc-500">{item.country}</p>
                {item.focus && <p className="mt-5 border-t hairline pt-4 text-sm leading-6 text-zinc-400">{item.focus}</p>}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative mx-auto max-w-6xl px-5 py-32 text-center">
        <motion.div {...reveal}>
          <p className="font-mono text-xs uppercase tracking-[.22em] text-indigo-300">06 / Contact</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-[-.045em] text-white md:text-6xl">Let’s build something that matters.</h2>
          <p className="mx-auto mt-6 max-w-xl leading-7 text-zinc-400">Open to software, backend, forward deployed, AI/ML, cloud, and full-stack engineering opportunities. Let’s talk about the customer and business problems your team is solving.</p>
          <div className="mx-auto mt-6 max-w-xl rounded-xl border hairline bg-white/[.03] px-5 py-4 text-sm leading-6 text-zinc-300">
            <p>U.S. Permanent Resident · No current or future sponsorship required</p>
            <p className="mt-1 text-zinc-400">Open to relocation</p>
          </div>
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
