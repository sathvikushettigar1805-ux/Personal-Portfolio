import SectionHeading from '../components/SectionHeading';
import ContactForm from '../components/ContactForm';
import { SOCIAL_LINKS } from '../constants';
import useScrollReveal from '../hooks/useScrollReveal';
import '../styles/contact.css';

function Contact() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      id="contact"
      className={`section section-alt reveal ${isVisible ? 'visible' : ''}`}
      ref={ref}
    >
      <div className="container">
        <SectionHeading
          title="Get In Touch"
          subtitle="Have a question or want to work together? Send me a message."
        />

        <div className="contact-layout">
          <ContactForm />

          <div className="contact-alt">
            <p>Prefer email directly?</p>
            <a href={`mailto:${SOCIAL_LINKS.email}`} className="contact-email-link">
              {SOCIAL_LINKS.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;