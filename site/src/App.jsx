import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MessageCircle,
  Code2, Database, Globe2, Terminal, Layers3, Menu, X, ExternalLink,
  Sparkles, Cpu, Braces, Download, BriefcaseBusiness, GraduationCap, Award, BookOpen
} from "lucide-react";

const profile = {
  name: "Himanshu Kumar",
  role: "Python Developer",
  email: "raghav639541@gmail.com",
  phone: "916395413950",
  github: "https://github.com/himanshukumar-prog",
  linkedin: "https://www.linkedin.com/in/himanshu-kumar-34b79b368/",
};

const projects = [
  {
    number: "01",
    name: "WhatsApp AI Agent",
    type: "Automation · AI integration",
    description: "A WhatsApp automation project designed to manage away messages with configurable replies and an AI-assisted response mode.",
    features: ["Automated away replies", "Custom response templates", "Gemini AI response mode", "Anti-spam cooldown"],
    live: "https://whatsapp-ai-bot-three.vercel.app/",
    repo: "https://github.com/himanshukumar-prog/whatsapp-ai-bot",
    mark: "WA",
    className: "project-blue",
  },
  {
    number: "02",
    name: "Auto QR Generator",
    type: "Web application · Utility",
    description: "A browser-based QR generator with styling controls and export options for creating shareable QR codes.",
    features: ["URL and text QR codes", "Custom colors and size", "PNG / SVG export", "Copy link"],
    live: "https://qr-genrator-alpha.vercel.app/",
    repo: "https://github.com/himanshukumar-prog/Qr-genrator",
    mark: "QR",
    className: "project-lilac",
  },
];

const skills = [
  { title: "Programming", items: ["Python", "C", "C++", "JavaScript"], icon: Code2 },
  { title: "Web development", items: ["HTML", "CSS", "React (learning)", "Responsive UI"], icon: Globe2 },
  { title: "Data & tools", items: ["MS Excel", "Git & GitHub", "VS Code", "Data structures"], icon: Database },
  { title: "Core strengths", items: ["Problem solving", "Data management", "Teamwork", "Adaptability"], icon: Layers3 },
];

function SectionHeading({ eyebrow, title, detail }) {
  return <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {detail && <p>{detail}</p>}
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Experience", "#experience"], ["Education", "#education"], ["Learning", "#learning"], ["Contact", "#contact"]];

  return <div className="site-shell">
    <header className="topbar">
      <a className="wordmark" href="#home" onClick={closeMenu}>HK<span>.</span></a>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
      </nav>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div className="availability" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
            <span className="availability-dot" /> OPEN TO OPPORTUNITIES
          </motion.div>
          <motion.p className="hero-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .1 }}>HELLO, I'M</motion.p>
          <motion.h1 className="hero-name" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .15 }}>
            HIMANSHU<br /><span>KUMAR</span>
          </motion.h1>
          <motion.h2 className="hero-roleline" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .22 }}>Software Engineer in the Making</motion.h2>
          <motion.p className="hero-description" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3 }}>
            I’m a curious builder who enjoys turning a good idea into something people can actually use. I explore Python, web technologies, and automation by creating projects, learning from each challenge, and improving one step at a time.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .4 }}>
            <a className="button button-dark" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-light resume-button" href="/resume.docx" download="Himanshu-Kumar-Resume.docx"><Download size={16}/> Download Resume</a>
          </motion.div>
          <a className="text-link hero-contact-link" href="#contact">Get in touch <ArrowDown size={15}/></a>
          <div className="hero-socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
            <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`} target="_blank" rel="noreferrer" aria-label="Email"><Mail size={18}/></a>
          </div>
        </div>

        <motion.div className="hero-art" initial={{ opacity: 0, scale: .88, rotate: 5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: .2 }}>
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="glass-sphere">
            <div className="sphere-shine" />
            <div className="sphere-core"><span>Py</span><i>✳</i></div>
          </div>
          <div className="floating-chip chip-python"><Terminal size={15}/> Python</div>
          <div className="floating-chip chip-code"><Braces size={15}/> Code</div>
          <div className="floating-chip chip-ai"><Sparkles size={15}/> AI</div>
          <div className="art-caption"><span>01 / 04</span><span>Curiosity → Creation</span></div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
      </section>

      <section className="about section-wrap section-pad" id="about">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curious mind.<br/><span>Practical builder.</span></>} />
        <div className="about-grid">
          <p className="about-lead">I enjoy turning ideas into working products — from small utilities to automation tools that make everyday tasks simpler.</p>
          <div className="about-body">
            <p>I'm pursuing a B.Tech in Computer Science and Engineering at JMS Group of Institutions, affiliated with AKTU (2023–2027). My interests include Python development, web technologies, data, and AI-powered applications.</p>
            <p>Alongside my technical learning, I've gained hands-on experience with data entry, data management, documentation, and day-to-day office workflows. That experience has strengthened my attention to detail and practical problem-solving.</p>
            <div className="stat-row">
              <div><strong>2027</strong><span>Graduation target</span></div>
              <div><strong>02</strong><span>Featured projects</span></div>
              <div><strong>Top 5%</strong><span>Academic standing*</span></div>
            </div>
            <small>*As stated in my academic profile.</small>
          </div>
        </div>
      </section>

      <section className="skills-section section-pad" id="skills">
        <div className="section-wrap">
          <SectionHeading eyebrow="MY TOOLKIT" title={<>Skills I work <span>with.</span></>} detail="A growing toolkit for building, problem-solving, and learning continuously." />
          <div className="skills-grid">
            {skills.map(({ title, items, icon: Icon }, i) => <motion.article className="skill-card" key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}>
              <div className="skill-icon"><Icon size={20}/></div>
              <h3>{title}</h3>
              <div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div>
            </motion.article>)}
          </div>
          <p className="learning-note"><Cpu size={16}/> Currently strengthening my Python, React, and full-stack development skills.</p>
        </div>
      </section>

      <section className="projects section-wrap section-pad" id="projects">
        <SectionHeading eyebrow="SELECTED WORK" title={<>Things I've <span>built.</span></>} detail="A couple of projects where I explored automation, useful interfaces, and practical problem-solving." />
        <div className="project-list">
          {projects.map((project, i) => <motion.article className="project-card" key={project.number} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .55, delay: i * .1 }}>
            <div className={`project-visual ${project.className}`}>
              <div className="visual-grid" />
              <div className="project-number">{project.number} / 02</div>
              <div className="project-monogram">{project.mark}</div>
              <div className="visual-label">{project.type}</div>
            </div>
            <div className="project-info">
              <span className="eyebrow">{project.type}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="feature-list">{project.features.map(feature => <span key={feature}>{feature}</span>)}</div>
              <div className="project-links">
                <a className="button button-dark" href={project.live} target="_blank" rel="noreferrer">Live project <ExternalLink size={15}/></a>
                <a className="button button-light" href={project.repo} target="_blank" rel="noreferrer"><Github size={16}/> Source code</a>
              </div>
            </div>
          </motion.article>)}
        </div>
      </section>

      <section className="experience-section section-pad" id="experience">
        <div className="section-wrap">
          <SectionHeading eyebrow="PROFESSIONAL EXPERIENCE" title={<>Work that builds <span>experience.</span></>} detail="Practical office operations and data-management responsibilities." />
          <div className="experience-card">
            <div className="experience-icon"><BriefcaseBusiness size={22}/></div>
            <div className="experience-content">
              <div className="experience-meta"><span>2026 — PRESENT</span><span className="experience-type">Professional experience</span></div>
              <h3>Office Operations &amp; Data Management</h3>
              <p>Administrative and data-support responsibilities in a professional work environment.</p>
              <ul>
                <li>Excel-based data entry, data management, and record maintenance.</li>
                <li>Paperwork support and preparation of work order documents.</li>
                <li>Creating and formatting letterheads and joining letters using Word and Excel.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="education-section section-pad" id="education">
        <div className="section-wrap">
          <SectionHeading eyebrow="ACADEMIC JOURNEY" title={<>Building my <span>foundation.</span></>} detail="My formal education and the technical foundations I’m developing alongside my projects." />
          <div className="education-strip">
            <div className="experience-icon"><GraduationCap size={22}/></div>
            <div>
              <span className="eyebrow">2023 — 2027 · CURRENTLY PURSUING</span>
              <h3>B.Tech — Computer Science &amp; Engineering</h3>
              <p>JMS Group of Institutions, Hapur · Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow</p>
              <small>Academic focus: Web Development, Data Structures &amp; Algorithms, and core computer science foundations.</small>
            </div>
          </div>
        </div>
      </section>

      <section className="learning-section section-pad" id="learning">
        <div className="section-wrap">
          <SectionHeading eyebrow="CONTINUOUS LEARNING" title={<>Learning, courses &amp; <span>certifications.</span></>} detail="Completed 4 certificate programs and job simulations covering Java, web development, and data analytics." />
          <div className="learning-intro"><BookOpen size={19}/><p>Completed courses in Java and web development, including CSS, Bootstrap, JavaScript and React, along with practical job simulations in GenAI-powered data analytics and data analysis.</p></div>
          <div className="certificate-grid">
            <article className="certificate-card"><div className="certificate-top"><span className="certificate-kind">UDEMY · 7 HOURS</span><span className="certificate-mark"><Award size={19}/></span></div><h3>Java Mastery: Beginner’s Guide and Full-Stack AI Projects</h3><p>Course completion · 4 December 2025</p><a className="certificate-link" href="/certificates/java-mastery-certificate.pdf" target="_blank" rel="noreferrer">View certificate <ExternalLink size={15}/></a></article>
            <article className="certificate-card"><div className="certificate-top"><span className="certificate-kind">UDEMY · 5.5 HOURS</span><span className="certificate-mark"><Award size={19}/></span></div><h3>Foundations of Web Development: CSS, Bootstrap, JS, React</h3><p>Course completion · 5 December 2025</p><a className="certificate-link" href="/certificates/web-development-certificate.pdf" target="_blank" rel="noreferrer">View certificate <ExternalLink size={15}/></a></article>
            <article className="certificate-card"><div className="certificate-top"><span className="certificate-kind">TATA GROUP · FORAGE</span><span className="certificate-mark"><Award size={19}/></span></div><h3>GenAI Powered Data Analytics Job Simulation</h3><p>Certificate of completion · 25 August 2025</p><a className="certificate-link" href="/certificates/tata-genai-data-analytics-certificate.png" target="_blank" rel="noreferrer">View certificate <ExternalLink size={15}/></a></article>
            <article className="certificate-card"><div className="certificate-top"><span className="certificate-kind">DELOITTE · FORAGE</span><span className="certificate-mark"><Award size={19}/></span></div><h3>Data Analytics Job Simulation</h3><p>Certificate of completion · 3 October 2025</p><a className="certificate-link" href="/certificates/deloitte-data-analytics-certificate.png" target="_blank" rel="noreferrer">View certificate <ExternalLink size={15}/></a></article>
          </div>
          <p className="learning-footnote">The portfolio currently lists the 4 certificates supplied for review.</p>
        </div>
      </section>

      <section className="contact section-wrap section-pad" id="contact">
        <div className="contact-panel">
          <div className="contact-glow" />
          <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
          <h2>Let's build something<br/><span>meaningful.</span></h2>
          <p>I'm open to entry-level opportunities, collaborations, and conversations about technology.</p>
          <a className="button button-white" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=Let%27s%20connect`} target="_blank" rel="noreferrer">Say hello <ArrowUpRight size={17}/></a>
          <div className="contact-links">
            <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`} target="_blank" rel="noreferrer"><Mail size={17}/> Gmail</a>
            <a href={`https://wa.me/${profile.phone}`} target="_blank" rel="noreferrer"><MessageCircle size={17}/> WhatsApp</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
          </div>
        </div>
      </section>
    </main>

    <footer className="footer section-wrap">
      <a className="wordmark" href="#home">HK<span>.</span></a>
      <span>Designed & built by Himanshu Kumar</span>
      <a href="#home">Back to top ↑</a>
    </footer>
  </div>;
}

export default App;