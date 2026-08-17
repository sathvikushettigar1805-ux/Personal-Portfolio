import SectionHeading from '../components/SectionHeading';
import SkillBadge from '../components/SkillBadge';
import { SKILLS } from '../constants';
import useScrollReveal from '../hooks/useScrollReveal';
import '../styles/skills.css';

function Skills() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      id="skills"
      className={`section reveal ${isVisible ? 'visible' : ''}`}
      ref={ref}
    >
      <div className="container">
        <SectionHeading
          title="Skills"
          subtitle="Technologies and tools I work with"
        />

        <div className="skills-grid">
          {SKILLS.map((group) => (
            <div key={group.category} className="skills-group">
              <h3>{group.category}</h3>
              <div className="skills-badges">
                {group.items.map((item) => (
                  <SkillBadge key={item} label={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;