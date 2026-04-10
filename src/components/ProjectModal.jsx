function ProjectModal({ project, onClose }) {
    if (!project) return null

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="project-modal"
                onClick={(e) => e.stopPropagation()}
            >
                <button className="modal-close" onClick={onClose} aria-label="Close project details">
                    ×
                </button>

                <p className="project-course">{project.course}</p>
                <h3>{project.title}</h3>

                <p className="modal-description">{project.description}</p>

                <h4>Technologies Used</h4>
                <div className="chip-wrap">
                    {project.technologies.map((tech, index) => (
                        <span key={index} className="chip">{tech}</span>
                    ))}
                </div>

                <h4>What I Learned</h4>
                <p>{project.learned}</p>

                <h4>How This Shows I Am an Effective Programmer Analyst</h4>
                <p>{project.skillsShown}</p>

                <h4>Key Strengths Demonstrated</h4>
                <ul>
                    {project.strengths.map((strength, index) => (
                        <li key={index}>{strength}</li>
                    ))}
                </ul>

                <div className="link-buttons modal-links">
                    {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="project-link">
                            GitHub
                        </a>
                    )}

                    {project.live && (
                        <a href={project.live} target="_blank" rel="noreferrer" className="project-link alt">
                            Live Site
                        </a>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ProjectModal