// Replaces the mouse cursor with your animated pets:
//   - your bunny by default, Joa the tabby when hovering anything clickable
//   - after 5s of no movement they fall asleep (sleeping art + zZ); moving wakes them
//   - clicking makes the bunny hop / Joa wiggle
// Only runs for real mice (fine pointer). Touch devices keep their normal behaviour.

function PetCursor() {
    const el = React.useRef(null);
    const [pet, setPet] = React.useState('bunny');      // bunny | joa
    const [asleep, setAsleep] = React.useState(false);
    const [playing, setPlaying] = React.useState(0);    // bump to restart the click animation
    const sleepTimer = React.useRef(null);
    const petRef = React.useRef('bunny');

    React.useEffect(() => {
        if (!window.matchMedia('(pointer: fine)').matches) return;
        const root = document.documentElement;
        const SIZE = 52;               // display height in px; bump this to make the cursor bigger
        const isClickable = t => !!(t && t.closest && t.closest('a, button, [role="button"], label, select, .project-cover, .filter-tag, .tab'));
        const isTextField = t => !!(t && t.closest && t.closest('input, textarea'));

        el.current.style.setProperty('--pet-size', SIZE + 'px');

        const fallAsleep = () => setAsleep(true);

        const onMove = e => {
            if (!el.current) return;
            root.classList.add('pet-cursor');
            const text = isTextField(e.target);
            el.current.style.opacity = text ? 0 : 1;
            root.classList.toggle('pet-cursor-text', text);

            const next = isClickable(e.target) ? 'joa' : 'bunny';
            if (next !== petRef.current) { petRef.current = next; setPet(next); }

            el.current.style.transform = `translate3d(${e.clientX - SIZE * 0.3}px, ${e.clientY - 4}px, 0)`;
            setAsleep(false);
            clearTimeout(sleepTimer.current);
            sleepTimer.current = setTimeout(fallAsleep, 5000);
        };
        const onClick = () => { setAsleep(false); setPlaying(n => n + 1); clearTimeout(sleepTimer.current); sleepTimer.current = setTimeout(fallAsleep, 5000); };
        const onLeave = () => { if (el.current) el.current.style.opacity = 0; root.classList.remove('pet-cursor'); clearTimeout(sleepTimer.current); };
        const onEnter = () => { if (el.current) el.current.style.opacity = 1; };

        window.addEventListener('mousemove', onMove);
        window.addEventListener('click', onClick);
        document.addEventListener('mouseleave', onLeave);
        document.addEventListener('mouseenter', onEnter);
        return () => {
            window.removeEventListener('mousemove', onMove);
            window.removeEventListener('click', onClick);
            document.removeEventListener('mouseleave', onLeave);
            document.removeEventListener('mouseenter', onEnter);
            root.classList.remove('pet-cursor', 'pet-cursor-text');
            clearTimeout(sleepTimer.current);
        };
    }, []);

    return (
        <div ref={el} className={`pet-cursor-el ${pet} ${asleep ? 'asleep' : ''}`} aria-hidden="true">
            <img key={playing} className={`pc-img ${playing ? 'played' : ''}`}
                 src={`assets/cursors/${pet}-${asleep ? 'sleep' : 'awake'}.png`} alt="" draggable="false" />
            {asleep && <span className="pc-zzz">zZ</span>}
        </div>
    );
}
