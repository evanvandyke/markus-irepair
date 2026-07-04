/**
 * TechBackground
 *
 * A subtle, high-tech animated backdrop:
 *  - Two soft blue gradient "blobs" that slowly drift (transform/opacity only).
 *  - A faint circuit-board grid overlay with a gentle shimmer sweep.
 *
 * Everything is very low contrast so text stays perfectly readable.
 * It is decorative only: aria-hidden + pointer-events-none, and it sits
 * behind content via z-index. Motion is disabled under
 * prefers-reduced-motion (handled in globals.css).
 */
export default function TechBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Faint circuit-board grid with a slow shimmer sweep */}
      <div className="tech-grid absolute inset-0" />

      {/* Slow-drifting soft blue blobs */}
      <div className="tech-blob tech-blob--one absolute rounded-full" />
      <div className="tech-blob tech-blob--two absolute rounded-full" />
    </div>
  );
}
