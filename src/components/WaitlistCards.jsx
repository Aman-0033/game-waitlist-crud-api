import { formatDate, getInitials } from '../utils/format.js';
import { EyeIcon, PencilIcon, TrashIcon } from './Icons.jsx';

export function WaitlistCards({ entries, onView, onEdit, onDelete }) {
  return (
    <ul className="cards-list" aria-label="Game waitlist registrations">
      {entries.map((entry) => (
        <li key={entry.id} className="entry-card">
          <div className="entry-card__top">
            <div className="entry-identity">
              <span className="avatar" aria-hidden="true">
                {getInitials(entry.name)}
              </span>
              <span className="entry-identity__name">{entry.name}</span>
            </div>
            {entry.platform ? (
              <span className="badge">{entry.platform}</span>
            ) : (
              <span className="badge badge--muted">Unspecified</span>
            )}
          </div>

          <div className="entry-card__details">
            <span className="entry-card__email">{entry.email}</span>
            <span className="entry-date">Joined {formatDate(entry.createdAt)}</span>
          </div>

          <div className="entry-card__actions">
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              aria-label={`View ${entry.name}`}
              onClick={() => onView(entry)}
            >
              <EyeIcon />
              <span>View</span>
            </button>
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              aria-label={`Edit ${entry.name}`}
              onClick={() => onEdit(entry)}
            >
              <PencilIcon />
              <span>Edit</span>
            </button>
            <button
              type="button"
              className="btn btn--danger-ghost btn--sm"
              aria-label={`Delete ${entry.name}`}
              onClick={() => onDelete(entry)}
            >
              <TrashIcon />
              <span>Delete</span>
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
