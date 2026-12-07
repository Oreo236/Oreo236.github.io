// The hero: your painted Chibi Ore with life added on top.
//  - the whole pose floats gently (idle)
//  - eyelids blink on a timer (an SVG overlay drawn over the eyes)
//  - the bunny is its own image layer so it can hop by itself
//  - clicking the bunny makes it hop and floats hearts up
//  - clicking Ore's face changes what the speech bubble says

const ORE_LINES = ['psst… go on, pet the bunny ♡', 'Hi, I’m Ore!', 'Current side quest: one more chapter.', 'Plot twist: the bunny is my debugger.'];

function ChibiOre() {
    const [paused, setPaused] = React.useState(false);
    const [hearts, setHearts] = React.useState([]);
    const [line, setLine] = React.useState(0);
    const bunnyRef = React.useRef(null);
    const hopRef = React.useRef(null);
    const timer = React.useRef(null);

    const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const pet = e => {
        e.stopPropagation();
        if (hopRef.current) hopRef.current.cancel();
        if (bunnyRef.current && !reduced() && !paused) {
            hopRef.current = bunnyRef.current.animate(
                [{ transform: 'translateY(0)' }, { transform: 'translateY(-11%)', offset: .43 }, { transform: 'translateY(0)' }],
                { duration: 520, easing: 'ease-in-out' }
            );
        }
        clearTimeout(timer.current);
        const id = Date.now();
        setHearts([-24, 0, 24].map((drift, i) => ({ id: id + i, drift })));
        timer.current = setTimeout(() => setHearts([]), 900);
    };

    return (
        <div className={`ore-stage ${paused ? 'paused' : ''}`}>
            <div className="ore-pose">
                <img className="ore-base" src="assets/ore-hero.png?v=2" width="1024" height="1536"
                     alt="Chibi Ore with 4C coils and a pearl barrette, in a cream ruffled blouse and mocha trousers, holding a mystery novel and a laptop beside her bunny" />
                <div className="ore-bunny" ref={bunnyRef} aria-hidden="true">
                    <img src="assets/ore-hero-bunny.png?v=2" alt="" />
                </div>

                {/* blink */}
                <svg className="ore-blink" viewBox="0 0 1024 1536" aria-hidden="true">
                    <defs>
                        <linearGradient id="lid" x2="0" y2="1">
                            <stop stopColor="#a96546" /><stop offset=".55" stopColor="#b87851" /><stop offset="1" stopColor="#b56c49" />
                        </linearGradient>
                    </defs>
                    <path fill="url(#lid)" d="M329 359Q343 369 346 351L375 321Q426 324 458 350Q476 370 478 411Q444 425 402 424Q364 415 348 379Z M555 411Q551 376 581 347Q624 316 657 329L690 345Q677 377 650 406Q605 421 555 411Z"/>
                    <path fill="none" stroke="#39221d" strokeWidth="5.5" strokeLinecap="round" d="M366 378Q410 415 466 393M563 390Q614 409 671 366M376 385l-11 4m24 4-9 7m279-25 10 4m-22 3 9 7"/>
                </svg>

                <button className="ore-talk" type="button" aria-label="Talk to Chibi Ore" onClick={() => setLine(n => (n + 1) % ORE_LINES.length)} />
                <button className="ore-pet" type="button" aria-label="Pet the bunny" onClick={pet} />
                {hearts.map(h => <span key={h.id} className="ore-heart" style={{ '--drift': `${h.drift}px` }} aria-hidden="true">♥</span>)}
            </div>

            <button className="ore-pause" type="button" onClick={() => setPaused(p => !p)}>
                {paused ? 'Resume motion' : 'Pause motion'}
            </button>
            <div className="bubble" aria-live="polite">{ORE_LINES[line]}</div>
        </div>
    );
}
