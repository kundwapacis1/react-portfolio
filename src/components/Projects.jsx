import { projects } from "../data/project";
import "./Project.css";

function Projects() {
    return(
        <section className="projects" id="projects">
            <h2>Projects</h2>
            <div className="project-grid">
                {projects.map(projects => (
                    <div key={projects.id} className="project-card">
                        <h3>{projects.title}</h3>
                        <p>{projects.description}</p>
                        <a href="{projects.link}">View</a>
                        </div>
                ))}
            </div>
        </section>
    );
}
export default Projects;