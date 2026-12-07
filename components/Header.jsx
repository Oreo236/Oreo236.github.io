function Header() {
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
                        A Cornell CS senior graduating in May 2027.
                    </p>
                    <p className="hero-sub">
                        I built deployment automation at FICO, and I build web apps that solve problems I run into myself.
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
                </div>
            </div>

            <div className="scallop" aria-hidden="true" />
        </header>
    );
}
