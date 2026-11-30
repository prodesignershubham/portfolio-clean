const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

document.querySelectorAll("video").forEach((video) => {
    video.muted = true;

    if (!("IntersectionObserver" in window)) return;

    let firstVisit = true;
    let resume = false;
    let visible = false;

    const observer = new IntersectionObserver(
        ([entry]) => {
            const nextVisible = entry.isIntersecting && entry.intersectionRatio >= 0.55;

            if (visible === nextVisible) return;

            visible = nextVisible;

            if (visible) {
                if (!motion.matches && (firstVisit || resume)) {
                    video.play().catch(() => {});
                }

                firstVisit = false;
            } else {
                resume = !video.paused;

                if (resume) video.pause();
            }
        },
        { threshold: [0, 0.55] },
    );

    motion.addEventListener("change", () => {
        if (motion.matches) {
            video.pause();
            resume = false;
        }
    });

    observer.observe(video);
});
