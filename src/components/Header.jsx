import { BrandMarkIcon, ChevronRightIcon, MenuIcon, RefreshIcon } from './Icons.jsx';

export function Header({
  activeSection,
  totalCount,
  isLoading,
  isCompact,
  isMobileMenuOpen,
  onOpenMobileMenu,
  onRefresh,
}) {
  const sectionLabel = activeSection === 'waitlist' ? 'Waitlist' : 'Dashboard';

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div className="header-left">
          {isCompact && (
            <button
              type="button"
              className="btn btn--secondary btn--icon header-menu-btn"
              onClick={onOpenMobileMenu}
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="command-sidebar"
            >
              <MenuIcon />
            </button>
          )}

          {isCompact && (
            <span className="mobile-brand-mark" aria-hidden="true">
              <BrandMarkIcon size={16} />
            </span>
          )}

          <div className="breadcrumb" aria-label="Breadcrumb">
            <span className="breadcrumb__root">Command Center</span>
            <span className="breadcrumb__sep" aria-hidden="true">
              <ChevronRightIcon />
            </span>
            <span className="breadcrumb__current">{sectionLabel}</span>
          </div>
        </div>

        <div className="header-actions">
          <span className="header-pill">
            <span className="header-pill__dot" aria-hidden="true" />
            <span>
              {totalCount} {totalCount === 1 ? 'record' : 'records'}
            </span>
          </span>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={onRefresh}
            disabled={isLoading}
            aria-label="Refresh waitlist"
          >
            <RefreshIcon />
            <span>Refresh</span>
          </button>
        </div>
      </div>
    </header>
  );
}
