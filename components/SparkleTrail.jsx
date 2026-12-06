// Leaves a trail of tiny sparkles / hearts behind the cursor (fine pointers only).
function SparkleTrail() {
    React.useEffect(() => {
        const fine = window.matchMedia('(pointer: fine)').matches;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!fine || reduce) return;

        const glyphs = ['✦', '♡', '✧', '✿'];
        let last = 0;
        const onMove = e => {
            const now = performance.now();
            if (now - last < 55) return;
            last = now;
            const s = document.createElement('span');
            s.className = 'sparkle';
            s.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
            s.style.left = e.clientX + (Math.random() * 14 - 7) + 'px';
            s.style.top = e.clientY + (Math.random() * 14 - 7) + 'px';
            s.style.fontSize = 9 + Math.random() * 10 + 'px';
            document.body.appendChild(s);
            setTimeout(() => s.remove(), 900);
        };
        window.addEventListener('mousemove', onMove);
        return () => window.removeEventListener('mousemove', onMove);
    }, []);
    return null;
}
