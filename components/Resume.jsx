function Resume() {
    const { education, experience, alsoBuilt, skillGroups, organizations, spokenLanguages, pdf } = resumeData;
    const [filter, setFilter] = React.useState('all');
    const [open, setOpen] = React.useState(() => new Set([experience[0].id]));

    const items = experience.filter(e => filter === 'all' || e.type === filter);
    const allOpen = items.every(e => open.has(e.id));

    const toggle = id => setOpen(prev => {
        const next = new Set(prev);
        next.has(id) ? next.delete(id) : next.add(id);
        return next;
    });
    const toggleAll = () => setOpen(prev => {
        const next = new Set(prev);
        items.forEach(e => allOpen ? next.delete(e.id) : next.add(e.id));
        return next;
    });

    const filters = [
        { id: 'all', label: 'Everything' },
        { id: 'work', label: 'Work' },
        { id: 'leadership', label: 'Leadership' },
    ];

    return (
        <section id="resume" className="resume-section">
            <div className="container">
                <Reveal as="h2" className="section-title"><small>my story so far</small>Resume</Reveal>
                <Reveal as="p" className="section-intro">
                    Tap any role to unfold what I actually did there. Prefer a PDF? Grab the latest version.
                </Reveal>

                <Reveal className="resume-actions">
                    <a href={pdf} download="Oreoluwa_Adeniyi_Resume.pdf" className="btn btn-lg">
                        <i className="fas fa-download"></i> Download resume (PDF)
                    </a>
                    <a href={pdf} target="_blank" rel="noopener" className="btn btn-outline btn-lg">
                        <i className="fas fa-eye"></i> View in browser
                    </a>
                </Reveal>

                {/* Education */}
                <Reveal className="edu-card">
                    <div className="edu-icon">🎓</div>
                    <div className="edu-body">
                        <div className="edu-top">
                            <h3>{education.school}</h3>
                            <span className="date-pill">{education.date}</span>
                        </div>
                        <p className="edu-degree">{education.degree}</p>
                        <p className="edu-college">{education.college}</p>
                        <div className="chip-row">
                            {education.coursework.map(c => <span key={c} className="project-tag">{c}</span>)}
                        </div>
                    </div>
                </Reveal>

                {/* Timeline controls */}
                <div className="timeline-controls">
                    <div className="tab-container">
                        {filters.map(f => (
                            <button key={f.id} className={`tab ${filter === f.id ? 'active' : ''}`} onClick={() => setFilter(f.id)}>{f.label}</button>
                        ))}
                    </div>
                    <button className="link-btn" onClick={toggleAll}>{allOpen ? 'Collapse all' : 'Expand all'}</button>
                </div>

                {/* Timeline */}
                <div className="timeline">
                    {items.map((e, i) => {
                        const isOpen = open.has(e.id);
                        return (
                            <Reveal key={e.id} delay={Math.min(i, 3) * 80} className={`t-item ${e.type} ${isOpen ? 'open' : ''}`}>
                                <span className="t-dot" aria-hidden="true">{e.emoji}</span>
                                <div className="t-card">
                                    <button className="t-head" onClick={() => toggle(e.id)} aria-expanded={isOpen}>
                                        <div className="t-title">
                                            <h3>{e.role}</h3>
                                            <p>{e.org}{e.place ? ` · ${e.place}` : ''}</p>
                                        </div>
                                        <span className="date-pill">{e.date}</span>
                                        <i className="fas fa-chevron-down t-chev" aria-hidden="true"></i>
                                    </button>
                                    <div className="t-panel">
                                        <div>
                                            <ul>{e.bullets.map((b, j) => <li key={j}>{b}</li>)}</ul>
                                            {e.link && <a className="t-link" href={e.link.href} target="_blank" rel="noopener"><i className="fas fa-arrow-up-right-from-square"></i> {e.link.label}</a>}
                                            <div className="chip-row">
                                                {e.tags.map(t => <span key={t} className="project-tag">{t}</span>)}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Reveal>
                        );
                    })}
                </div>

                {/* Also built */}
                <Reveal as="h3" className="resume-sub">Also built <a href="#projects">(more in Projects ↓)</a></Reveal>
                <div className="also-grid">
                    {alsoBuilt.map((p, i) => (
                        <Reveal key={p.name} delay={i * 100} className="also-card">
                            <div className="also-emoji">{p.emoji}</div>
                            <h4>{p.name}</h4>
                            <small>{p.tech}</small>
                            <p>{p.text}</p>
                        </Reveal>
                    ))}
                </div>

                {/* Skills */}
                <Reveal as="h3" className="resume-sub">Technical skills</Reveal>
                <div className="skill-groups">
                    {skillGroups.map((g, i) => (
                        <Reveal key={g.title} delay={i * 100} className="skill-group">
                            <h4>{g.title}</h4>
                            <div className="skills-container">
                                {g.items.map(s => <span key={s} className="skill">{s}</span>)}
                            </div>
                        </Reveal>
                    ))}
                </div>

                {/* Beyond work */}
                <Reveal as="h3" className="resume-sub">Communities &amp; languages</Reveal>
                <Reveal className="chip-row center">
                    {organizations.map(o => <span key={o} className="project-tag">{o}</span>)}
                    {spokenLanguages.map(l => <span key={l} className="project-tag alt">{l}</span>)}
                </Reveal>
            </div>
        </section>
    );
}
