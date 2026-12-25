import { useRef, useState } from 'react';
import { useDialogFocus } from '../hooks/useDialogFocus.js';
import { AlertIcon, CloseIcon } from './Icons.jsx';

export function DeleteConfirmDialog({ isOpen, entry, onCancel, onConfirm }) {
  const dialogRef = useRef(null);
  const cancelButtonRef = useRef(null);
  const deletingRef = useRef(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState(null);

  useDialogFocus({
    isOpen,
    containerRef: dialogRef,
    initialFocusRef: cancelButtonRef,
    onClose: () => {
      if (!deletingRef.current) {
        onCancel();
      }
    },
  });

  if (!isOpen || !entry) {
    return null;
  }

  async function handleConfirm() {
    if (deletingRef.current) {
      return;
    }
    deletingRef.current = true;
    setIsDeleting(true);
    setError(null);
    try {
      await onConfirm(entry);
    } catch (err) {
      setError(err?.message || 'Unable to delete this entry. Please try again.');
    } finally {
      deletingRef.current = false;
      setIsDeleting(false);
    }
  }

  return (
    <div
      className="backdrop backdrop--center"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isDeleting) {
          onCancel();
        }
      }}
    >
      <div
        ref={dialogRef}
        className="modal"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
      >
        <div className="dialog__header dialog__header--danger">
          <div>
            <h2 id="delete-dialog-title" className="dialog__title">
              Remove waitlist entry
            </h2>
            <p id="delete-dialog-description" className="dialog__subtitle">
              Are you sure you want to remove <strong>{entry.name}</strong> from the waitlist?
              This action cannot be undone.
            </p>
          </div>
          <button
            type="button"
            className="btn btn--icon-inverse"
            onClick={onCancel}
            disabled={isDeleting}
            aria-label="Close confirmation dialog"
          >
            <CloseIcon />
          </button>
        </div>

        {error && (
          <div className="dialog__body">
            <div className="alert" role="alert">
              <div className="alert__content">
                <AlertIcon />
                <p className="alert__message">{error}</p>
              </div>
            </div>
          </div>
        )}

        <div className="dialog__footer">
          <button
            ref={cancelButtonRef}
            type="button"
            className="btn btn--secondary"
            onClick={onCancel}
            disabled={isDeleting}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn--danger"
            onClick={handleConfirm}
            disabled={isDeleting}
          >
            {isDeleting && <span className="spinner" aria-hidden="true" />}
            <span>{isDeleting ? 'Deleting…' : 'Delete entry'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
