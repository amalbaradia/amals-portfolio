import { useState } from 'react'
import projects from '../data/projects'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'

function Projects() {
    const [selectedProject, setSelectedProject] = useState(null)

    return (
        <section id="projects" className="section">
            <h2>Featured Projects</h2>
            <p className="section-subtext">
                Click any project to open a detailed view with its technologies,
                reflection, strengths, and links.
            </p>

            <div className="projects-preview-grid">
                {projects.map((project, index) => (
                    <ProjectCard
                        key={index}
                        project={project}
                        onOpen={setSelectedProject}
                    />
                ))}
            </div>

            <ProjectModal
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </section>
    )
}

export default Projects