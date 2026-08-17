import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import useFetch from '../hooks/useFetch';
import useScrollReveal from '../hooks/useScrollReveal';
import { getAllProjects } from '../services/projectService';
import '../styles/projects.css';

function Projects() {
  const { data, loading, error } = useFetch(getAllProjects, []);
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      id="projects"
      className={`section reveal ${isVisible ? 'visible' : ''}`}
      ref={ref}
    >
      <div className="container">
        <SectionHeading
          title="Projects"
          subtitle="A selection of things I've built"
        />

        {loading && <p className="projects-status">Loading projects...</p>}

        {error && <p className="projects-status projects-error">{error}</p>}

        {!loading && !error && data?.data?.length === 0 && (
          <p className="projects-status">No projects to show yet.</p>
        )}

        {!loading && !error && data?.data?.length > 0 && (
          <div className="projects-grid">
            {data.data.map((project) => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;