import React, { Suspense, useEffect, useRef, useState } from 'react';
import { useKit, readUiPreference, writeUiPreference } from '../../KitProvider';
import { Icon } from '../icons';
import { SideMenu } from './SideMenu';
import { ThemeDialog } from './ThemeDialog';
import { applyTheme } from '../theme';
import RouteFallback from '../../ui/RouteFallback';
import '../design.css';

const COLLAPSED_KEY = 'menu-collapsed';

// Presentation only. The host owns authentication, routes and permissions.
export function AppShell({ padding = '2rem', maxWidth = '1600px', children, nav = [], user, roleLabel, profile, currentPath, loading, onLogout, theme, onThemeChange }) {
  const { namespace } = useKit();
  const [collapsed, setCollapsed] = useState(() => readUiPreference(namespace, COLLAPSED_KEY) === 'true');
  const [open, setOpen] = useState(false);
  const pathname = currentPath ?? (typeof window === 'undefined' ? '/' : window.location.pathname);
  const openButton = useRef(null);
  const mainRef = useRef(null);
  const [colors, setColors] = useState(false);

  useEffect(() => { if (theme !== undefined) applyTheme(theme); }, [theme]);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => { if (mainRef.current) mainRef.current.inert = open; }, [open]);
  useEffect(() => {
    if (!open) return undefined;
    document.querySelector('.ds-menu-close')?.focus();
    const onKey = (event) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      openButton.current?.focus();
    };
  }, [open]);

  const toggle = () => {
    writeUiPreference(namespace, COLLAPSED_KEY, String(!collapsed));
    setCollapsed(!collapsed);
  };

  return (
    <div className="ds-shell" data-collapsed={collapsed} style={{ '--shell-pad': padding, '--shell-width': maxWidth }}>
      <a href="#main-content" className="ds-skip-link">Skip to main content</a>
      <SideMenu collapsed={collapsed} onToggle={toggle} open={open} onClose={() => setOpen(false)}
        onColors={onThemeChange ? () => { setOpen(false); setColors(true); } : undefined}
        user={user} nav={nav} label={roleLabel} profile={profile} pathname={pathname} loading={loading} logout={onLogout} />
      {colors && onThemeChange && <ThemeDialog theme={theme} onSave={onThemeChange} onClose={() => setColors(false)} />}
      {open && <div className="ds-shell-backdrop" onClick={() => setOpen(false)} />}
      <main id="main-content" ref={mainRef} className="ds-shell-main" tabIndex={-1}>
        <div className="ds-shell-bar">
          <button ref={openButton} type="button" aria-label="Open menu" aria-controls="main-menu" aria-expanded={open} onClick={() => setOpen(true)}>
            <Icon name="menu" size={22} />
          </button>
        </div>
        <div className="ds-shell-content">
          <Suspense fallback={<RouteFallback />}>{children}</Suspense>
        </div>
      </main>
    </div>
  );
}
