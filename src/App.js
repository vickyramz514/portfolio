import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiArrowRight, FiArrowUp, FiCode, FiDownload, FiMail, FiMapPin, FiMenu, FiMoon, FiSend, FiSun, FiX } from 'react-icons/fi';
import heroImage from './assets/portfolio-hero.webp';
import { contact, featuredProjects, moreProjects, skills } from './portfolio';
import './App.css';

const sections = ['Home', 'About', 'Projects', 'Experience', 'Contact'];
const resumeUrl = `${process.env.PUBLIC_URL}/resume.pdf`;

const revealProps = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
};

function useTheme() {
  const [theme, setTheme] = useState(() => {
    const stored = typeof window !== 'undefined' ? window.localStorage.getItem('theme') : null;
    if (stored) return stored;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  return [theme, setTheme];
}

function ThemeToggle({ theme, setTheme }) {
  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
    >
      {theme === 'dark' ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
    </button>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      className={`back-to-top${visible ? ' is-visible' : ''}`}
      type="button"
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <FiArrowUp aria-hidden="true" />
    </button>
  );
}

function ResumeLink({ className = '' }) {
  return (
    <a className={`button ${className}`} href={resumeUrl} download="Vigneshwar-R-Resume.pdf">
      <FiDownload aria-hidden="true" />
      Download Resume
    </a>
  );
}

function Header({ theme, setTheme }) {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  useEffect(() => {
    const updateSection = () => {
      const offset = window.innerHeight * 0.24;
      const visible = [...sections].reverse().find((label) => {
        const section = document.getElementById(label.toLowerCase());
        return section.getBoundingClientRect().top <= offset;
      });
      const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
      const viewingExperience = window.location.hash === '#experience';
      const active = atBottom && window.scrollY > 0
        ? (viewingExperience ? 'Experience' : 'Contact')
        : (visible ?? 'Home');
      setActiveSection(active.toLowerCase());
    };

    updateSection();
    window.addEventListener('scroll', updateSection, { passive: true });
    window.addEventListener('resize', updateSection);
    window.addEventListener('hashchange', updateSection);
    return () => {
      window.removeEventListener('scroll', updateSection);
      window.removeEventListener('resize', updateSection);
      window.removeEventListener('hashchange', updateSection);
    };
  }, []);

  function handleMenuKey(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      menuButton.current.focus();
    }
  }

  return (
    <header className="site-header" onKeyDown={handleMenuKey}>
      <div className="container header-inner">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
          <FiCode aria-hidden="true" />
          <span>Vigneshwar R.</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          ref={menuButton}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
        <nav id="primary-navigation" className={menuOpen ? 'navigation is-open' : 'navigation'} aria-label="Main navigation">
          {sections.map((section) => {
            const target = section.toLowerCase();
            return (
              <a
                key={section}
                href={`#${target}`}
                aria-current={activeSection === target ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {section}
              </a>
            );
          })}
        </nav>
        <ThemeToggle theme={theme} setTheme={setTheme} />
        <ResumeLink className="button-primary header-resume" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="role-label">Senior Software Engineer</p>
          <h1 id="hero-title">Mobile &amp; Full-Stack <span>Engineer</span></h1>
          <p className="hero-description">
            I build scalable mobile applications and end-to-end web platforms. I bring 8+ years of experience across React Native, React.js, Node.js, and cloud deployments.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              <FiSend aria-hidden="true" /> View My Work
            </a>
            <ResumeLink className="button-outline" />
          </div>
          <dl className="hero-metrics">
            <div><dt>Years Experience</dt><dd>8+</dd></div>
            <div><dt>Apps Published</dt><dd>10+</dd></div>
            <div><dt>Industry Domains<span className="metric-note">Healthcare, Finance, Logistics</span></dt><dd>3+</dd></div>
          </dl>
        </motion.div>
        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={heroImage}
            alt="DataCaptain market dashboard on a laptop beside the VCare storefront on a phone"
            width="586"
            height="394"
            fetchPriority="high"
          />
        </motion.div>
      </div>
    </section>
  );
}

function TechnologyStack() {
  return (
    <section className="stack-section" id="about" aria-labelledby="stack-title">
      <div className="container stack-layout">
        <motion.div {...revealProps}>
          <p className="eyebrow">Technical Skills</p>
          <h2 id="stack-title">My Technology Stack</h2>
          <p className="section-intro">I work across mobile, web, backend, and cloud, from application architecture through release.</p>
        </motion.div>
        <ul className="skill-grid">
          {skills.map(({ name, description, icon: Icon, color }, index) => (
            <motion.li
              className="skill-card"
              key={name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <Icon style={{ color }} aria-hidden="true" />
              <div><h3>{name}</h3><p>{description}</p></div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProjectCard({ project, onSelect, index = 0 }) {
  const Icon = project.icon;
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: Math.min(index, 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      {project.image && <img className="project-image" src={project.image} alt={project.imageAlt} loading="lazy" />}
      <div className="project-body">
        <div className="project-heading">
          <span className={`project-icon ${project.theme}`}><Icon aria-hidden="true" /></span>
          <h3>{project.title}</h3>
          <span className="category">{project.category}</span>
        </div>
        <p>{project.description}</p>
        <ul className="technology-tags" aria-label="Technologies">
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <button className="text-link project-link" type="button" onClick={() => onSelect(project)} aria-label={`View case study for ${project.title}`}>
          View Case Study <FiArrowRight aria-hidden="true" />
        </button>
      </div>
    </motion.article>
  );
}

function CaseStudy({ project, onClose, dialogRef }) {
  useEffect(() => {
    const dialog = dialogRef.current;
    if (project && !dialog.open) dialog.showModal();
  }, [project, dialogRef]);

  return (
    <dialog className="case-study" ref={dialogRef} onClose={onClose} aria-labelledby="case-study-title">
      {project && (
        <>
          <button className="dialog-close" type="button" onClick={() => dialogRef.current.close()} aria-label="Close case study">
            <FiX aria-hidden="true" />
          </button>
          <p className="eyebrow">{project.category}</p>
          <h2 id="case-study-title">{project.title}</h2>
          {project.image && <img src={project.image} alt={project.imageAlt} />}
          <p>{project.description}</p>
          {project.highlights && (
            <ul className="case-study-highlights">
              {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          )}
          <ul className="technology-tags" aria-label="Technologies">
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
          {project.live && (
            <a className="text-link" href={project.live} target="_blank" rel="noreferrer">
              View on Google Play <FiArrowRight aria-hidden="true" />
            </a>
          )}
        </>
      )}
    </dialog>
  );
}

function Projects() {
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const dialogRef = useRef(null);

  return (
    <section className="projects-section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">Case Studies</p>
            <h2 id="projects-title">Selected Projects</h2>
            <p className="section-intro">Mobile and web projects across e-commerce, finance, and logistics.</p>
          </div>
          <button
            className="text-link"
            type="button"
            aria-expanded={showAll}
            aria-controls="additional-projects"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? 'Show Fewer Projects' : 'View All Projects'} <FiArrowRight aria-hidden="true" />
          </button>
        </div>
        <div className="project-grid">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} onSelect={setSelectedProject} index={index} />
          ))}
        </div>
        <div className="project-grid additional-projects" id="additional-projects" hidden={!showAll}>
          {moreProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} onSelect={setSelectedProject} index={index} />
          ))}
        </div>
      </div>
      <CaseStudy project={selectedProject} onClose={() => setSelectedProject(null)} dialogRef={dialogRef} />
    </section>
  );
}

function Experience() {
  return (
    <section className="experience-section" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">Professional Experience</p>
            <h2 id="experience-title">Work Experience</h2>
          </div>
          <a className="text-link" href={resumeUrl} target="_blank" rel="noreferrer">
            View Full Experience <FiArrowRight aria-hidden="true" />
          </a>
        </div>
        <motion.ol className="timeline" {...revealProps}>
          <li>
            <div className="timeline-role">
              <h3>Software Engineer / React Native Engineer</h3>
              <p>Colan Info Tech Pvt. Ltd.</p>
            </div>
            <p className="timeline-date"><time dateTime="2018-02">Feb 2018</time> – Present</p>
            <ul className="timeline-details">
              <li>Build and maintain React Native applications for iOS and Android.</li>
              <li>Integrate APIs, payments, push notifications, and location services.</li>
              <li>Coordinate testing, code signing, and App Store and Google Play releases.</li>
            </ul>
          </li>
        </motion.ol>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <motion.div className="contact-panel" {...revealProps}>
          <div className="contact-copy">
            <p className="eyebrow">Get in Touch</p>
            <h2 id="contact-title">Let’s Build Something Great <span>Together</span></h2>
            <p className="section-intro">I’m open to opportunities in mobile and full-stack development. Let’s talk about what I can bring to your team.</p>
          </div>
          <address className="contact-details">
            <a href={`mailto:${contact.email}`}><FiMail aria-hidden="true" /> {contact.email}</a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer"><FaLinkedin aria-hidden="true" /> LinkedIn</a>
            <a href={contact.github} target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /> github.com/vigneshwar-r</a>
            <span><FiMapPin aria-hidden="true" /> {contact.location}</span>
          </address>
          <a className="button button-primary" href={`mailto:${contact.email}`}>
            <FiSend aria-hidden="true" /> Send a Message
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default function App() {
  const [theme, setTheme] = useTheme();

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header theme={theme} setTheme={setTheme} />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <TechnologyStack />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <BackToTop />
    </>
  );
}
