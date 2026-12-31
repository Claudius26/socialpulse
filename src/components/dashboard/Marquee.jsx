/** A row that drifts slowly left → right and loops. Children are rendered
 *  twice (the copy is hidden from screen readers) so the loop has no gap. */
export default function Marquee({ children, seconds = 40, label }) {
  return (
    <div className="sp-marquee" role="region" aria-label={label}>
      <div className="sp-marquee-track" style={{ "--sp-marquee-duration": `${seconds}s` }}>
        <div className="flex shrink-0 gap-2 pr-2">{children}</div>
        <div className="flex shrink-0 gap-2 pr-2" aria-hidden="true" inert>
          {children}
        </div>
      </div>
    </div>
  );
}
