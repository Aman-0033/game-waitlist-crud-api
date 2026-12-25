import { useMemo } from 'react';
import { ALLOWED_PLATFORMS } from '../constants/waitlist.js';

export function PlatformDistribution({ entries }) {
  const breakdown = useMemo(() => {
    const counts = new Map();
    for (const platform of ALLOWED_PLATFORMS) {
      counts.set(platform, 0);
    }

    let unspecified = 0;
    for (const entry of entries) {
      if (entry.platform && counts.has(entry.platform)) {
        counts.set(entry.platform, counts.get(entry.platform) + 1);
      } else {
        unspecified += 1;
      }
    }

    const total = entries.length;
    const rows = ALLOWED_PLATFORMS.map((platform, index) => {
      const count = counts.get(platform);
      const pct = total > 0 ? Math.round((count / total) * 100) : 0;
      return { label: platform, count, pct, toneIndex: index + 1 };
    });

    if (unspecified > 0) {
      rows.push({
        label: 'Unspecified',
        count: unspecified,
        pct: total > 0 ? Math.round((unspecified / total) * 100) : 0,
        toneIndex: 5,
      });
    }

    return rows;
  }, [entries]);

  if (entries.length === 0) {
    return null;
  }

  return (
    <section className="distribution-card" aria-label="Platform distribution">
      <div className="distribution-card__header">
        <span className="distribution-card__title">Platform Allocation</span>
        <span className="distribution-card__meta">Live queue share</span>
      </div>
      <ul className="distribution-grid">
        {breakdown.map((item) => (
          <li key={item.label} className="distribution-item">
            <div className="distribution-item__top">
              <span className="distribution-item__label">{item.label}</span>
              <span className="distribution-item__value">
                {item.count} <span className="distribution-item__pct">({item.pct}%)</span>
              </span>
            </div>
            <div className="distribution-track" aria-hidden="true">
              <span
                className={`distribution-fill distribution-fill--${item.toneIndex}`}
                style={{ width: `${item.pct}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
