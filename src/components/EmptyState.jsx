import { InboxIcon, PlusIcon, SearchIcon } from './Icons.jsx';

export function EmptyState({ isFiltered, onAddEntry, onClearFilters }) {
  return (
    <div className="empty-state">
      <div className="empty-state__icon">
        {isFiltered ? <SearchIcon /> : <InboxIcon />}
      </div>
      <h2 className="empty-state__title">
        {isFiltered ? 'No matching entries' : 'No waitlist entries yet'}
      </h2>
      <p className="empty-state__description">
        {isFiltered
          ? 'No registrations match your current search or platform filter. Try broadening your query or resetting filters.'
          : 'Start building your launch queue by adding the first player registration.'}
      </p>
      <div className="empty-state__actions">
        {isFiltered ? (
          <button type="button" className="btn btn--secondary" onClick={onClearFilters}>
            Clear filters
          </button>
        ) : (
          <button type="button" className="btn btn--primary" onClick={onAddEntry}>
            <PlusIcon />
            <span>Add first entry</span>
          </button>
        )}
      </div>
    </div>
  );
}
