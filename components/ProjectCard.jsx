function ProjectCard({ project, openVideoModal }) {
    const hasDemo = project.demoLink && project.demoLink !== '#';
    const cardRef = React.useRef(null);

    // Gentle 3D tilt on hover (skipped for reduced motion)
    const onMove = e => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const el = cardRef.current;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-6px)`;
    };
    const onLeave = () => { cardRef.current.style.transform = ''; };

    return (
        <div ref={cardRef} className="project-card" onMouseMove={onMove} onMouseLeave={onLeave}>
            <div
                className="project-cover"
                style={{ background: project.cover }}
                onClick={() => project.loomEmbed && openVideoModal(project.loomEmbed)}
                role={project.loomEmbed ? 'button' : undefined}
                tabIndex={project.loomEmbed ? 0 : undefined}
                aria-label={project.loomEmbed ? `Watch the ${project.title} demo` : undefined}
                onKeyDown={e => { if (e.key === 'Enter' && project.loomEmbed) openVideoModal(project.loomEmbed); }}
            >
                <span className="cover-emoji">{project.emoji}</span>
                <span className="cover-sparkle s1">✦</span>
                <span className="cover-sparkle s2">♡</span>
                {project.loomEmbed && (
                    <span className="play"><i className="fas fa-play"></i><b>Watch demo</b></span>
                )}
            </div>

            <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tags">
                    {project.tags.map((tag, i) => (
                        <span key={i} className="project-tag">{tag}</span>
                    ))}
                </div>

                <div className="project-links">
                    {hasDemo && <a href={project.demoLink} className="btn" target="_blank" rel="noopener">Live Demo</a>}
                    {project.isPublic && <a href={project.githubLink} className="btn btn-outline" target="_blank" rel="noopener">GitHub</a>}
                    {project.loomEmbed && (
                        <button className="btn btn-outline" onClick={() => openVideoModal(project.loomEmbed)}>
                            <i className="fas fa-play"></i> Watch Video
                        </button>
                    )}
                </div>

                {!project.isPublic && <div className="loom-badge">♡ Private code · video demo available</div>}
            </div>
        </div>
    );
}
