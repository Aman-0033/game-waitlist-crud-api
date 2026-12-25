import { formatDate, getInitials } from '../utils/format.js';
import { EyeIcon, PencilIcon, TrashIcon } from './Icons.jsx';

export function WaitlistTable({ entries, onView, onEdit, onDelete }) {
  return (
    <div className="table-wrap">
      <table className="waitlist-table">
        <caption className="sr-only">Game waitlist registrations</caption>
        <thead>
          <tr>
            <th scope="col">Player</th>
            <th scope="col">Email</th>
            <th scope="col">Platform</th>
            <th scope="col">Joined</th>
            <th scope="col" className="waitlist-table__actions-col">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr key={entry.id}>
              <td>
                <div className="entry-identity">
                  <span className="avatar" aria-hidden="true">
                    {getInitials(entry.name)}
                  </span>
                  <span className="entry-identity__name">{entry.name}</span>
                </div>
              </td>
              <td className="entry-email">{entry.email}</td>
              <td>
                {entry.platform ? (
                  <span className="badge">{entry.platform}</span>
                ) : (
                  <span className="badge badge--muted">Unspecified</span>
                )}
              </td>
              <td className="entry-date">{formatDate(entry.createdAt)}</td>
              <td className="waitlist-table__actions-col">
                <div className="row-actions">
                  <button
                    type="button"
                    className="row-action-btn"
                    aria-label={`View ${entry.name}`}
                    title={`View ${entry.name}`}
                    onClick={() => onView(entry)}
                  >
                    <EyeIcon />
                  </button>
                  <button
                    type="button"
                    className="row-action-btn"
                    aria-label={`Edit ${entry.name}`}
                    title={`Edit ${entry.name}`}
                    onClick={() => onEdit(entry)}
                  >
                    <PencilIcon />
                  </button>
                  <button
                    type="button"
                    className="row-action-btn row-action-btn--danger"
                    aria-label={`Delete ${entry.name}`}
                    title={`Delete ${entry.name}`}
                    onClick={() => onDelete(entry)}
                  >
                    <TrashIcon />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
