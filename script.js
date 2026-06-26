document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll(".slide");
    const prevBtn = document.querySelector(".nav-btn.prev");
    const nextBtn = document.querySelector(".nav-btn.next");
    const dotsContainer = document.querySelector(".dots");

    if (!slides.length || !dotsContainer) return;

    const lockOverlay = document.getElementById('lockOverlay');
    const usernameInput = document.getElementById('usernameInput');
    const passwordInput = document.getElementById('passwordInput');
    const unlockBtn = document.getElementById('unlockBtn');
    const lockError = document.getElementById('lockError');

    slides.forEach(slide => {
        const secretCover = document.createElement('div');
        secretCover.className = 'secret-cover';
        // allow per-slide custom cover text via data-cover attribute
        const coverText = slide.dataset.cover || 'Click to reveal';
        secretCover.textContent = coverText;

        const curtainOverlay = document.createElement('div');
        curtainOverlay.className = 'curtain-overlay';

        const leftCurtain = document.createElement('div');
        leftCurtain.className = 'curtain-panel curtain-left';
        const rightCurtain = document.createElement('div');
        rightCurtain.className = 'curtain-panel curtain-right';

        curtainOverlay.append(leftCurtain, rightCurtain);
        slide.append(curtainOverlay, secretCover);

        const revealSlide = () => {
            if (slide.classList.contains('revealed')) {
                return;
            }

            slide.classList.add('revealed');

            if (slide.classList.contains('cake-slide')) {
                const candle = slide.querySelector('.candle');
                const candleTwo = slide.querySelector('.candle-two');
                const candleThree = slide.querySelector('.candle-three');
                const panel = slide.querySelector('.interest-panel');
                const subSlides = slide.querySelectorAll('.subslide');
                const prevButton = slide.querySelector('.sub-nav.prev');
                const nextButton = slide.querySelector('.sub-nav.next');
                const counter = slide.querySelector('.subslide-counter');

                let subIndex = 0;

                const updateSubSlides = () => {
                    subSlides.forEach((subSlide, index) => {
                        subSlide.classList.toggle('active', index === subIndex);
                    });
                    if (counter) {
                        counter.textContent = `${subIndex + 1} / ${subSlides.length}`;
                    }
                };

                setTimeout(() => {
                    candle?.classList.add('blown');
                    candleTwo?.classList.add('blown');
                    candleThree?.classList.add('blown');
                    panel?.classList.add('ready');
                    updateSubSlides();
                }, 1100);

                prevButton?.addEventListener('click', () => {
                    subIndex = (subIndex - 1 + subSlides.length) % subSlides.length;
                    updateSubSlides();
                });

                nextButton?.addEventListener('click', () => {
                    subIndex = (subIndex + 1) % subSlides.length;
                    updateSubSlides();
                });
            }
        };

        secretCover.addEventListener('click', event => {
            event.stopPropagation();
            revealSlide();
        });

        slide.addEventListener('click', () => {
            if (!slide.classList.contains('revealed')) {
                revealSlide();
            }
        });
    });

    const VALID_USERNAME = 'mayuri';
    const VALID_PASSWORD = '07072008';

    function showLockError(message) {
        lockError.textContent = message;
    }

    function showCelebration() {
        const overlay = document.getElementById('celebrationOverlay');
        if (!overlay) return;

        overlay.style.display = 'block';
        overlay.innerHTML = '';
        const width = window.innerWidth;

        for (let i = 0; i < 16; i++) {
            const stream = document.createElement('div');
            stream.className = 'light-stream';
            stream.style.left = `${Math.random() * width}px`;
            stream.style.animationDelay = `${Math.random() * 0.4}s`;
            stream.style.animationDuration = `${1.8 + Math.random() * 0.6}s`;
            overlay.appendChild(stream);
        }

        for (let i = 0; i < 8; i++) {
            const burst = document.createElement('div');
            burst.className = 'light-burst';
            burst.style.left = `${20 + Math.random() * (width - 40)}px`;
            burst.style.top = `${30 + Math.random() * 220}px`;
            burst.style.animationDelay = `${0.4 + Math.random() * 0.35}s`;
            overlay.appendChild(burst);
        }

        setTimeout(() => {
            overlay.style.display = 'none';
            overlay.innerHTML = '';
        }, 2500);
    }

    function showPaperFire(callback) {
        const overlay = document.getElementById('paperFireOverlay');
        if (!overlay) {
            callback?.();
            return;
        }

        overlay.style.display = 'block';
        overlay.innerHTML = '';
        const colors = ['#ff5f7a', '#ffd23f', '#6fd8a4', '#76a7ff', '#d17cff', '#ff9db7'];
        const count = 24;
        const curtainZone = document.querySelector('.slide.active .curtain-overlay');
        const leftEdge = curtainZone ? curtainZone.getBoundingClientRect().left : 0;
        const rightEdge = curtainZone ? curtainZone.getBoundingClientRect().right : window.innerWidth;
        const topStart = curtainZone ? curtainZone.getBoundingClientRect().top - 30 : 20;

        for (let i = 0; i < count; i++) {
            const piece = document.createElement('div');
            piece.className = 'paper-piece';
            const size = 10 + Math.random() * 10;
            piece.style.width = `${size}px`;
            piece.style.height = `${12 + Math.random() * 14}px`;
            const leftPct = 20 + Math.random() * 60;
            piece.style.left = `${leftPct}%`;
            piece.style.top = `${topStart}px`;
            piece.style.background = colors[i % colors.length];
            piece.style.setProperty('--drift-x', `${(Math.random() * 70 - 35)}px`);
            piece.style.setProperty('--rotate-start', `${Math.random() * 90 - 45}deg`);
            piece.style.animationDelay = `${Math.random() * 0.35}s`;
            piece.style.animationDuration = `${1.5 + Math.random() * 0.45}s`;
            overlay.appendChild(piece);
        }

        setTimeout(() => {
            overlay.style.display = 'none';
            overlay.innerHTML = '';
            callback?.();
        }, 1900);
    }

    function unlockPage() {
        lockOverlay.style.display = 'none';
        showPaperFire(() => {
            showSlide(0);
            showCelebration();
        });
    }

    unlockBtn?.addEventListener('click', () => {
        const username = usernameInput?.value.trim().toLowerCase();
        const password = passwordInput?.value.trim();

        if (!username || !password) {
            showLockError('Please enter both username and password.');
            return;
        }

        if (username === VALID_USERNAME && password === VALID_PASSWORD) {
            unlockPage();
        } else {
            showLockError('Wrong username or password. Please try again.');
        }
    });

    if (lockOverlay) {
        slides.forEach(slide => slide.classList.remove('active'));
        lockOverlay.style.display = 'flex';
    }

    let current = 0;
    let isTransitioning = false;

    function updateDots() {
        const dots = dotsContainer.querySelectorAll(".dot");
        dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === current);
        });
    }

    function showSlide(index) {
        slides.forEach(slide => {
            slide.classList.remove("active");
            slide.classList.remove("revealed");
            slide.classList.remove("closing");
        });
        current = (index + slides.length) % slides.length;
        slides[current].classList.add("active");
        updateDots();
    }

    function transitionSlide(index) {
        if (isTransitioning) return;
        const targetIndex = (index + slides.length) % slides.length;
        if (targetIndex === current) return;

        const activeSlide = slides[current];
        if (activeSlide.classList.contains('revealed')) {
            isTransitioning = true;
            activeSlide.classList.add('closing');

            setTimeout(() => {
                activeSlide.classList.remove('closing', 'revealed');
                showSlide(targetIndex);
                isTransitioning = false;
            }, 1200);
            return;
        }

        showSlide(targetIndex);
    }

    slides.forEach((slide, index) => {
        const dot = document.createElement("button");
        dot.className = "dot";
        dot.type = "button";
        dot.addEventListener("click", () => showSlide(index));
        dotsContainer.appendChild(dot);
    });

    prevBtn?.addEventListener("click", () => {
        transitionSlide(current - 1);
    });

    nextBtn?.addEventListener("click", () => {
        transitionSlide(current + 1);
    });

    showSlide(0);

    // Audio playback controls
    const audio = document.getElementById('bgAudio');
    const audioToggle = document.getElementById('audioToggle');

    if (audio && audioToggle) {
        audio.preload = 'auto';
        audio.volume = 0.9;

        const setPlayingState = (playing) => {
            audioToggle.textContent = playing ? '⏸' : '▶';
            audioToggle.setAttribute('aria-pressed', playing ? 'true' : 'false');
        };

        audio.addEventListener('play', () => setPlayingState(true));
        audio.addEventListener('pause', () => setPlayingState(false));

        audioToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            if (audio.paused) {
                const p = audio.play();
                if (p && p.catch) {
                    p.catch(err => {
                        console.warn('Audio play prevented:', err);
                        setPlayingState(false);
                    });
                }
            } else {
                audio.pause();
            }
        });

        // Try to auto-play; if blocked, the button will allow playing on click
        const tryAutoPlay = () => {
            const p = audio.play();
            if (p && p.catch) {
                p.catch(() => {
                    // Autoplay failed (expected in many browsers) — ensure button shows play
                    setPlayingState(false);
                });
            }
        };

        // Delay attempt slightly to let page settle
        setTimeout(tryAutoPlay, 300);
    }
});