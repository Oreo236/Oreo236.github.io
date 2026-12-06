function App() {
    const [activeTab,   setActiveTab]   = React.useState("all");
    const [searchTerm,  setSearchTerm]  = React.useState("");
    const [activeTags,  setActiveTags]  = React.useState([]);
    const [modalOpen,   setModalOpen]   = React.useState(false);
    const [currentVideo, setCurrentVideo] = React.useState("");

    const toggleTag = tag =>
        setActiveTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);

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
            <About skills={skillsData} />
            <Resume />
            <Projects
                projects={projectsData}
                activeTab={activeTab}    setActiveTab={setActiveTab}
                openVideoModal={openVideoModal}
                searchTerm={searchTerm}  setSearchTerm={setSearchTerm}
                activeTags={activeTags}  toggleTag={toggleTag}
            />
            <Contact />
            <Footer />
            <VideoModal isOpen={modalOpen} videoEmbed={currentVideo} onClose={closeVideoModal} />
            <SparkleTrail />
            <PetCursor />
        </div>
    );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
