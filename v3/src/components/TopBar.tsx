import { useState } from 'react';
import logo from '../assets/atlaspro-logo.svg';
import { NOTIFICATIONS } from '../data/mock';
import {
  ArrowDown01Icon, Building03Icon, Cancel01Icon, HelpCircleIcon, Logout01Icon, Menu01Icon, Notification01Icon,
  Search01Icon, Settings01Icon, UserCircleIcon,
} from '../icons';
import { photo } from '../lib/assets';
import { cx } from '../lib/format';
import { Dropdown, Icon, IconButton } from './ui';

export const NAV = ['Home', 'Branches', 'Leases', 'Expansion', 'Map', 'Analytics', 'Accounting', 'Reports', 'Team'] as const;

interface Props {
  active: string; onNavigate: (page: string) => void; onOpenSearch: () => void; mobileNav: boolean; setMobileNav: (o: boolean) => void;
}

export function TopBar({ active, onNavigate, onOpenSearch, mobileNav, setMobileNav }: Props) {
  const [unread, setUnread] = useState(NOTIFICATIONS.filter((n) => n.unread).length);
  const [read, setRead] = useState<Set<string>>(new Set());
  const [workspace, setWorkspace] = useState('Your Company');

  return (
    <header className="topbar">
      <IconButton icon={Menu01Icon} label="Open menu" className="topbar__menu" size={48} onClick={() => setMobileNav(true)} tooltip={false} />
      <div className="topbar__left">
        <a href="#main" className="topbar__logo" aria-label="Atlaspro home"><img src={logo} width={144} height={32} alt="Atlaspro" /></a>
        <Dropdown label="Switch workspace" width={240}
          items={[{ id: 'Your Company', label: 'Your Company', selected: workspace === 'Your Company' }, { id: 'Seative Demo', label: 'Seative Demo', selected: workspace === 'Seative Demo' }]}
          onSelect={setWorkspace}
          header={<p className="menu__header t-label muted">Workspaces</p>}
          trigger={({ open, toggle, ref }) => (
            <button ref={ref} className={cx('pill-box workspace', open && 'is-open')} onClick={toggle} aria-expanded={open} aria-haspopup="menu">
              <span className="workspace__logo"><Icon icon={Building03Icon} size={20} /></span>
              <span className="t-ws">{workspace}</span>
              <Icon icon={ArrowDown01Icon} size={16} className={cx('chev', open && 'is-open')} />
            </button>
          )} />
      </div>

      <nav className={cx('nav pill-box', mobileNav && 'is-open')} aria-label="Main">
        <div className="nav__mobile-head">
          <img src={logo} width={130} height={29} alt="Atlaspro" />
          <IconButton icon={Cancel01Icon} label="Close menu" size={44} onClick={() => setMobileNav(false)} tooltip={false} />
        </div>
        {NAV.map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className={cx('nav__item', active === item && 'is-active')} aria-current={active === item ? 'page' : undefined}
            onClick={(e) => { e.preventDefault(); onNavigate(item); setMobileNav(false); }}>
            {item}
          </a>
        ))}
      </nav>
      <div className={cx('nav-scrim', mobileNav && 'is-open')} onClick={() => setMobileNav(false)} aria-hidden="true" />

      <div className="account">
        <div className="pill-box actions">
          <IconButton icon={Search01Icon} label="Search  ⌘K" size={48} onClick={onOpenSearch} />
          <Dropdown label="Help" align="right" width={240}
            items={[{ id: 'help', label: 'Help centre' }, { id: 'keys', label: 'Keyboard shortcuts', hint: '⌘K · ⌘J' }, { id: 'contact', label: 'Contact support' }]}
            trigger={({ open, toggle, ref }) => <IconButton ref={ref} icon={HelpCircleIcon} label="Help" size={48} className={cx(open && 'is-open')} onClick={toggle} aria-expanded={open} aria-haspopup="menu" />} />
          <Dropdown label="Notifications" align="right" width={360}
            header={<div className="menu__header"><span className="t-card-title-s">Notifications</span>{unread > 0 && <button className="link" onClick={() => { setUnread(0); setRead(new Set(NOTIFICATIONS.map((n) => n.id))); }}>Mark all read</button>}</div>}
            trigger={({ open, toggle, ref }) => (
              <span className="notif">
                <IconButton ref={ref} icon={Notification01Icon} label="Notifications" size={48} className={cx(open && 'is-open')} onClick={toggle} aria-expanded={open} aria-haspopup="menu" />
                {unread > 0 && <span className="notif__badge mono" aria-label={`${unread} unread`}>{unread}</span>}
              </span>
            )}>
            {NOTIFICATIONS.map((n) => {
              const isUnread = n.unread && !read.has(n.id);
              return (
                <button key={n.id} role="menuitem" tabIndex={-1} className="menu__item notif-item"
                  onClick={() => { if (isUnread) { setRead((r) => new Set(r).add(n.id)); setUnread((x) => Math.max(0, x - 1)); } }}>
                  <span className={cx('notif-item__dot', !isUnread && 'is-read')} aria-hidden="true" />
                  <span className="stack grow"><span className="t-body-m">{n.title}</span><span className="t-small muted">{n.body}</span></span>
                  <span className="t-small muted nowrap">{n.when}</span>
                </button>
              );
            })}
          </Dropdown>
        </div>

        <Dropdown label="Account" align="right" width={240}
          header={<div className="menu__header"><span className="stack"><span className="t-body-m">Designer</span><span className="t-small muted">{workspace}</span></span></div>}
          items={[{ id: 'profile', label: 'Profile', icon: UserCircleIcon }, { id: 'settings', label: 'Settings', icon: Settings01Icon }, { id: 'logout', label: 'Log out', icon: Logout01Icon, danger: true }]}
          trigger={({ open, toggle, ref }) => (
            <button ref={ref} className={cx('user', open && 'is-open')} onClick={toggle} aria-expanded={open} aria-haspopup="menu" aria-label="Account: Designer">
              <img src={photo('user')} alt="" width={60} height={60} />
            </button>
          )} />
      </div>
    </header>
  );
}
