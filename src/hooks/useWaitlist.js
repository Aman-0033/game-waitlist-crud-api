import { useCallback, useEffect, useState } from 'react';
import {
  createWaitlistEntry,
  deleteWaitlistEntry,
  fetchWaitlistEntries,
  fetchWaitlistEntryById,
  updateWaitlistEntry,
} from '../services/waitlistApi.js';
import { trackPrimaryInteraction } from '../utils/analytics.js';

export function useWaitlist() {
  const [entries, setEntries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadEntries = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchWaitlistEntries();
      setEntries(data);
    } catch (err) {
      setError(
        err?.message || 'Unable to load waitlist entries right now. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    fetchWaitlistEntries()
      .then((data) => {
        if (active) {
          setEntries(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (active) {
          setError(
            err?.message || 'Unable to load waitlist entries right now. Please try again.'
          );
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const addEntry = useCallback(async (payload) => {
    const created = await createWaitlistEntry(payload);
    setEntries((current) => [created, ...current]);
    trackPrimaryInteraction();
    return created;
  }, []);

  const editEntry = useCallback(async (id, payload) => {
    const updated = await updateWaitlistEntry(id, payload);
    setEntries((current) => current.map((item) => (item.id === id ? updated : item)));
    trackPrimaryInteraction();
    return updated;
  }, []);

  const removeEntry = useCallback(async (id) => {
    await deleteWaitlistEntry(id);
    setEntries((current) => current.filter((item) => item.id !== id));
    trackPrimaryInteraction();
  }, []);

  const inspectEntry = useCallback(async (id) => {
    const entry = await fetchWaitlistEntryById(id);
    return entry;
  }, []);

  return {
    entries,
    isLoading,
    error,
    loadEntries,
    addEntry,
    editEntry,
    removeEntry,
    inspectEntry,
  };
}
