import { useRef, useState } from 'react';
import { ALLOWED_PLATFORMS } from '../constants/waitlist.js';
import { useDialogFocus } from '../hooks/useDialogFocus.js';
import { validateWaitlistForm } from '../utils/validation.js';
import { AlertIcon, CloseIcon } from './Icons.jsx';

function EntryDrawerPanel({ mode, entry, onClose, onSubmit }) {
  const isEditing = mode === 'edit' && Boolean(entry);
  const drawerRef = useRef(null);
  const nameInputRef = useRef(null);
  const submittingRef = useRef(false);

  const [values, setValues] = useState(() =>
    isEditing
      ? {
          name: entry.name ?? '',
          email: entry.email ?? '',
          platform: entry.platform ?? '',
        }
      : { name: '', email: '', platform: '' }
  );
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useDialogFocus({
    isOpen: true,
    containerRef: drawerRef,
    initialFocusRef: nameInputRef,
    onClose: () => {
      if (!submittingRef.current) {
        onClose();
      }
    },
  });

  function handleFieldChange(field, nextValue) {
    setValues((current) => ({ ...current, [field]: nextValue }));
    if (errors[field]) {
      setErrors((current) => {
        const updated = { ...current };
        delete updated[field];
        return updated;
      });
    }
    if (serverError) {
      setServerError(null);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submittingRef.current) {
      return;
    }

    const validation = validateWaitlistForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setServerError(null);

    try {
      await onSubmit(validation.sanitized);
    } catch (err) {
      const nextFieldErrors = {};
      if (Array.isArray(err?.details)) {
        for (const item of err.details) {
          if (item?.field && item?.message) {
            nextFieldErrors[item.field] = item.message;
          }
        }
      }
      if (Object.keys(nextFieldErrors).length > 0) {
        setErrors(nextFieldErrors);
      }
      setServerError(
        err?.message || 'Unable to save this waitlist entry. Please try again.'
      );
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <div
      className="backdrop backdrop--drawer"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSubmitting) {
          onClose();
        }
      }}
    >
      <div
        ref={drawerRef}
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="entry-drawer-title"
      >
        <div className="dialog__header">
          <div>
            <h2 id="entry-drawer-title" className="dialog__title">
              {isEditing ? 'Edit waitlist entry' : 'Add waitlist entry'}
            </h2>
            <p className="dialog__subtitle">
              {isEditing
                ? 'Update player registration details and preferred platform.'
                : 'Register a new player into the early-access waitlist queue.'}
            </p>
          </div>
          <button
            type="button"
            className="btn btn--icon-inverse"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close drawer"
          >
            <CloseIcon />
          </button>
        </div>

        <form className="dialog__body" onSubmit={handleSubmit} noValidate id="waitlist-entry-form">
          {serverError && (
            <div className="alert" role="alert">
              <div className="alert__content">
                <AlertIcon />
                <p className="alert__message">{serverError}</p>
              </div>
            </div>
          )}

          <div className="field-group">
            <label htmlFor="entry-name" className="field-label">
              Full Name <span aria-hidden="true">*</span>
            </label>
            <input
              ref={nameInputRef}
              id="entry-name"
              name="name"
              type="text"
              autoComplete="name"
              className={`control${errors.name ? ' control--invalid' : ''}`}
              placeholder="e.g. Elena Vance"
              value={values.name}
              onChange={(event) => handleFieldChange('name', event.target.value)}
              aria-invalid={errors.name ? 'true' : undefined}
              aria-describedby={errors.name ? 'entry-name-error' : undefined}
              required
              disabled={isSubmitting}
            />
            {errors.name && (
              <p id="entry-name-error" className="field-error" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div className="field-group">
            <label htmlFor="entry-email" className="field-label">
              Email Address <span aria-hidden="true">*</span>
            </label>
            <input
              id="entry-email"
              name="email"
              type="email"
              autoComplete="email"
              className={`control${errors.email ? ' control--invalid' : ''}`}
              placeholder="player@example.com"
              value={values.email}
              onChange={(event) => handleFieldChange('email', event.target.value)}
              aria-invalid={errors.email ? 'true' : undefined}
              aria-describedby={errors.email ? 'entry-email-error' : undefined}
              required
              disabled={isSubmitting}
            />
            {errors.email && (
              <p id="entry-email-error" className="field-error" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          <div className="field-group">
            <label htmlFor="entry-platform" className="field-label">
              Platform (optional)
            </label>
            <select
              id="entry-platform"
              name="platform"
              className={`control${errors.platform ? ' control--invalid' : ''}`}
              value={values.platform}
              onChange={(event) => handleFieldChange('platform', event.target.value)}
              aria-invalid={errors.platform ? 'true' : undefined}
              aria-describedby={errors.platform ? 'entry-platform-error' : 'entry-platform-hint'}
              disabled={isSubmitting}
            >
              <option value="">No preference</option>
              {ALLOWED_PLATFORMS.map((platform) => (
                <option key={platform} value={platform}>
                  {platform}
                </option>
              ))}
            </select>
            {errors.platform ? (
              <p id="entry-platform-error" className="field-error" role="alert">
                {errors.platform}
              </p>
            ) : (
              <p id="entry-platform-hint" className="field-hint">
                Select a primary launch platform if known.
              </p>
            )}
          </div>
        </form>

        <div className="dialog__footer">
          <button
            type="button"
            className="btn btn--secondary"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            form="waitlist-entry-form"
            className="btn btn--primary"
            disabled={isSubmitting}
          >
            {isSubmitting && <span className="spinner" aria-hidden="true" />}
            <span>
              {isSubmitting
                ? isEditing
                  ? 'Saving changes…'
                  : 'Saving entry…'
                : isEditing
                  ? 'Save changes'
                  : 'Save entry'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function EntryDrawer({ isOpen, mode, entry, onClose, onSubmit }) {
  if (!isOpen) {
    return null;
  }

  const key = mode === 'edit' && entry ? `edit-${entry.id}` : 'create';
  return (
    <EntryDrawerPanel
      key={key}
      mode={mode}
      entry={entry}
      onClose={onClose}
      onSubmit={onSubmit}
    />
  );
}
