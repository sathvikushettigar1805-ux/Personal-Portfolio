import { PERSONAL_INFO, RESUME_PATH, SOCIAL_LINKS } from '../constants';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import '../styles/hero.css';

function Home() {
  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <p className="hero-eyebrow">Hi, I am</p>
        <h1 className="hero-name">{PERSONAL_INFO.name}</h1>
        <h2 className="hero-role">{PERSONAL_INFO.role}</h2>
        <p className="hero-tagline">{PERSONAL_INFO.tagline}</p>

        <div className="hero-actions">
          <a href={RESUME_PATH} download className="btn btn-primary">
            Download Resume
          </a>
          <a href={RESUME_PATH} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            View Resume
          </a>
          <a href="#projects" className="btn btn-outline">
            View Projects
          </a>
        </div>

        <div className="hero-socials">
          <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FaGithub />
          </a>
          <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Home;