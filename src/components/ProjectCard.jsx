function ProjectCard({ project, onOpen }) {
    return (
        <article className="project-card-preview" onClick={() => onOpen(project)} tabIndex="0">
            <div className="project-preview-content">
                <p className="project-course">{project.course}</p>
                <h3>{project.title}</h3>

                <p className="project-preview-text">
                    {project.description.length > 140
                        ? project.description.substring(0, 140) + '...'
                        : project.description}
                </p>

                <div className="chip-wrap preview-chips">
                    {project.technologies.slice(0, 4).map((tech, index) => (
                        <span key={index} className="chip">{tech}</span>
                    ))}
                </div>

                <button
                    className="view-details-btn"
                    onClick={(e) => {
                        e.stopPropagation()
                        onOpen(project)
                    }}
                >
                    View Details
                </button>
            </div>
        </article>
    )
}

export default ProjectCard