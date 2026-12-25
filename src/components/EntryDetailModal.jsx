import { useRef, useState } from 'react';
import { useDialogFocus } from '../hooks/useDialogFocus.js';
import { formatDateTime } from '../utils/format.js';
import { AlertIcon, CloseIcon, CopyIcon, PencilIcon } from './Icons.jsx';

export function EntryDetailModal({
  isOpen,
  entry,
  isLoading,
  error,
  onClose,
  onEdit,
}) {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useDialogFocus({
    isOpen,
    containerRef: modalRef,
    initialFocusRef: closeButtonRef,
    onClose,
  });

  if (!isOpen) {
    return null;
  }

  async function handleCopyId() {
    if (!entry?.id || !navigator.clipboard?.writeText) {
      return;
    }
    try {
      await navigator.clipboard.writeText(entry.id);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      className="backdrop backdrop--center"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={modalRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="entry-detail-title"
      >
        <div className="dialog__header">
          <div>
            <h2 id="entry-detail-title" className="dialog__title">
              Registration details
            </h2>
            <p className="dialog__subtitle">Fetched directly via route parameter lookup.</p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="btn btn--icon-inverse"
            onClick={onClose}
            aria-label="Close details dialog"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="dialog__body">
          {isLoading ? (
            <div role="status" aria-busy="true">
              <p className="dialog__body-text">Loading registration details…</p>
            </div>
          ) : error ? (
            <div className="alert" role="alert">
              <div className="alert__content">
                <AlertIcon />
                <p className="alert__message">{error}</p>
              </div>
            </div>
          ) : entry ? (
            <dl className="detail-list">
              <div className="detail-item">
                <dt>Entry ID</dt>
                <dd>
                  <div className="entry-identity">
                    <span className="mono-id">{entry.id}</span>
                    <button
                      type="button"
                      className="btn btn--secondary btn--sm"
                      onClick={handleCopyId}
                      aria-label="Copy entry ID"
                    >
                      <CopyIcon />
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </dd>
              </div>

              <div className="detail-item">
                <dt>Full Name</dt>
                <dd>{entry.name}</dd>
              </div>

              <div className="detail-item">
                <dt>Email Address</dt>
                <dd>{entry.email}</dd>
              </div>

              <div className="detail-item">
                <dt>Preferred Platform</dt>
                <dd>
                  {entry.platform ? (
                    <span className="badge">{entry.platform}</span>
                  ) : (
                    <span className="badge badge--muted">Unspecified</span>
                  )}
                </dd>
              </div>

              <div className="detail-item">
                <dt>Registered At</dt>
                <dd className="entry-date">{formatDateTime(entry.createdAt)}</dd>
              </div>
            </dl>
          ) : null}
        </div>

        <div className="dialog__footer">
          <button type="button" className="btn btn--secondary" onClick={onClose}>
            Close
          </button>
          {entry && !isLoading && !error && (
            <button type="button" className="btn btn--primary" onClick={() => onEdit(entry)}>
              <PencilIcon />
              <span>Edit entry</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
