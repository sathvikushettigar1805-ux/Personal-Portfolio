import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { SOCIAL_LINKS, PERSONAL_INFO } from '../constants';
import '../styles/footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          &copy; {year} {PERSONAL_INFO.name}. All rights reserved.
        </p>

        <div className="footer-socials">
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            aria-label="Email"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;