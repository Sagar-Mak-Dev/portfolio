(() => {
  // Scroll progress line
  const bar = document.querySelector(".progress");
  const progress = () => bar.style.transform = `scaleX(${scrollY / Math.max(1, document.body.scrollHeight - innerHeight)})`;
  addEventListener("scroll", progress, { passive: true });
  progress();

  if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Soft ring that follows the mouse
  const cur = document.body.appendChild(document.createElement("div"));
  cur.className = "cur";
  let x = 0, y = 0, cx = 0, cy = 0;
  addEventListener("pointermove", e => {
    x = e.clientX; y = e.clientY;
    cur.style.opacity = 1;
    cur.classList.toggle("big", !!e.target.closest("a,button"));
  });
  document.documentElement.addEventListener("pointerleave", () => cur.style.opacity = 0);
  (function follow() {
    cx += (x - cx) * .18; cy += (y - cy) * .18;
    cur.style.transform = `translate(${cx}px,${cy}px)`;
    requestAnimationFrame(follow);
  })();
})();
