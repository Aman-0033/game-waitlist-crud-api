import { ALLOWED_PLATFORMS } from '../constants/waitlist.js';
import { CloseIcon, SearchIcon } from './Icons.jsx';

export function Toolbar({
  searchQuery,
  platformFilter,
  visibleCount,
  totalCount,
  onSearchChange,
  onPlatformChange,
  onClearFilters,
}) {
  const hasFilters = Boolean(searchQuery.trim() || platformFilter !== 'ALL');

  return (
    <div className="toolbar">
      <div className="toolbar__heading">
        <h2 className="toolbar__title">Waitlist Directory</h2>
        <span className="toolbar__count" aria-live="polite">
          Showing {visibleCount} of {totalCount}
        </span>
      </div>

      <div className="toolbar__controls">
        <div className="field-group field-group--search">
          <label htmlFor="waitlist-search" className="field-label">
            Search entries
          </label>
          <div className="input-wrap">
            <span className="input-wrap__icon">
              <SearchIcon />
            </span>
            <input
              id="waitlist-search"
              type="search"
              className="control control--search control--with-icon"
              placeholder="Search by name, email, or platform"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="input-wrap__clear"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
              >
                <CloseIcon />
              </button>
            )}
          </div>
        </div>

        <div className="field-group field-group--filter">
          <label htmlFor="platform-filter" className="field-label">
            Platform
          </label>
          <select
            id="platform-filter"
            className="control control--select"
            value={platformFilter}
            onChange={(event) => onPlatformChange(event.target.value)}
          >
            <option value="ALL">All platforms</option>
            {ALLOWED_PLATFORMS.map((platform) => (
              <option key={platform} value={platform}>
                {platform}
              </option>
            ))}
            <option value="UNSPECIFIED">Unspecified</option>
          </select>
        </div>

        {hasFilters && (
          <button
            type="button"
            className="btn btn--ghost btn--sm toolbar__reset"
            onClick={onClearFilters}
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
