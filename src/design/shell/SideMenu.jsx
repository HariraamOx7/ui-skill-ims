import React, { useEffect, useRef, useState } from 'react';
import { KitLink as Link, usePhoto } from '../../KitProvider';
import { Icon } from '../icons';
import { Avatar } from '../ui';
import { findCurrent } from './navigation';

function MenuLink({ item, current, collapsed }) {
  const ref = useRef(null);

  useEffect(() => {
    if (current) ref.current?.scrollIntoView({ block: 'nearest' });
  }, [current]);

  return (
    <Link
      ref={ref}
      to={item.to}
      className="ds-menu-item"
      aria-current={current ? 'page' : undefined}
      aria-label={collapsed ? item.label : undefined}
      title={collapsed ? item.label : undefined}
    >
      <Icon name={item.icon} size={20} />
      <span>{item.label}</span>
      {item.badge && <small className="ds-menu-badge">{item.badge}</small>}
    </Link>
  );
}

export function SideMenu({ collapsed, onToggle, onClose, onColors, open, user, nav = [], label = 'Account', profile, pathname = '', loading = false, logout }) {
  const current = findCurrent(nav, pathname);
  const [openGroups, setOpenGroups] = useState({});

  useEffect(() => {
    if (current.group) setOpenGroups((groups) => ({ ...groups, [current.group]: true }));
  }, [current.group, pathname]);

  const name = user?.name || user?.username || user?.userName || label;
  const photo = usePhoto(user?.photo || user?.profileImage);
  const person = (
    <>
      <Avatar name={name} src={photo} />
      <span className="ds-menu-person">
        <span className="ds-menu-name">{name}</span>
        <span className="ds-menu-role">{label}</span>
      </span>
    </>
  );

  return (
    <div className="ds ds-menu" id="main-menu" data-collapsed={collapsed} data-open={open}>
      <div className="ds-menu-head">
        {profile ? (
          <Link to={profile} className="ds-menu-profile" aria-label={`${name}, my profile`} title={collapsed ? 'My profile' : undefined}>
            {person}
          </Link>
        ) : (
          <div className="ds-menu-profile" title={collapsed ? name : undefined}>{person}</div>
        )}
        <button
          type="button"
          className="ds-menu-toggle ds-menu-collapse"
          aria-label={collapsed ? 'Expand menu' : 'Collapse menu'}
          aria-expanded={!collapsed}
          onClick={onToggle}
        >
          <Icon name="menu" size={20} />
        </button>
        <button type="button" className="ds-menu-toggle ds-menu-close" aria-label="Close menu" onClick={onClose}>
          <Icon name="close" size={20} />
        </button>
      </div>

      <div role="navigation" className="ds-menu-nav" aria-label="Main">
        {nav.map((entry) => (entry.items ? (
          <div key={entry.label}>
            <button
              type="button"
              className="ds-menu-item"
              data-current={current.group === entry.label}
              aria-expanded={!!openGroups[entry.label]}
              aria-label={collapsed ? entry.label : undefined}
              title={collapsed ? entry.label : undefined}
              onClick={() => setOpenGroups((groups) => ({ ...groups, [entry.label]: !groups[entry.label] }))}
            >
              <Icon name={entry.icon} size={20} />
              <span>{entry.label}</span>
              <Icon name="down" className="ds-menu-chevron" />
            </button>
            {openGroups[entry.label] && (
              <div className="ds-menu-sub">
                {entry.items.map((item) => (
                  <MenuLink key={item.to} item={item} current={current.to === item.to} collapsed={collapsed} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <MenuLink key={entry.to} item={entry} current={current.to === entry.to} collapsed={collapsed} />
        )))}
        {!loading && nav.length === 0 && <p className="ds-menu-empty">No pages available for this account.</p>}
      </div>

      <div className="ds-menu-foot">
        {onColors && <button type="button" className="ds-menu-item" onClick={onColors} aria-label="Theme colors" title={collapsed ? 'Theme colors' : undefined}>
          <Icon name="palette" size={20} />
          <span>Theme colors</span>
        </button>}
        {logout && <button type="button" className="ds-menu-item" onClick={logout} aria-label="Logout" title={collapsed ? 'Logout' : undefined}>
          <Icon name="logout" size={20} />
          <span>Logout</span>
        </button>}
      </div>
    </div>
  );
}
