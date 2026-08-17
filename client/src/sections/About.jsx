import SectionHeading from '../components/SectionHeading';
import useScrollReveal from '../hooks/useScrollReveal';

function About() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      id="about"
      className={`section section-alt reveal ${isVisible ? 'visible' : ''}`}
      ref={ref}
    >
      <div className="container">
        <SectionHeading
          title="About Me"
          subtitle="A quick introduction to who I am and what I do"
        />
        <div style={{ maxWidth: '720px', margin: '0 auto' }}>
          <p style={{ marginBottom: '1rem' }}>
            I'm a Computer Science Engineering student with a strong interest in
            software development, problem-solving, and emerging technologies.
            I enjoy turning ideas into practical projects and continuously
            improving my technical and programming skills.
          </p>

          <p style={{ marginBottom: '1rem' }}>
            I have experience working with technologies such as Python, Java,
            JavaScript, React, Node.js, Express.js, MongoDB, and MySQL, along
            with tools like Git and GitHub. Through projects and internships,
            I've gained hands-on experience in developing applications,
            working with APIs and databases, and building responsive web
            experiences.
          </p>

          <p>
            I'm always looking to learn new technologies, build meaningful
            projects, and strengthen my problem-solving abilities. My goal is
            to grow as a software professional while creating solutions that
            are useful, reliable, and user-friendly.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;