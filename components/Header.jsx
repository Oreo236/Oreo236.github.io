function Header() {
    const typed = useTyping([
        'builds apps with React',
        'bakes way too many treats',
        'explains things kindly (tutor mode)',
        'never skips the frills',
    ]);

    return (
        <header id="home" className="hero">
            <div className="hero-bg" aria-hidden="true">
                {['✿', '♡', '✦', '🎀', '✧', '♡', '✿', '✦'].map((s, i) => (
                    <span key={i} className={`float f${i}`}>{s}</span>
                ))}
            </div>

            <div className="container hero-grid">
                <div className="hero-text">
                    <p className="hero-script">hello, I'm</p>
                    <h1>Oreoluwa <em>Adeniyi</em></h1>
                    <p className="hero-role">
                        Software engineer in the making who <span className="typed">{typed}</span><span className="caret" />
                    </p>
                    <p className="hero-sub">
                        Computer Science senior at Cornell. I build things that are as thoughtful as they are pretty. Pull up a chair, there are snacks (and a bunny).
                    </p>

                    <div className="hero-cta">
                        <a href="#projects" className="btn">See my work <i className="fas fa-arrow-down"></i></a>
                        <a href="#resume" className="btn btn-outline">Resume</a>
                        <a href="#contact" className="btn btn-outline">Say hello</a>
                    </div>

                    <div className="social-links">
                        <a href="https://github.com/Oreo236" target="_blank" rel="noopener" aria-label="GitHub"><i className="fab fa-github"></i></a>
                        <a href="https://www.linkedin.com/in/oreoluwa-adeniyi-a43087238/" target="_blank" rel="noopener" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
                        <a href="mailto:oaa42@cornell.edu" aria-label="Email"><i className="fas fa-envelope"></i></a>
                    </div>
                </div>

                <div className="hero-art">
                    <div className="arch" />
                    <ChibiOre />
                    <div className="bubble">psst… go on, pet the bunny ♡</div>
                </div>
            </div>

            <div className="scallop" aria-hidden="true" />
        </header>
    );
}
