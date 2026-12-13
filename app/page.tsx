"use client";

import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone,
  Code2, Database, Server, Cloud, Sparkles, ExternalLink,
  GraduationCap, Award, Menu, X, Terminal
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Download } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "InvoiceGen AI",
    category: "SaaS · Full-Stack",
    description:
      "An invoice management platform focused on organizing clients, invoices, and billing workflows.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Neon"],
    live: "https://invoicegen-ai.vercel.app/",
    github: "https://github.com/Me-nna5755/invoicegen-ai",
    image: "/imgs/invoicegen.png",
  },
  {
    number: "02",
    title: "NexaMart",
    category: "E-Commerce",
    description:
      "A modern online storefront created to present products and shopping experiences.",
    stack: ["React", "Next.js", "TypeScript", "E-Commerce"],
    live: "https://nexa-mart-sand.vercel.app/",
    github: "",
    image: "/imgs/nexamart.png",
    note: "Confirm the exact stack and add a screenshot.",
  },
  {
    number: "03",
    title: "School Management System",
    category: "Full-Stack Application",
    description:
      "A school platform supporting Admin, Teacher, and Student roles, with academic and exam management workflows.",
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB"],
    live: "https://school-management-system-five-livid.vercel.app/",
    github: "https://github.com/Me-nna5755/School-Management-System",
    image: "/imgs/school-management.png",
    note: "Replace this preview with a real project screenshot.",
  },
  {
    number: "04",
    title: "Social Media Application",
    category: "Backend · Real-Time",
    description:
      "Backend-focused social application work covering authentication, OTP verification, messaging, storage, and data services.",
    stack: ["Node.js", "TypeScript", "Socket.IO", "Redis", "AWS S3"],
    live: "https://me-nna5755.github.io/Social-Media/",
    github: "",
    image: "/imgs/socialmedia-backend.jpeg",
    note: "Replace this preview with a real project screenshot.",
  },
  {
    number: "05",
    title: "Nexora AI Lead Management",
    category: "AI · Workflow Automation",
    description:
      "An automated lead management and follow-up workflow using AI-assisted lead evaluation and connected productivity tools.",
    stack: ["n8n", "Gemini AI", "Google Sheets", "Gmail", "Telegram"],
    live: "https://me-nna5755.github.io/Nexora-AI-Lead-Management-Automation/",
    github: "",
    image: "/imgs/n8n-nex-ai.jpeg",
    note: "Replace this preview with a real workflow screenshot.",
  },
  {
    number: "06",
    title: "E-Commerce Backend",
    category: "Backend · Payments",
    description:
      "Backend services for product and order management, including online payment integration.",
    stack: ["Node.js", "NestJS", "TypeScript", "Prisma", "Paymob"],
    live: "https://github.com/Me-nna5755/ecommerce-nestjs",
    github: "https://github.com/Me-nna5755/ecommerce-nestjs",
    image: "/imgs/ecommerce-backend.jpeg",
    note: "Add API or architecture screenshots if available.",
  },
  {
    number: "07",
    title: "E-Commerce Frontend",
    category: "Frontend",
    description:
      "A responsive shopping interface with dynamic product rendering and interactive cart functionality.",
    stack: ["HTML5", "CSS3", "JavaScript", "DOM"],
    live: "https://me-nna5755.github.io/E-commerce-App/",
    github: "",
    image: "/imgs/ecommerce-frontend.png",
    note: "Replace this preview with a real project screenshot.",
  },
  {
    number: "08",
    title: "Gourmet Food Truck",
    category: "Frontend",
    description:
      "A responsive web project. Project details and the exact technology stack will be finalized after reviewing your screenshots and source.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    live: "https://me-nna5755.github.io/project4/",
    github: "",
    image: "/imgs/gourmet-food-truck.png",
    note: "Confirm the project name, details, and exact stack.",
  },
];

const skillGroups = [
  { icon: Code2, title: "Frontend", items: ["HTML5", "CSS3", "JavaScript ES6+", "TypeScript", "React.js", "Next.js", "Tailwind CSS", "Bootstrap", "Ant Design", "shadcn/ui"] },
  { icon: Server, title: "Backend", items: ["Node.js", "Express.js", "NestJS", "REST APIs", "JWT", "OTP Verification", "Middleware", "Inngest"] },
  { icon: Database, title: "Databases & ORM", items: ["MongoDB", "Mongoose", "PostgreSQL", "SQL", "Redis", "Prisma ORM"] },
  { icon: Cloud, title: "Tools & Cloud", items: ["Git", "GitHub", "Docker", "Postman", "Vercel", "SnapDeploy", "AWS S3", "pnpm", "npm","bun"] },
  { icon: Sparkles, title: "AI & Automation", items: ["n8n", "Gemini AI", "AI Agents", "Workflow Automation", "Google Sheets", "Gmail", "Telegram"] },
  { icon: Terminal, title: "Integrations & Real-Time", items: ["Socket.IO", "Paymob", "Shipping Systems", "ZPL", "Zebra Printers", "Real-Time Messaging"] },
];

const certifications = [
  { name: "ITI – Web Development Using React JS", detail: "144 hours · Evaluation: 97% · July–August 2026" },
  { name: "Route Academy – Backend Development (Node.js)", detail: "6 months · February–August 2026 · Certificate pending" },
  { name: "Creativa – Full-Stack Development Training", detail: "Beni Suef · September–October 2026 · Certificate pending" },
  { name: "SEF Academy – Front-End Web Development Diploma", detail: "React JS · Score: 99.14% · Completed November 2025" },
  { name: "Syntexclub – Frontend Development Internship", detail: "December 2025–January 2026 · Completed" },
  { name: "NTI – Digital Egypt Youth Web Designer Program", detail: "120 hours · Score: 98% · August–September 2025" },
  { name: "The Euro-American Institute – English", detail: "Listening & Speaking · B1 · May 2025" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </motion.div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = [["About", "#about"], ["Experience", "#experience"], ["Skills", "#skills"], ["Projects", "#projects"], ["Certificates", "#certificates"], ["Contact", "#contact"]];
  return (
    <main>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="site-header">
        <a className="brand" href="#home">MA<span>.</span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
        <a className="header-cta" href="mailto:menna20047788@gmail.com">Let&apos;s talk <ArrowUpRight size={15} /></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      
<section className="hero section-wrap" id="home">
  <div className="hero-copy">
    <motion.div initial="hidden" animate="visible" variants={fadeUp}>
      <div className="availability">
        <span className="status-dot" /> OPEN TO OPPORTUNITIES
      </div>
      <p className="hero-kicker">HELLO, I&apos;M</p>
      <h1> Mennatullah <br /> <span>Ahmed.</span></h1>
      <h2>Software Engineer | Full-Stack, AI Integration & Automation </h2>
      <p className="hero-description">
        I build modern full-stack applications and integrate AI-powered
        solutions and workflow automation to create smarter, more efficient
        digital experiences.
      </p>
      <div className="hero-actions">
        <a className="button button-primary" href="#projects">  Explore my work <ArrowUpRight size={17} /></a>
        <a className="button button-ghost" href="#contact">Get in touch <Mail size={16} /></a>
        <a  className="button button-ghost"  href="\files\Mennatullah_Ahmed_Full_Stack_Developer_CV.pdf"  download="Mennatullah-Ahmed-CV.pdf">
          <Download size={17} />
          Download CV
        </a>
      </div>

      <div className="hero-socials">
        <a  href="https://github.com/Me-nna5755"  target="_blank"  rel="noreferrer"><Github size={17} /> GitHub</a>
        <a  href="https://www.linkedin.com/in/mennatallah-ahmed-fullstack"  target="_blank"  rel="noreferrer">  <Linkedin size={17} /> LinkedIn</a>
        <span><MapPin size={16} /> Beni Suef, Egypt</span>
      </div>

      <button type="button"className="scroll-cue"onClick={() => {document.getElementById("experience")?.scrollIntoView({behavior: "smooth",block: "start",}) }}>
            <ArrowDown size={15} />
            SCROLL TO EXPLORE
          </button>
        </motion.div>
      </div>

  <motion.div  className="hero-art"  initial={{ opacity: 0, scale: 0.94 }}  animate={{ opacity: 1, scale: 1 }}  transition={{ duration: 0.8 }}>
    <div className="orbit orbit-a" />
    <div className="orbit orbit-b" />
    <div className="hero-card">
      <div className="code-top">
        <span />
        <span />
        <span />
        <small>developer.ts</small>
      </div>

      <div className="code-content">
        <p><i>const</i> developer = {"{"}</p>
        <p className="indent">name: <b>&quot;Menna Ahmed&quot;</b>,</p>
        <p className="indent">role: <b>&quot;Full-Stack Developer&quot;</b>,</p>
        <p className="indent">frontend: [<em>&quot;React&quot;</em>, <em>&quot;Next.js&quot;</em>],</p>
        <p className="indent"> backend: [<em>&quot;Node.js&quot;</em>, <em>&quot;NestJS&quot;</em>],</p>
        <p className="indent">focus: <b>&quot;AI-Powered Applications&quot;</b>,</p>
        <p className="indent"> ai: [<em>&quot;Gemini&quot;</em>, <em>&quot;AI Integration&quot;</em>, <em>&quot;n8n&quot;</em>]</p>
        <p>{"};"}</p>
        <div className="code-cursor" />
      </div>

      <div className="hero-card-footer">
        <span>
          <span className="status-dot" /> Available to collaborate</span>
        <span>01 / 06</span>
      </div>
    </div>
    <div className="floating-chip chip-top">
      <Code2 size={15} /> Clean code
    </div>
    <div className="floating-chip chip-bottom">
      <Sparkles size={15} /> AI automation
    </div>
  </motion.div>
</section>


      <section className="section-wrap experience-section" id="experience">
        <SectionHeading eyebrow="02 / EXPERIENCE" title="Where I&apos;ve worked" text="Practical experience contributing to software products and development teams." />
        <div className="timeline">
          <motion.article className="timeline-item" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="timeline-marker" />
            <div className="timeline-date">MAY 2026 — OCTOBER 2026 · 6 MONTHS</div>
            <div className="timeline-title"><h3>Full-Stack Software Developer</h3><span>A5System</span></div>
            <ul>
              <li>Contributed to frontend and backend development and maintenance of company web applications.</li>
              <li>Enhanced the Inventory Management page and improved inventory-related workflows.</li>
              <li>Developed React.js and TypeScript components and integrated them with Node.js services.</li>
              <li>Worked with REST APIs, Prisma ORM, database operations, and Docker-based development environments.</li>
              <li>Implemented ZPL-based shipping-label generation and thermal printing with Zebra printers.</li>
            </ul>
          </motion.article>
          <motion.article className="timeline-item" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="timeline-marker" />
            <div className="timeline-date">AUGUST 2026 — SEPTEMBER 2026 · 2 MONTHS · REMOTE</div>
            <div className="timeline-title"><h3>Full-Stack Development Trainee</h3><span>DTR Egypt</span></div>
            <ul>
              <li>Completed practical full-stack training and contributed to an e-commerce application.</li>
              <li>Worked on frontend/backend integration, e-commerce functionality, and shipping-related integrations.</li>
              <li>Used Docker during the development process.</li>
            </ul>
          </motion.article>
        </div>
      </section>

      <section className="section-wrap skills-section" id="skills">
        <SectionHeading eyebrow="03 / TOOLKIT" title="Technologies I work with" text="A practical toolkit spanning user interfaces, backend systems, data, and automation." />
        <div className="skills-grid">
          {skillGroups.map((group) => {
            const Icon = group.icon;
            return <motion.div className="skill-card" key={group.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="skill-card-title"><span><Icon size={19} /></span><h3>{group.title}</h3></div>
              <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
            </motion.div>;
          })}
        </div>
      </section>

      <section className="section-wrap projects-section" id="projects">
        <SectionHeading eyebrow="04 / SELECTED WORK" title="Projects that speak for me" text="A selection of applications and technical work across full-stack development, e-commerce, real-time systems, and automation." />
        <div className="projects-grid">
          
{projects.map((project, index) => (
  <motion.article className="project-card" key={project.number} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }}  transition={{ delay: (index % 2) * 0.08 }}>
    <div className="project-visual">
    {project.image ? (
    <Image src={project.image}  alt={`${project.title} preview`}  className="project-image" fill sizes="(max-width: 768px) 100vw, 50vw" loading="lazy"/>) : (
    <div className="project-placeholder">
      <span className="project-number"> {project.number} / 08</span>
      <div className="placeholder-window">
        <div className="placeholder-bar">
          <i />
          <i />
          <i />
        </div>

        <div className="placeholder-lines">
          <b />
          <b />
          <b />
          <b />
        </div>

        <div className="placeholder-blocks">
          <i />
          <i />
          <i />
        </div>
      </div>
      <span className="image-hint"> PROJECT SCREENSHOT PLACEHOLDER</span>
    </div>
  )}

  <a className="visual-open" href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`} > <ExternalLink size={18} /></a>
</div>

    <div className="project-info">
      <div className="project-meta">
        <span>{project.category}</span>
        <span>{project.number}</span>
      </div>

      <h3>{project.title}</h3>
      <p>{project.description}</p>

      <div className="project-stack">
        {project.stack.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>

      <div className="project-links">
        <a href={project.live}  target="_blank"  rel="noreferrer" >
          {project.github && project.github === project.live ? "View Repository" : "Live Project"}
          <ArrowUpRight size={15} />
        </a>

        {project.github && project.github !== project.live && (
          <a href={project.github} target="_blank" rel="noreferrer" >
            GitHub <Github size={15} />
          </a>
        )}
      </div>

      {project.note && (
        <small className="project-note">{project.note}</small>
      )}
    </div>
  </motion.article>
))}

        </div>
      </section>

      <section className="section-wrap certificates-section" id="certificates">
        <SectionHeading eyebrow="05 / LEARNING" title="Certifications & training" text="Continuous learning through structured technical programs and hands-on training." />
        <div className="cert-list">
          {certifications.map((cert, index) => (
            <motion.div className="cert-row" key={cert.name} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <span className="cert-index">0{index + 1}</span><div><h3>{cert.name}</h3><p>{cert.detail}</p></div><Award size={19} />
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section-wrap education-section" id="education">
        <SectionHeading eyebrow="06 / EDUCATION" title="Education" />
        <div className="education-card"><span className="education-icon"><GraduationCap size={24} /></span><div><h3>Bachelor of Education – Chemistry Department</h3><p>Faculty of Education · Graduation year: 2026</p></div><span className="education-year">2026</span></div>
      </section>

      <section className="section-wrap contact-section" id="contact">
        <div className="contact-panel">
          <div><span className="eyebrow">07 / CONTACT</span><h2>Have a project in mind?<br /><span>Let&apos;s build it.</span></h2><p>I&apos;m open to software development opportunities, collaborations, and interesting challenges.</p></div>
          <a className="button button-primary" href="mailto:menna20047788@gmail.com">Start a conversation <ArrowUpRight size={17} /></a>
        </div>
        <div className="contact-links">
          <a href="mailto:menna20047788@gmail.com"><Mail size={17} /> menna20047788@gmail.com</a>
          <a href="tel:+2010060957899"><Phone size={17} /> +20 10 609 57899</a>
          <a href="https://www.linkedin.com/in/mennatallah-ahmed-fullstack" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
          <a href="https://github.com/Me-nna5755" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
        </div>
      </section>

      <footer className="site-footer"><a className="brand" href="#home">MA<span>.</span></a><p>Designed & built by Mennatullah Ahmed · © {new Date().getFullYear()}</p><a href="#home" className="back-top">Back to top ↑</a></footer>
    </main>
  );
}
