function Outcomes() {
    const outcomes = [
        'Analyze business and technical requirements to support software solutions',
        'Design and develop software applications using appropriate tools and languages',
        'Build and use databases to support application needs',
        'Design user-centered interfaces and web experiences',
        'Test, debug, and improve program functionality',
        'Apply analytical and problem-solving skills to technical challenges',
        'Use current technologies, frameworks, and development environments',
        'Work effectively in team-based and project-based environments',
        'Communicate technical ideas clearly in written and verbal formats',
        'Demonstrate professionalism, organization, and continuous learning'
    ]

    return (
        <section id="outcomes" className="section">
            <h2>Program Learning Outcomes</h2>

            <div className="card">
                <p>
                    Across these projects, I demonstrate core Computer Programming and Analysis
                    program outcomes through software design, database work, full-stack development,
                    debugging, communication, and professional presentation.
                </p>

                <ul className="outcomes-list">
                    {outcomes.map((outcome, index) => (
                        <li key={index}>{outcome}</li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default Outcomes