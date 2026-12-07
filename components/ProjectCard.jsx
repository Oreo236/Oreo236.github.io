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
                style={{ background: project.coverImage ? `url(${project.coverImage}) center / ${project.coverContain ? 'contain no-repeat, ' + project.cover : 'cover'}` : project.cover }}
                onClick={() => project.loomEmbed && openVideoModal(project.loomEmbed)}
                role={project.loomEmbed ? 'button' : undefined}
                tabIndex={project.loomEmbed ? 0 : undefined}
                aria-label={project.loomEmbed ? `Watch the ${project.title} demo` : undefined}
                onKeyDown={e => { if (e.key === 'Enter' && project.loomEmbed) openVideoModal(project.loomEmbed); }}
            >
                {project.award && <span className="award-badge">🏆 {project.award}</span>}
                {project.event && <span className="award-badge event">🎮 {project.event}</span>}
                {!project.coverImage && <span className="cover-emoji">{project.emoji}</span>}
                <span className="cover-sparkle s1">✦</span>
                <span className="cover-sparkle s2">♡</span>
                {project.loomEmbed && (
                    <span className="play"><i className="fas fa-play"></i><b>Watch demo</b></span>
                )}
            </div>

            <div className="project-content">
                <h3 className="project-title">{project.title}{!project.featured && project.team && <span className="team-note"> · {typeof project.team === 'string' ? project.team : 'team project'}</span>}</h3>
                <p className="project-description">{project.summary || project.description}</p>
                {project.owned && <p className="project-owned">{project.owned}</p>}

                <div className="project-tags">
                    {project.tags.map((tag, i) => (
                        <span key={i} className="project-tag">{tag}</span>
                    ))}
                </div>

                {project.screenshots && (
                    <div className="shots">
                        {project.screenshots.map((src, i) => (
                            <button key={src} className="shot" aria-label={`View screenshot ${i + 1}`}
                                    onClick={() => openVideoModal(`<img src="${src}" alt="${project.title} screenshot ${i + 1}" style="width:100%;border-radius:12px;display:block">`)}>
                                <img src={src} alt="" loading="lazy" />
                            </button>
                        ))}
                    </div>
                )}

                <div className="project-links">
                    {hasDemo && <a href={project.demoLink} className="btn" target="_blank" rel="noopener">Live Demo</a>}
                    {project.downloads && project.downloads.map(d => (
                        <a key={d.label} href={d.href} className="btn" target="_blank" rel="noopener"><i className={d.icon}></i> {d.label}</a>
                    ))}
                    {project.isPublic && <a href={project.githubLink} className="btn btn-outline" target="_blank" rel="noopener">GitHub</a>}
                    {project.loomEmbed && (
                        <button className="btn btn-outline" onClick={() => openVideoModal(project.loomEmbed)}>
                            <i className="fas fa-play"></i> Watch Video
                        </button>
                    )}
                </div>

                {!project.isPublic && project.loomEmbed && <div className="loom-badge">♡ Private code · video demo available</div>}
            </div>
        </div>
    );
}
