function App() {
    const [modalOpen,   setModalOpen]   = React.useState(false);
    const [currentVideo, setCurrentVideo] = React.useState("");

    const openVideoModal = embed => { setCurrentVideo(embed); setModalOpen(true); };
    const closeVideoModal = ()   => { setModalOpen(false);    setCurrentVideo(""); };

    React.useEffect(() => { if (window.hideLoader) window.hideLoader(); }, []);

    React.useEffect(() => {
        const onKey = e => { if (e.key === 'Escape') closeVideoModal(); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    return (
        <div>
            <Nav />
            <Header />
            <Projects projects={projectsData} openVideoModal={openVideoModal} />
            <Resume />
            <About skills={skillsData} />
            <Contact />
            <Footer />
            <VideoModal isOpen={modalOpen} videoEmbed={currentVideo} onClose={closeVideoModal} />
            <SparkleTrail />
            <PetCursor />
        </div>
    );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
