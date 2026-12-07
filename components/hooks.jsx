// Shared helpers: scroll reveal, active-section tracking.

function Reveal({ children, delay = 0, as: Tag = 'div', className = '', ...rest }) {
    const ref = React.useRef(null);
    const [shown, setShown] = React.useState(false);

    React.useEffect(() => {
        const el = ref.current;
        if (!el || !('IntersectionObserver' in window)) { setShown(true); return; }
        const io = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) { setShown(true); io.disconnect(); }
        }, { threshold: 0.12 });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <Tag ref={ref} className={`reveal ${shown ? 'in' : ''} ${className}`}
             style={{ transitionDelay: `${delay}ms` }} {...rest}>
            {children}
        </Tag>
    );
}

function useActiveSection(ids) {
    const [active, setActive] = React.useState(ids[0]);
    React.useEffect(() => {
        const onScroll = () => {
            const y = window.scrollY + window.innerHeight * 0.35;
            let current = ids[0];
            ids.forEach(id => {
                const el = document.getElementById(id);
                if (el && el.offsetTop <= y) current = id;
            });
            setActive(current);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);
    return active;
}
