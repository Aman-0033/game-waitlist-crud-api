import { useCallback, useEffect, useMemo, useState } from 'react';
import { DeleteConfirmDialog } from './components/DeleteConfirmDialog.jsx';
import { EmptyState } from './components/EmptyState.jsx';
import { EntryDetailModal } from './components/EntryDetailModal.jsx';
import { EntryDrawer } from './components/EntryDrawer.jsx';
import { ErrorBoundary } from './components/ErrorBoundary.jsx';
import { Header } from './components/Header.jsx';
import { AlertIcon, PlusIcon } from './components/Icons.jsx';
import { PlatformDistribution } from './components/PlatformDistribution.jsx';
import { Sidebar } from './components/Sidebar.jsx';
import { StatsBar } from './components/StatsBar.jsx';
import { ToastBanner } from './components/ToastBanner.jsx';
import { Toolbar } from './components/Toolbar.jsx';
import { WaitlistCards } from './components/WaitlistCards.jsx';
import { WaitlistSkeleton } from './components/WaitlistSkeleton.jsx';
import { WaitlistTable } from './components/WaitlistTable.jsx';
import { useMediaQuery } from './hooks/useMediaQuery.js';
import { useWaitlist } from './hooks/useWaitlist.js';

function WaitlistDashboard() {
  const {
    entries,
    isLoading,
    error,
    loadEntries,
    addEntry,
    editEntry,
    removeEntry,
    inspectEntry,
  } = useWaitlist();

  const useCardLayout = useMediaQuery('(max-width: 1099px)');
  const isCompact = useMediaQuery('(max-width: 1023px)');

  const [activeSection, setActiveSection] = useState('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState('ALL');
  const [drawerState, setDrawerState] = useState({
    isOpen: false,
    mode: 'create',
    entry: null,
  });
  const [detailState, setDetailState] = useState({
    isOpen: false,
    entry: null,
    isLoading: false,
    error: null,
  });
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  useEffect(() => {
    if (!toast || toast.type === 'error') {
      return undefined;
    }
    const timerId = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timerId);
  }, [toast]);

  const filteredEntries = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return entries.filter((entry) => {
      if (platformFilter === 'UNSPECIFIED' && entry.platform !== null) {
        return false;
      }
      if (
        platformFilter !== 'ALL' &&
        platformFilter !== 'UNSPECIFIED' &&
        entry.platform !== platformFilter
      ) {
        return false;
      }
      if (!query) {
        return true;
      }
      const haystack = [entry.name, entry.email, entry.platform ?? ''].join(' ').toLowerCase();
      return haystack.includes(query);
    });
  }, [entries, searchQuery, platformFilter]);

  const isFiltered = Boolean(searchQuery.trim() || platformFilter !== 'ALL');

  const handleNavigate = useCallback((section) => {
    setActiveSection(section);
    const targetId = section === 'waitlist' ? 'waitlist-directory' : 'overview';
    const element = document.getElementById(targetId);
    if (element && typeof element.scrollIntoView === 'function') {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenCreate = useCallback(() => {
    setDrawerState({ isOpen: true, mode: 'create', entry: null });
  }, []);

  const handleOpenEdit = useCallback((entry) => {
    setDetailState({ isOpen: false, entry: null, isLoading: false, error: null });
    setDrawerState({ isOpen: true, mode: 'edit', entry });
  }, []);

  const handleCloseDrawer = useCallback(() => {
    setDrawerState((current) => ({ ...current, isOpen: false }));
  }, []);

  const handleSubmitDrawer = useCallback(
    async (payload) => {
      if (drawerState.mode === 'edit' && drawerState.entry) {
        await editEntry(drawerState.entry.id, payload);
        setDrawerState({ isOpen: false, mode: 'create', entry: null });
        showToast('Waitlist entry updated.');
        return;
      }
      await addEntry(payload);
      setDrawerState({ isOpen: false, mode: 'create', entry: null });
      showToast('Waitlist entry added.');
    },
    [drawerState, addEntry, editEntry, showToast]
  );

  const handleOpenView = useCallback(
    async (entry) => {
      setDetailState({ isOpen: true, entry: null, isLoading: true, error: null });
      try {
        const latest = await inspectEntry(entry.id);
        setDetailState({ isOpen: true, entry: latest, isLoading: false, error: null });
      } catch (err) {
        setDetailState({
          isOpen: true,
          entry: null,
          isLoading: false,
          error: err?.message || 'Unable to load registration details.',
        });
      }
    },
    [inspectEntry]
  );

  const handleCloseView = useCallback(() => {
    setDetailState({ isOpen: false, entry: null, isLoading: false, error: null });
  }, []);

  const handleConfirmDelete = useCallback(
    async (entry) => {
      await removeEntry(entry.id);
      setDeleteTarget(null);
      showToast('Waitlist entry removed.');
    },
    [removeEntry, showToast]
  );

  const handleClearFilters = useCallback(() => {
    setSearchQuery('');
    setPlatformFilter('ALL');
  }, []);

  return (
    <div className="app-layout">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Sidebar
        activeSection={activeSection}
        totalCount={entries.length}
        isLoading={isLoading}
        isCompact={isCompact}
        isMobileOpen={isMobileMenuOpen}
        onNavigate={handleNavigate}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      <div className="app-workspace">
        <Header
          activeSection={activeSection}
          totalCount={entries.length}
          isLoading={isLoading}
          isCompact={isCompact}
          isMobileMenuOpen={isMobileMenuOpen}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          onRefresh={loadEntries}
        />

        <main id="main-content" className="app-main">
          <section id="overview" className="hero-card">
            <div className="hero-card__copy">
              <span className="hero-card__eyebrow">
                <span className="hero-card__eyebrow-dot" aria-hidden="true" />
                <span>Launch Queue · REST Route Parameters</span>
              </span>
              <h1 className="hero-card__title">Game Waitlist</h1>
              <p className="hero-card__description">
                Command player registrations, inspect individual records via UUID route parameters,
                and monitor live platform demand.
              </p>
            </div>
            {(isLoading || entries.length > 0 || Boolean(error)) && (
              <div className="hero-card__actions">
                <button
                  type="button"
                  className="btn btn--platinum"
                  onClick={handleOpenCreate}
                >
                  <PlusIcon />
                  <span>Add Entry</span>
                </button>
              </div>
            )}
          </section>

          <StatsBar entries={entries} isLoading={isLoading} />

          {!isLoading && entries.length > 0 && <PlatformDistribution entries={entries} />}

          {error && (
            <div className="alert" role="alert">
              <div className="alert__content">
                <AlertIcon />
                <div>
                  <p className="alert__title">Unable to load waitlist</p>
                  <p className="alert__message">{error}</p>
                </div>
              </div>
              <button type="button" className="btn btn--secondary btn--sm" onClick={loadEntries}>
                Try again
              </button>
            </div>
          )}

          <section id="waitlist-directory" className="panel" aria-label="Waitlist directory">
            <Toolbar
              searchQuery={searchQuery}
              platformFilter={platformFilter}
              visibleCount={filteredEntries.length}
              totalCount={entries.length}
              onSearchChange={setSearchQuery}
              onPlatformChange={setPlatformFilter}
              onClearFilters={handleClearFilters}
            />

            {isLoading ? (
              <WaitlistSkeleton />
            ) : filteredEntries.length === 0 ? (
              <EmptyState
                isFiltered={isFiltered && entries.length > 0}
                onAddEntry={handleOpenCreate}
                onClearFilters={handleClearFilters}
              />
            ) : useCardLayout ? (
              <WaitlistCards
                entries={filteredEntries}
                onView={handleOpenView}
                onEdit={handleOpenEdit}
                onDelete={setDeleteTarget}
              />
            ) : (
              <WaitlistTable
                entries={filteredEntries}
                onView={handleOpenView}
                onEdit={handleOpenEdit}
                onDelete={setDeleteTarget}
              />
            )}
          </section>
        </main>

        <footer className="app-footer">
          <span>In-memory repository — records reset when the server restarts.</span>
          <span className="app-footer__api">REST API · /api/waitlist</span>
        </footer>
      </div>

      <EntryDrawer
        isOpen={drawerState.isOpen}
        mode={drawerState.mode}
        entry={drawerState.entry}
        onClose={handleCloseDrawer}
        onSubmit={handleSubmitDrawer}
      />

      <EntryDetailModal
        isOpen={detailState.isOpen}
        entry={detailState.entry}
        isLoading={detailState.isLoading}
        error={detailState.error}
        onClose={handleCloseView}
        onEdit={handleOpenEdit}
      />

      <DeleteConfirmDialog
        isOpen={Boolean(deleteTarget)}
        entry={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />

      <ToastBanner toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <WaitlistDashboard />
    </ErrorBoundary>
  );
}
