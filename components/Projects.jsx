function Projects({ projects, openVideoModal }) {
    const [showMore,  setShowMore]  = React.useState(false);
    const [activeTab, setActiveTab] = React.useState("all");

    const featured = projects.filter(p => p.featured).sort((a, b) => a.featured - b.featured);
    const others   = projects.filter(p => !p.featured);
    // Only show categories that actually have projects
    const categories = ["all", ...new Set(others.map(p => p.category))];
    const visible = others.filter(p => activeTab === "all" || p.category === activeTab);

    const grid = list => (
        <div className="projects-grid">
            {list.map((project, i) => (
                <Reveal key={project.id} delay={(i % 3) * 100}>
                    <ProjectCard project={project} openVideoModal={openVideoModal} />
                </Reveal>
            ))}
        </div>
    );

    return (
        <section id="projects" className="projects-section">
            <div className="container">
                <Reveal as="h2" className="section-title"><small>things I've made</small>Featured Projects</Reveal>

                {grid(featured)}

                <div className="more-toggle">
                    <button className="btn btn-outline" onClick={() => setShowMore(v => !v)} aria-expanded={showMore}>
                        {showMore ? 'Show fewer' : `More projects (${others.length})`}
                    </button>
                    <a href="https://github.com/Oreo236" className="btn" target="_blank" rel="noopener">
                        <i className="fab fa-github"></i> View my GitHub
                    </a>
                </div>

                {showMore && (
                    <div className="more-projects">
                        <div className="tab-container">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    className={`tab ${activeTab === cat ? 'active' : ''}`}
                                    onClick={() => setActiveTab(cat)}
                                >
                                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                </button>
                            ))}
                        </div>
                        {grid(visible)}
                    </div>
                )}
            </div>
        </section>
    );
}
