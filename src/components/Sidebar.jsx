import { useRef } from 'react';
import { useDialogFocus } from '../hooks/useDialogFocus.js';
import {
  BrandMarkIcon,
  CloseIcon,
  LayoutGridIcon,
  TerminalIcon,
  UsersIcon,
} from './Icons.jsx';

const NAV_ITEMS = [
  { id: 'overview', label: 'Dashboard', description: 'KPIs & queue health', icon: LayoutGridIcon },
  { id: 'waitlist', label: 'Waitlist', description: 'Manage player entries', icon: UsersIcon },
];

function SidebarContent({
  activeSection,
  totalCount,
  isLoading,
  onNavigate,
  onCloseMobile,
  closeButtonRef,
}) {
  return (
    <div className="sidebar__inner">
      <div className="sidebar__brand-row">
        <div className="sidebar-brand">
          <span className="sidebar-brand__mark">
            <BrandMarkIcon size={20} />
          </span>
          <span className="sidebar-brand__copy">
            <span className="sidebar-brand__title">VANGUARD</span>
            <span className="sidebar-brand__subtitle">Command Center</span>
          </span>
        </div>
        {onCloseMobile && (
          <button
            ref={closeButtonRef}
            type="button"
            className="sidebar__close"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
          >
            <CloseIcon />
          </button>
        )}
      </div>

      <nav className="sidebar__nav" aria-label="Primary navigation">
        <span className="sidebar__section-label">Workspace</span>
        <ul className="sidebar__list">
          {NAV_ITEMS.map(({ id, label, description, icon: Icon }) => {
            const isActive = activeSection === id;
            return (
              <li key={id}>
                <button
                  type="button"
                  className={`sidebar__link${isActive ? ' sidebar__link--active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onNavigate(id)}
                >
                  <span className="sidebar__link-icon">
                    <Icon />
                  </span>
                  <span className="sidebar__link-text">
                    <span className="sidebar__link-label">{label}</span>
                    <span className="sidebar__link-desc">{description}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="sidebar__footer">
        <div className="sidebar-status">
          <div className="sidebar-status__header">
            <span className="sidebar-status__indicator" aria-hidden="true" />
            <span className="sidebar-status__title">Runtime Status</span>
          </div>
          <div className="sidebar-status__row">
            <span className="sidebar-status__key">Queued</span>
            <span className="sidebar-status__val">{isLoading ? '—' : `${totalCount} records`}</span>
          </div>
          <div className="sidebar-status__row">
            <span className="sidebar-status__key">Storage</span>
            <span className="sidebar-status__val">In-Memory</span>
          </div>
          <div className="sidebar-status__endpoint">
            <TerminalIcon />
            <span>/api/waitlist</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Sidebar({
  activeSection,
  totalCount,
  isLoading,
  isCompact,
  isMobileOpen,
  onNavigate,
  onCloseMobile,
}) {
  const drawerRef = useRef(null);
  const closeButtonRef = useRef(null);

  useDialogFocus({
    isOpen: isCompact && isMobileOpen,
    containerRef: drawerRef,
    initialFocusRef: closeButtonRef,
    onClose: onCloseMobile,
  });

  if (isCompact) {
    if (!isMobileOpen) {
      return null;
    }

    return (
      <div
        className="backdrop backdrop--sidebar"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) {
            onCloseMobile();
          }
        }}
      >
        <aside
          id="command-sidebar"
          ref={drawerRef}
          className="sidebar sidebar--drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <SidebarContent
            activeSection={activeSection}
            totalCount={totalCount}
            isLoading={isLoading}
            onNavigate={(section) => {
              onNavigate(section);
              onCloseMobile();
            }}
            onCloseMobile={onCloseMobile}
            closeButtonRef={closeButtonRef}
          />
        </aside>
      </div>
    );
  }

  return (
    <aside id="command-sidebar" className="sidebar">
      <SidebarContent
        activeSection={activeSection}
        totalCount={totalCount}
        isLoading={isLoading}
        onNavigate={onNavigate}
      />
    </aside>
  );
}
