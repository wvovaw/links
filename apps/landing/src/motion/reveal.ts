export function observeOnce(
  targets: Iterable<Element>,
  onEnter: (target: Element) => void,
  rootMargin = "0px 0px -10% 0px",
): () => void {
  const pending = new Set(targets);
  if (pending.size === 0) return () => {};

  let frame = 0;

  const stop = () => {
    observer.disconnect();
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    if (frame) cancelAnimationFrame(frame);
  };

  const finish = (target: Element) => {
    if (!pending.delete(target)) return;
    observer.unobserve(target);
    onEnter(target);
    if (pending.size === 0) stop();
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) finish(entry.target);
      }
    },
    { rootMargin },
  );

  const checkPassed = () => {
    frame = 0;
    for (const target of pending) {
      if (target.getBoundingClientRect().top < 0) finish(target);
    }
  };

  const schedule = () => {
    if (frame) return;
    frame = requestAnimationFrame(checkPassed);
  };

  for (const target of pending) observer.observe(target);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  checkPassed();

  return () => {
    pending.clear();
    stop();
  };
}
