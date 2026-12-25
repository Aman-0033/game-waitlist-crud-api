import { useMemo } from 'react';
import { formatDate } from '../utils/format.js';
import { ClockIcon, GamepadIcon, LayersIcon, UsersIcon } from './Icons.jsx';

const PLATFORM_SEGMENTS = [1, 2, 3, 4, 5];

export function StatsBar({ entries, isLoading }) {
  const stats = useMemo(() => {
    const total = entries.length;
    const platformCounts = new Map();
    let latestDate = null;

    for (const entry of entries) {
      if (entry.platform) {
        platformCounts.set(entry.platform, (platformCounts.get(entry.platform) ?? 0) + 1);
      }
      const parsed = Date.parse(entry.createdAt);
      if (!Number.isNaN(parsed) && (latestDate === null || parsed > latestDate)) {
        latestDate = parsed;
      }
    }

    let topPlatformCount = 0;
    for (const count of platformCounts.values()) {
      if (count > topPlatformCount) {
        topPlatformCount = count;
      }
    }

    const leaders = [];
    if (topPlatformCount > 0) {
      for (const [platform, count] of platformCounts.entries()) {
        if (count === topPlatformCount) {
          leaders.push(platform);
        }
      }
    }

    let topPlatform = 'None yet';
    let topPlatformMeta = 'No platform specified';
    if (leaders.length === 1) {
      topPlatform = leaders[0];
      topPlatformMeta = `${topPlatformCount} ${topPlatformCount === 1 ? 'player' : 'players'}`;
    } else if (leaders.length > 1) {
      topPlatform = `Tie · ${topPlatformCount} each`;
      topPlatformMeta = `${leaders.length} platforms tied`;
    }

    return {
      total,
      activePlatforms: platformCounts.size,
      topPlatform,
      topPlatformMeta,
      latestSignup: latestDate ? formatDate(new Date(latestDate).toISOString()) : '—',
    };
  }, [entries]);

  return (
    <section className="stats-grid" aria-label="Waitlist statistics">
      <article className="stat-card">
        <div className="stat-card__head">
          <span className="stat-card__label">Total Registrations</span>
          <span className="stat-card__icon" aria-hidden="true">
            <UsersIcon />
          </span>
        </div>
        <span className="stat-card__value">{isLoading ? '—' : stats.total}</span>
        <span className="stat-card__meta">Active waitlist queue</span>
      </article>

      <article className="stat-card">
        <div className="stat-card__head">
          <span className="stat-card__label">Top Platform</span>
          <span className="stat-card__icon" aria-hidden="true">
            <GamepadIcon />
          </span>
        </div>
        <span className="stat-card__value stat-card__value--compact">
          {isLoading ? '—' : stats.topPlatform}
        </span>
        <span className="stat-card__meta">{isLoading ? 'Loading…' : stats.topPlatformMeta}</span>
      </article>

      <article className="stat-card">
        <div className="stat-card__head">
          <span className="stat-card__label">Platforms Represented</span>
          <span className="stat-card__icon" aria-hidden="true">
            <LayersIcon />
          </span>
        </div>
        <span className="stat-card__value">
          {isLoading ? '—' : stats.activePlatforms}
          {!isLoading && <span className="stat-card__unit"> / 5</span>}
        </span>
        <div className="stat-segments" aria-hidden="true">
          {PLATFORM_SEGMENTS.map((segment) => (
            <span
              key={segment}
              className={`stat-segments__bar${
                !isLoading && segment <= stats.activePlatforms ? ' stat-segments__bar--active' : ''
              }`}
            />
          ))}
        </div>
      </article>

      <article className="stat-card">
        <div className="stat-card__head">
          <span className="stat-card__label">Latest Registration</span>
          <span className="stat-card__icon" aria-hidden="true">
            <ClockIcon />
          </span>
        </div>
        <span className="stat-card__value stat-card__value--compact">
          {isLoading ? '—' : stats.latestSignup}
        </span>
        <span className="stat-card__meta">Most recent sign-up</span>
      </article>
    </section>
  );
}
