import type { MotionMode } from "./mode";

const REVEAL_SELECTOR = ".hero-copy, .hero-stage, .section-head, .step, .feature, .cta";

export function initReveal(mode: Exclude<MotionMode, "off">): () => void {
  const targets = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
  if (targets.length === 0) return () => {};

  for (const target of targets) target.setAttribute("data-reveal", "");
  if (mode !== "js") return () => {};

  if (typeof IntersectionObserver === "undefined") {
    for (const target of targets) target.classList.add("is-revealed");
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );
  for (const target of targets) observer.observe(target);

  return () => observer.disconnect();
}
