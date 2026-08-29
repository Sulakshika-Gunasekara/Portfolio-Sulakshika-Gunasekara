"use client";

import { useEffect, useState } from "react";

function Counter({ value }: { value: string }) {
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    const target = Number(value);
    const decimals = value.includes(".") ? value.split(".")[1].length : 0;
    const started = performance.now();
    const duration = 1100;
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - started) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay((target * eased).toFixed(decimals));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <strong>{display}</strong>;
}

const projects = [
  { number: "01", title: "Smart Vehicle Parking System", text: "A smart parking system combining geolocation, QR codes, sensors, and automated gate control to surface availability in real time.", tags: ["React", "React Native", "Firebase", "Arduino"] },
  { number: "02", title: "Learning Management System", text: "A MERN stack LMS with Gmail login, course management, student tracking, a responsive UI, and an enhanced admin panel.", tags: ["Node.js", "MongoDB", "React", "Tailwind CSS"] },
  { number: "03", title: "Real Time Oxygen Saturation Estimator", text: "A non-contact SpO2 monitoring system using deep learning to estimate blood oxygen levels from facial video (rPPG).", tags: ["Python", "React", "PyTorch"] },
  { number: "04", title: "Bicycle Sharing System", text: "A full-stack bike rental platform with authentication, real-time bike tracking, payment processing, and subscription plans.", tags: ["Spring Boot", "MongoDB", "JWT", "React"] },
  { number: "05", title: "UI/UX Design Projects", text: "A collection of UI/UX design work spanning mobile and web apps — wireframes, prototypes, and design systems built from user research through to high-fidelity mockups.", tags: ["Figma", "Wireframing", "Prototyping", "Design Systems"] }
];

const skillGroups = [
  ["Languages", "HTML · CSS · JavaScript · TypeScript · Dart · Python · Java · PHP · Node.js · Nest.js · Next.js"],
  ["Databases", "PostgreSQL · MySQL · MongoDB · Firebase"],
  ["Frameworks & cloud", "Flutter · React · React Native · Spring Boot · AWS"],
  ["DevOps & tools", "Docker · Kubernetes · Jenkins · Git · Jira · CISCO Packet Tracer · PowerBI"],
  ["Design", "Figma · Blender"]
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return <main>
    <nav className={`nav ${menuOpen ? "menu-open" : ""}`}><div className="nav-inner"><a className="brand" href="#top" onClick={() => setMenuOpen(false)}><span>SG</span><b>Sulakshika Gunasekara</b></a><button className="menu-toggle" type="button" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><i /><i /><i /></button><div className="nav-links"><a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a><a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a><a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a><a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Hire me <span>↗</span></a></div></div></nav>
    <section className="hero" id="top"><div className="hero-inner shell"><div className="hero-copy"><h1 className="reveal delay-one">Sulakshika<br />Gunasekara<span>.</span></h1><p className="hero-role reveal delay-two">Fullstack engineer. Mobile, backend, cloud.</p><p className="hero-intro reveal delay-two">Computer Science graduate from the University of Kelaniya building production systems end to end — Flutter apps with real-time trip tracking, NestJS and Prisma APIs on PostgreSQL, Next.js dashboards shipped on AWS with Docker, Kubernetes and Jenkins, and UI/UX design work in Figma and Blender.</p><div className="hero-actions reveal delay-three"><a className="button button-light" href="#contact">Get in touch <span>↗</span></a><a className="text-link" href="#projects">See projects <span>↓</span></a></div></div></div></section>
    <section className="stats-band"><div className="shell stats">{[["3.59", "GPA, BSc (Hons) Kelaniya"], ["2", "Engineering internships"], ["6", "Cloud, AI & SQL certifications"], ["4", "Personal projects, built solo & in teams"]].map(([value, label]) => <div className="stat" key={label}><Counter value={value} /><span>{label}</span></div>)}</div></section>
    <section className="marquee" aria-label="Technologies"><div>FLUTTER <i>·</i> NESTJS <i>·</i> PRISMA <i>·</i> POSTGRESQL <i>·</i> NEXT.JS 14 <i>·</i> TYPESCRIPT <i>·</i> REACT NATIVE <i>·</i> AWS ECS <i>·</i> PYTORCH <i>·</i> FLUTTER <i>·</i> NESTJS <i>·</i> PRISMA <i>·</i> POSTGRESQL <i>·</i> NEXT.JS 14 <i>·</i> TYPESCRIPT <i>·</i> REACT NATIVE <i>·</i> AWS ECS <i>·</i> PYTORCH <i>·</i></div></section>
    <section className="section shell" id="experience"><div className="section-heading"><p className="eyebrow">✦ &nbsp; EXPERIENCE</p><h2>Shipping software that people actually use.</h2></div><div className="experience-list"><article className="experience-item"><div className="experience-meta"><span className="current">● Current</span><span>2026 April — Present</span><h3>Intern Software Engineer</h3><p className="company">TruRout Technologies PVT LTD</p></div><div><p>Built and maintained the TruRout Driver and Rider apps with real-time trip tracking, alongside the marketing website and Command Centre admin dashboard.</p><p>Developed REST APIs and services in NestJS with Prisma ORM/PostgreSQL, supporting quality through QA, code reviews, and AWS ECS Fargate CI/CD.</p></div></article><article className="experience-item"><div className="experience-meta"><span>2025 September — 2026 March</span><h3>Intern Developer</h3><p className="company">BenWorldwide PVT LTD</p></div><div><p>Developed cross-platform mobile and web applications using Ionic, React, and Next.js. Built responsive UIs, integrated third-party APIs, automated workflows with n8n, and customized WordPress solutions.</p></div></article></div></section>
    <section className="projects-section" id="projects"><div className="shell"><div className="section-heading light"><p className="eyebrow">✦ &nbsp; PROJECTS</p><h2>Things I designed, built and broke.</h2></div><div className="project-grid">{projects.map((project) => <article className="project-card" key={project.number}><div className="project-icon">✦</div><div className="project-content"><h3>{project.title}</h3><p>{project.text}</p><div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><span className="project-arrow">↗</span></article>)}</div></div></section>
    <section className="section shell skills-section" id="skills"><div className="section-heading"><p className="eyebrow">&lt; / &gt; &nbsp; TECHNICAL SKILLS</p><h2>The stack I work in.</h2></div><div className="skills-grid">{skillGroups.map(([title, skills]) => <div className="skill-group" key={title}><h3>✦ {title}</h3><div className="tags">{skills.split(" · ").map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}</div></section>
    <section className="details-band"><div className="shell details-grid"><div><p className="eyebrow">⌂ &nbsp; EDUCATION</p><h3>BSc (Hons) in Electronics and Computer Science</h3><p>Specializing in Computer Science, University of Kelaniya. Current GPA 3.59. Coursework across networking, computer architecture and AI.</p></div><div><p className="eyebrow">◉ &nbsp; CERTIFICATIONS</p><ul><li>AWS Cloud Practitioner</li><li>AWS Generative AI Practitioner</li><li>AWS Educate: Introduction to Cloud 101</li><li>AWS Educate: Getting Started with Storage</li><li>Microsoft Learn: Describe Cloud Computing</li><li>HackerRank Certified SQL (Basic)</li></ul></div><div><p className="eyebrow">♧ &nbsp; BEYOND THE CODE</p><ul><li>Batch representative, 2024–2025</li><li>Content Writing Team, ECS Club, University of Kelaniya</li><li>Secretary team member, IEEE Student Branch, UOK</li><li>Emergency Response team, UOK Robot Battles 2024</li><li>Member, AWS Community, University of Kelaniya</li><li>Languages: Sinhala, English</li></ul></div></div></section>
    <section className="contact-section" id="contact"><div className="contact shell"><div><p className="eyebrow">● &nbsp; OPEN TO OPPORTUNITIES</p><h2>Let's build something<br /><em>together.</em></h2><p>Fastest way to reach me is email. Everything else — code, writing, past work — lives on the right.</p><a className="email-button" href="mailto:sulakshikagunasekara2001@gmail.com">✉ &nbsp; sulakshikagunasekara2001@gmail.com</a></div><div className="contact-links"><a href="https://www.linkedin.com/in/sulakshika-gunasekara-2a0454283/"><b>in</b><span>LinkedIn<br /><strong>in/sulakshika-gunasekara</strong></span><i>↗</i></a><a href="https://github.com/Sulakshika-Gunasekara"><b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg></b><span>GitHub<br /><strong>Sulakshika-Gunasekara</strong></span><i>↗</i></a></div></div></section>
    <footer className="footer-band"><div className="shell footer"><span>Sulakshika Gunasekara — Fullstack Engineer</span><span>University of Kelaniya, Sri Lanka</span></div></footer>
  </main>;
}