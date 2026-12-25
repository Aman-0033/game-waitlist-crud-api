import { CloseIcon } from './Icons.jsx';

export function ToastBanner({ toast, onDismiss }) {
  if (!toast) {
    return null;
  }

  const isError = toast.type === 'error';

  return (
    <div
      className={`toast${isError ? ' toast--error' : ''}`}
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
    >
      <span>{toast.message}</span>
      <button
        type="button"
        className="toast__close"
        onClick={onDismiss}
        aria-label="Dismiss notification"
      >
        <CloseIcon />
      </button>
    </div>
  );
}
