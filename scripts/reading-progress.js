const progressBar = document.querySelector('[role="progressbar"]');

if (progressBar) {
    const segments = progressBar.querySelectorAll(":scope > span > span");
    let frame = 0;

    function updateProgress() {
        cancelAnimationFrame(frame);

        frame = requestAnimationFrame(() => {
            const root = document.scrollingElement;
            const max = root.scrollHeight - root.clientHeight;

            const progress =
                max > 0 ? Math.min(100, Math.max(0, (root.scrollTop / max) * 100)) : 100;

            progressBar.setAttribute("aria-valuenow", Math.round(progress));

            segments.forEach((segment, index) => {
                const width = Math.max(0, Math.min(100, progress * 3 - index * 100));

                segment.style.width = `${width}%`;
            });
        });
    }

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    if ("ResizeObserver" in window) {
        new ResizeObserver(updateProgress).observe(document.body);
    }

    updateProgress();
}
