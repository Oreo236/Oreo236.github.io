function Nav() {
    const links = [
        { id: 'home',     label: 'Home' },
        { id: 'about',    label: 'About' },
        { id: 'resume',   label: 'Resume' },
        { id: 'projects', label: 'Projects' },
        { id: 'contact',  label: 'Contact' },
    ];
    const active = useActiveSection(links.map(l => l.id));
    const [scrolled, setScrolled] = React.useState(false);

    React.useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
            <a href="#home" className="nav-brand">Oreo<span>♡</span></a>
            <div className="nav-links">
                {links.map(l => (
                    <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'active' : ''}>{l.label}</a>
                ))}
            </div>
        </nav>
    );
}
