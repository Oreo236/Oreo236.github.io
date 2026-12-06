function Contact() {
    return (
        <section id="contact">
            <div className="container">
                <Reveal as="h2" className="section-title"><small>let's chat</small>Get In Touch</Reveal>
                <Reveal className="contact-content">
                    <p className="contact-script">Have an idea, a role, or a recipe to swap?</p>
                    <p>I'm always open to new projects, creative ideas and opportunities to be part of your vision. Send me a note and I'll get back to you.</p>
                    <a href="mailto:oaa42@cornell.edu" className="btn btn-lg"><i className="fas fa-envelope"></i> Email me</a>
                    <div className="social-links">
                        <a href="https://github.com/Oreo236" target="_blank" rel="noopener" aria-label="GitHub"><i className="fab fa-github"></i></a>
                        <a href="https://www.linkedin.com/in/oreoluwa-adeniyi-a43087238/" target="_blank" rel="noopener" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
