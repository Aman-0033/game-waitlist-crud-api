const SKELETON_ROWS = [1, 2, 3, 4, 5];

export function WaitlistSkeleton() {
  return (
    <div className="skeleton-wrap" role="status" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading waitlist entries…</span>
      {SKELETON_ROWS.map((row) => (
        <div key={row} className="skeleton-row" aria-hidden="true">
          <div className="skeleton-bar" />
          <div className="skeleton-bar skeleton-bar--short" />
          <div className="skeleton-bar skeleton-bar--pill" />
          <div className="skeleton-bar skeleton-bar--short" />
          <div className="skeleton-bar" />
        </div>
      ))}
    </div>
  );
}
