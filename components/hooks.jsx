// Shared helpers: scroll reveal, typing effect, active-section tracking.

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

function useTyping(phrases, { type = 70, erase = 35, hold = 1600 } = {}) {
    const [text, setText] = React.useState('');
    React.useEffect(() => {
        let i = 0, j = 0, erasing = false, t;
        const tick = () => {
            const word = phrases[i];
            if (!erasing) {
                j++;
                setText(word.slice(0, j));
                if (j === word.length) { erasing = true; t = setTimeout(tick, hold); return; }
                t = setTimeout(tick, type);
            } else {
                j--;
                setText(word.slice(0, j));
                if (j === 0) { erasing = false; i = (i + 1) % phrases.length; t = setTimeout(tick, 400); return; }
                t = setTimeout(tick, erase);
            }
        };
        t = setTimeout(tick, 600);
        return () => clearTimeout(t);
    }, []);
    return text;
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
