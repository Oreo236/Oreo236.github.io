// The hero: your painted Chibi Ore with life added on top.
//  - the whole pose floats gently (idle)
//  - eyelids blink on a timer (an SVG overlay drawn over the eyes)
//  - a pearl barrette is drawn onto her hair
//  - the bunny is clipped out of the same image so it can hop on its own
//  - clicking the bunny makes it hop and floats hearts up

function ChibiOre() {
    const [paused, setPaused] = React.useState(false);
    const [hearts, setHearts] = React.useState([]);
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
            <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
                <defs>
                    <clipPath id="ore-only" clipPathUnits="objectBoundingBox">
                        <path transform="scale(.0009765625 .0006510416667)" d="M 0 0 H 1024 V 1120 H 639 L 629 1241 L 612 1285 L 615 1352 L 637 1391 L 643 1464 V 1536 H 0 Z" />
                    </clipPath>
                    <clipPath id="bunny-only" clipPathUnits="objectBoundingBox">
                        <path transform="scale(.0009765625 .0006510416667)" clipRule="evenodd" d="M 0 0 H 1024 V 1536 H 0 Z M 0 0 H 1024 V 1120 H 639 L 629 1241 L 612 1285 L 615 1352 L 637 1391 L 643 1464 V 1536 H 0 Z" />
                    </clipPath>
                </defs>
            </svg>

            <div className="ore-pose">
                <img className="ore-base" src="assets/ore-hero.png" width="1024" height="1536"
                     alt="Chibi Ore in a cream ruffled blouse and mocha trousers, holding a mystery novel and a laptop beside her bunny" />
                <div className="ore-bunny" ref={bunnyRef} aria-hidden="true">
                    <img src="assets/ore-hero.png" alt="" />
                </div>

                {/* pearl barrette */}
                <svg viewBox="0 0 1024 1536" aria-hidden="true" className="ore-overlay">
                    <g transform="translate(683 225) rotate(-36)">
                        <rect x="-5" y="-7" width="63" height="14" rx="7" fill="#ae7637" stroke="#653c21" strokeWidth="2" />
                        <g fill="#fff2da" stroke="#c7a175" strokeWidth="1.2">
                            {[0, 12, 24, 36, 48].map(cx => <circle key={cx} cx={cx} r="6" />)}
                        </g>
                        <path d="M-2-2h2m10 0h2m10 0h2m10 0h2m10 0h2" stroke="#fffdf6" strokeWidth="1.4" strokeLinecap="round" />
                    </g>
                </svg>

                {/* blink */}
                <svg className="ore-blink" viewBox="0 0 1024 1536" aria-hidden="true">
                    <defs>
                        <linearGradient id="lid" x2="0" y2="1">
                            <stop stopColor="#955334" /><stop offset=".58" stopColor="#b46d48" /><stop offset="1" stopColor="#ad633f" />
                        </linearGradient>
                    </defs>
                    <g transform="translate(-10 -102)">
                        <path fill="url(#lid)" d="M353 469 Q361 445 382 433 Q421 424 458 447 Q483 465 490 513 Q454 526 408 528 Q375 518 353 469Z M562 510 Q562 469 588 443 Q627 419 667 428 Q692 432 699 446 Q683 498 655 515 Q612 524 562 510Z" />
                        <g fill="none" stroke="#43251e" strokeWidth="6" strokeLinecap="round">
                            <path d="M377 486 Q420 520 477 495 M570 491 Q625 514 675 470" />
                            <path strokeWidth="4" d="m384 491-12 4m22 3-9 8m281-28 12 1m-25 8 12 5" />
                        </g>
                    </g>
                </svg>

                <button className="ore-pet" type="button" aria-label="Pet the bunny" onClick={pet} />
                {hearts.map(h => <span key={h.id} className="ore-heart" style={{ '--drift': `${h.drift}px` }} aria-hidden="true">♥</span>)}
            </div>

            <button className="ore-pause" type="button" onClick={() => setPaused(p => !p)}>
                {paused ? 'Resume motion' : 'Pause motion'}
            </button>
        </div>
    );
}
