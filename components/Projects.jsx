function Projects({ projects, activeTab, setActiveTab, openVideoModal, searchTerm, setSearchTerm, activeTags, toggleTag }) {
    // Only show categories that actually have projects
    const categories = ["all", ...new Set(projects.map(p => p.category))];

    const filteredProjects = projects.filter(project => {
        const q = searchTerm.toLowerCase();
        const matchesCategory = activeTab === "all" || project.category === activeTab;
        const matchesSearch   = project.title.toLowerCase().includes(q) ||
                                project.description.toLowerCase().includes(q);
        const matchesTags     = activeTags.length === 0 ||
                                project.tags.some(tag => activeTags.includes(tag));
        return matchesCategory && matchesSearch && matchesTags;
    });

    return (
        <section id="projects" className="projects-section">
            <div className="container">
                <Reveal as="h2" className="section-title"><small>things I've made</small>Featured Projects</Reveal>
                <Reveal as="p" className="section-intro">
                    Most of my web apps have a Loom demo, so tap a card to watch it in action. Swift projects will be added once they're running in Xcode again.
                </Reveal>

                <div className="search-container">
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search projects…"
                        aria-label="Search projects"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="filter-container">
                    {allTags.map(tag => (
                        <button
                            key={tag}
                            className={`filter-tag ${activeTags.includes(tag) ? 'active' : ''}`}
                            onClick={() => toggleTag(tag)}
                        >
                            {tag}
                        </button>
                    ))}
                </div>

                {categories.length > 2 && (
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
                )}

                <div className="projects-grid">
                    {filteredProjects.length > 0 ? (
                        filteredProjects.map((project, i) => (
                            <Reveal key={project.id} delay={(i % 3) * 100}>
                                <ProjectCard project={project} openVideoModal={openVideoModal} />
                            </Reveal>
                        ))
                    ) : (
                        <div className="no-projects">
                            <h3>No projects found</h3>
                            <p>Try adjusting your search or filters</p>
                        </div>
                    )}
                </div>

                <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
                    <a href="https://github.com/Oreo236" className="btn" target="_blank" rel="noopener">
                        <i className="fab fa-github"></i> View my GitHub
                    </a>
                </div>
            </div>
        </section>
    );
}
