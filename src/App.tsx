import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowDownRight, ArrowUpRight, Github,
  Linkedin, Mail, Menu, X, Code2, Database, Server, Layers3,
  MapPin, GraduationCap, ExternalLink
} from "lucide-react";

type Project = {
  number: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  github: string;
  demo?: string;
  featured?: boolean;
  detail: string;
};

const projects: Project[] = [
  {
    number: "01",
    name: "FastAPI E-Commerce Backend",
    category: "BACKEND ENGINEERING",
    description: "A Python API project exploring the backend foundations of an e-commerce application.",
    detail: "The project brings together API development, persistence, authentication, and supporting services. See the repository for implementation details and setup instructions.",
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Redis", "Celery", "RabbitMQ", "Docker"],
    github: "https://github.com/sankar-ayudham/fastapi-ecommerce-backend",
    featured: true,
  },
  {
    number: "02",
    name: "TaskPilot",
    category: "FULL-STACK APPLICATION",
    description: "A task management application built around authenticated, user-specific task workflows.",
    detail: "The project combines a FastAPI backend with a React client, PostgreSQL persistence, JWT authentication, and Alembic database migrations.",
    stack: ["Python", "FastAPI", "React", "PostgreSQL", "SQLAlchemy", "JWT", "Alembic"],
    github: "https://github.com/sankar-ayudham/TaskPilot",
  },
  {
    number: "03",
    name: "AI Job Portal",
    category: "AI · FULL-STACK",
    description: "A hiring platform connecting candidate and recruiter workflows with AI-assisted resume tools.",
    detail: "The application includes candidate and recruiter experiences, job and application workflows, resume handling, and AI-assisted resume feedback. It uses a React client and Node/Express API backed by MongoDB.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Groq API", "Cloudinary"],
    github: "https://github.com/sankar-ayudham/ai-job-portal",
    demo: "https://ai-job-portal-xi.vercel.app/",
    featured: true,
  },
  {
    number: "04",
    name: "JourneyPilot",
    category: "AI · FULL-STACK",
    description: "An AI travel planner that turns trip preferences into structured itineraries and budget breakdowns.",
    detail: "Built with a React client and Express API, the application uses Gemini for itinerary generation and MongoDB for saved trip data. Its planning output includes day-by-day suggestions and itemized costs in INR.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Gemini API", "JWT"],
    github: "https://github.com/sankar-ayudham/AI-TRAVEL-PLANNER",
    demo: "https://journey-pilot.vercel.app/",
  },
  {
    number: "05",
    name: "Face Recognition",
    category: "COMPUTER VISION",
    description: "A Python computer-vision project exploring face detection and classification.",
    detail: "The repository documents an image-processing workflow using OpenCV with PCA and SVM techniques, exposed through a Flask application.",
    stack: ["Python", "OpenCV", "PCA", "SVM", "Flask"],
    github: "https://github.com/sankar-ayudham/faceRecognitionProject",
  },
];

const skills = [
  { title: "Languages", icon: Code2, items: ["Python", "JavaScript", "SQL"] },
  { title: "Backend", icon: Server, items: ["FastAPI", "Node.js", "Express.js", "REST APIs", "JWT"] },
  { title: "Data", icon: Database, items: ["PostgreSQL", "MongoDB", "MySQL", "Redis"] },
  { title: "Frontend & Tools", icon: Layers3, items: ["React", "TypeScript", "HTML", "CSS", "Git", "Docker", "Postman"] },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const } },
};

function SectionLabel({ number, children }: { number: string; children: string }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span><i /></div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="grain" aria-hidden="true" />
      <header className="topbar">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Sankar Ayudham home">
          <span className="brand-mark">SA</span><span>SANKAR AYUDHAM<span className="brand-dot">.</span></span>
        </a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="primary-navigation">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav id="primary-navigation" className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
          {[["About", "#about"], ["Work", "#work"], ["Stack", "#stack"], ["Contact", "#contact"]].map(([label, href]) =>
            <a key={label} href={href} onClick={closeMenu}>{label}</a>
          )}
          <a className="nav-availability" href="mailto:ayudhamsankar@gmail.com"><span /> Available for opportunities</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-kicker"><span className="status-dot" /> SOFTWARE ENGINEER · HYDERABAD, INDIA</div>
          <div className="hero-grid">
            <div className="hero-copy">
              <motion.p className="eyebrow" initial="hidden" animate="visible" variants={fadeUp}>BUILDING SYSTEMS THAT MAKE SENSE.</motion.p>
              <motion.h1 initial="hidden" animate="visible" variants={fadeUp}>Sankar<br /><em>Ayudham.</em></motion.h1>
              <motion.div className="hero-bottom" initial="hidden" animate="visible" variants={fadeUp}>
                <p className="hero-role">Python Backend Developer <span> / </span> Software Engineer</p>
                <p className="hero-intro">I build backend systems, thoughtful web applications, and AI-powered products — with a focus on clean APIs and practical engineering.</p>
                <div className="hero-actions">
                  <a className="button button-light" href="#work">Explore selected work <ArrowDownRight size={16} /></a>
                  <a className="text-link" href="mailto:ayudhamsankar@gmail.com">Get in touch <ArrowUpRight size={15} /></a>
                </div>
              </motion.div>
            </div>
            <motion.aside className="hero-aside" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.7 }}>
              <div className="orbit-art" aria-hidden="true">
                <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit-core">SA<span> / 26</span></div>
                <span className="orbit-tag tag-top">PYTHON</span><span className="orbit-tag tag-right">API</span><span className="orbit-tag tag-bottom">SYSTEMS</span>
              </div>
              <div className="aside-note"><span>01 — 05</span><span>SELECTED PROJECTS<br />& ENGINEERING NOTES</span></div>
            </motion.aside>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </section>

        <section className="intro-section section-wrap" id="about">
          <SectionLabel number="01">A LITTLE ABOUT ME</SectionLabel>
          <div className="intro-grid">
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>Curious by nature.<br /><span>Engineer by practice.</span></motion.h2>
            <motion.div className="intro-text" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <p>I’m a Computer Science graduate from KL University, interested in the engineering behind reliable software — from API design and data modeling to the details that make an application useful.</p>
              <p>My work spans Python backend development, full-stack applications, and applied AI. I enjoy understanding how the pieces fit together, not just making the interface work.</p>
              <div className="education-line"><GraduationCap size={18} /><span><strong>B.Tech, Computer Science & Engineering</strong><small>KL University · 2026 · 9.02 / 10 CGPA</small></span></div>
            </motion.div>
          </div>
        </section>

        <section className="work-section section-wrap" id="work">
          <SectionLabel number="02">SELECTED WORK</SectionLabel>
          <div className="section-heading-row"><h2>Things I’ve<br /><span>been building.</span></h2><p>A selection of backend systems, full-stack products, and experiments. Each one taught me something new about building software.</p></div>
          <div className="project-list">
            {projects.map((project) => (
              <motion.article className="project-row" key={project.number} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={fadeUp}>
                <div className="project-index">{project.number}</div>
                <div className="project-main">
                  <div className="project-meta">{project.category}{project.featured && <span className="featured-label">FEATURED</span>}</div>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <p className="project-detail">{project.detail}</p>
                  <div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer" aria-label={project.name + " source code"}>Source <Github size={15} /></a>
                  {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" aria-label={project.name + " live demo"}>Live demo <ExternalLink size={14} /></a>}
                </div>
              </motion.article>
            ))}
          </div>
          <div className="github-more"><span>MORE CODE & EXPERIMENTS ON GITHUB</span><a href="https://github.com/sankar-ayudham" target="_blank" rel="noreferrer">Visit GitHub <ArrowUpRight size={16} /></a></div>
        </section>

        <section className="stack-section section-wrap" id="stack">
          <SectionLabel number="03">TOOLS OF THE TRADE</SectionLabel>
          <div className="section-heading-row"><h2>My working<br /><span>toolkit.</span></h2><p>Technologies I’ve used while building projects and exploring software engineering.</p></div>
          <div className="skills-grid">
            {skills.map(({ title, icon: Icon, items }, i) => (
              <motion.div className="skill-card" key={title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <div className="skill-card-top"><span>0{i + 1}</span><Icon size={19} strokeWidth={1.5} /></div>
                <h3>{title}</h3><div className="skill-items">{items.map((item) => <span key={item}>{item}</span>)}</div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="approach-section section-wrap">
          <SectionLabel number="04">HOW I LIKE TO WORK</SectionLabel>
          <div className="approach-grid">
            <h2>Good software<br />starts with <em>good thinking.</em></h2>
            <div className="approach-points">
              <div><span>01</span><p><strong>Understand the problem.</strong> Start with the user, the constraints, and the actual need before reaching for a tool.</p></div>
              <div><span>02</span><p><strong>Keep the foundations clear.</strong> Prefer understandable APIs, deliberate data models, and code that can be maintained.</p></div>
              <div><span>03</span><p><strong>Build, test, improve.</strong> Learn by shipping practical projects, checking assumptions, and refining what works.</p></div>
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <SectionLabel number="05">LET’S CONNECT</SectionLabel>
          <div className="contact-inner">
            <div><p className="eyebrow">HAVE A ROLE, IDEA, OR QUESTION?</p><h2>Let’s make<br /><em>something useful.</em></h2></div>
            <div className="contact-right"><p>I’m interested in entry-level opportunities across Python backend development and software engineering. If my work feels relevant, I’d be glad to hear from you.</p><a className="email-link" href="mailto:ayudhamsankar@gmail.com">ayudhamsankar@gmail.com <ArrowUpRight size={19} /></a></div>
          </div>
          <div className="social-row">
            <a href="https://github.com/sankar-ayudham" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a>
            <a href="https://www.linkedin.com/in/ayudhamsankar/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></a>
            <a href="mailto:ayudhamsankar@gmail.com"><Mail size={16} /> Email <ArrowUpRight size={13} /></a>
            <span className="location"><MapPin size={14} /> Hyderabad, India</span>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#top"><span className="brand-mark">SA</span><span>SANKAR AYUDHAM<span className="brand-dot">.</span></span></a><span>DESIGNED & BUILT WITH INTENTION · © {new Date().getFullYear()}</span><a href="#top">BACK TO TOP ↑</a></footer>
    </div>
  );
}

export default App;
