export function formatDate(isoString) {
  if (!isoString) {
    return '—';
  }
  const parsed = Date.parse(isoString);
  if (Number.isNaN(parsed)) {
    return '—';
  }
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(parsed));
}

export function formatDateTime(isoString) {
  if (!isoString) {
    return '—';
  }
  const parsed = Date.parse(isoString);
  if (Number.isNaN(parsed)) {
    return '—';
  }
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(parsed));
}

export function getInitials(name) {
  if (typeof name !== 'string' || !name.trim()) {
    return '?';
  }
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
