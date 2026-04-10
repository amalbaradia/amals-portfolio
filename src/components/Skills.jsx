function Skills() {
    const skills = [
        {
            title: 'Communication',
            text: 'I communicated ideas through reflections, presentations, documentation, and project walkthroughs.'
        },
        {
            title: 'Problem Solving',
            text: 'My work required debugging, testing, analysis, and selecting practical technical solutions.'
        },
        {
            title: 'Teamwork',
            text: 'Several projects involved collaboration, shared responsibility, and contributing effectively in group settings.'
        },
        {
            title: 'Professionalism',
            text: 'I managed deadlines, improved my work through feedback, and focused on producing polished results.'
        },
        {
            title: 'Lifelong Learning',
            text: 'Each project pushed me to learn new tools, frameworks, and ways of thinking about software development.'
        }
    ]

    return (
        <section id="skills" className="section">
            <h2>Skills</h2>

            <div className="skills-grid">
                {skills.map((skill, index) => (
                    <div className="mini-card" key={index}>
                        <h3>{skill.title}</h3>
                        <p>{skill.text}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Skills