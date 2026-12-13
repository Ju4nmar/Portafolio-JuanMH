import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import { PROJECTS } from "../data/projects";

export default function Projects() {
  return (
    <section id="proyectos">
      <div className="container">
        <h2>Mis Proyectos</h2>
        <p className="section-subtitle">
          Aplicaciones web para coordinar obras y mantener informadas a las comunidades residenciales.
        </p>

        <div className="projects">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.1}>
              <ProjectCard project={project} featured={index === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
