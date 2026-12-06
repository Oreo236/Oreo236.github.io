function About({ skills }) {
    const pillars = [
        { icon: '💻', title: 'I build',   text: 'Web apps with React, APIs and databases, from game ideas to nonprofit sites.' },
        { icon: '🧁', title: 'I bake',    text: 'Recipes are just algorithms you can eat, which is why half my projects are about food.' },
        { icon: '📚', title: 'I teach',   text: 'Tutoring taught me that if I can explain it simply, I really understand it.' },
    ];

    return (
        <section id="about">
            <div className="container">
                <Reveal as="h2" className="section-title"><small>a little</small>About Me</Reveal>

                <div className="about-content">
                    <Reveal className="about-story">
                        <p>Hello! I'm a developer who loves turning complex problems into simple, beautiful experiences. I care just as much about how something <em>feels</em> as how it works.</p>
                        <p>When I'm not coding you will find me baking, reading a book, exploring new technologies or tutoring. Soft aesthetic, serious engineering. Both can be true.</p>
                    </Reveal>

                    <div className="pillars">
                        {pillars.map((p, i) => (
                            <Reveal key={p.title} delay={i * 120} className="pillar">
                                <div className="pillar-icon">{p.icon}</div>
                                <h3>{p.title}</h3>
                                <p>{p.text}</p>
                            </Reveal>
                        ))}
                    </div>

                    <Reveal>
                        <h3 className="skills-title">My Skills</h3>
                        <div className="skills-container">
                            {skills.map((skill, i) => (
                                <span key={i} className="skill">{skill}</span>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
