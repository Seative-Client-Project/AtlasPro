import { useState } from 'react';
import logo from '../assets/atlaspro-logo.svg';
import { NOTIFICATIONS } from '../data/mock';
import {
  ArrowDown01Icon, Building03Icon, Cancel01Icon, HelpCircleIcon, Logout01Icon, Menu01Icon, Notification01Icon,
  Search01Icon, Settings01Icon, SparklesIcon, UserCircleIcon,
} from '../icons';
import { photo } from '../lib/assets';
import { cx } from '../lib/format';
import { Dropdown, Icon, IconButton } from './ui';

export const NAV = ['Home', 'Branches', 'Leases', 'Expansion', 'Map', 'Accounting', 'Analytics', 'Reports', 'Team'] as const;

interface Props {
  active: string; onNavigate: (page: string) => void; onOpenSearch: () => void; onOpenAi: () => void; readings: number;
  accountingBadge: number; mobileNav: boolean; setMobileNav: (o: boolean) => void;
}

export function TopBar({ active, onNavigate, onOpenSearch, onOpenAi, readings, accountingBadge, mobileNav, setMobileNav }: Props) {
  const [unread, setUnread] = useState(NOTIFICATIONS.filter((n) => n.unread).length);
  const [workspace, setWorkspace] = useState('Tester');

  return (
    <header className="topbar">
      <IconButton icon={Menu01Icon} label="Open menu" className="topbar__menu" variant="surface" onClick={() => setMobileNav(true)} tooltip={false} />
      <a href="#main" className="topbar__logo" aria-label="Atlaspro home"><img src={logo} width={162} height={36} alt="Atlaspro" /></a>

      <Dropdown label="Switch workspace" width={240}
        items={[{ id: 'Tester', label: 'Tester', selected: workspace === 'Tester' }, { id: 'Seative Demo', label: 'Seative Demo', selected: workspace === 'Seative Demo' }]}
        onSelect={setWorkspace}
        header={<p className="menu__header t-caption-m muted">Workspaces</p>}
        trigger={({ open, toggle, ref }) => (
          <button ref={ref} className={cx('pillbox workspace', open && 'is-open')} onClick={toggle} aria-expanded={open} aria-haspopup="menu">
            <span className="workspace__logo"><Icon icon={Building03Icon} size={20} /></span>
            <span className="t-ws">{workspace}</span>
            <Icon icon={ArrowDown01Icon} size={16} className={cx('chev', open && 'is-open')} />
          </button>
        )} />

      <nav className={cx('nav', mobileNav && 'is-open')} aria-label="Main">
        <div className="nav__mobile-head">
          <img src={logo} width={130} height={29} alt="Atlaspro" />
          <IconButton icon={Cancel01Icon} label="Close menu" variant="surface" size={40} onClick={() => setMobileNav(false)} tooltip={false} />
        </div>
        {NAV.map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className={cx('nav__item', active === item && 'is-active')} aria-current={active === item ? 'page' : undefined}
            onClick={(e) => { e.preventDefault(); onNavigate(item); setMobileNav(false); }}>
            {item}
            {item === 'Accounting' && accountingBadge > 0 && <span className="nav__badge" aria-label={`${accountingBadge} need attention`}>{accountingBadge}</span>}
          </a>
        ))}
      </nav>
      <div className={cx('nav-scrim', mobileNav && 'is-open')} onClick={() => setMobileNav(false)} aria-hidden="true" />

      <div className="account">
        <div className="pillbox utilities">
          <IconButton icon={Search01Icon} label="Search  ⌘K" onClick={onOpenSearch} />
          <IconButton icon={SparklesIcon} iconSize={18} label={`Ask Atlaspro AI · ${readings} readings left`} className="ai-btn" onClick={onOpenAi} />
          <Dropdown label="Notifications" align="right" width={340}
            header={<div className="menu__header"><span className="t-tile">Notifications</span>{unread > 0 && <button className="link" onClick={() => setUnread(0)}>Mark all read</button>}</div>}
            trigger={({ open, toggle, ref }) => (
              <span className="notif">
                <IconButton ref={ref} icon={Notification01Icon} label="Notifications" className={cx(open && 'is-open')} onClick={toggle} aria-expanded={open} aria-haspopup="menu" />
                {unread > 0 && <span className="notif__dot" aria-hidden="true" />}
              </span>
            )}>
            {NOTIFICATIONS.map((n, i) => (
              <button key={n.id} role="menuitem" tabIndex={-1} className="menu__item notif-item" onClick={() => setUnread((u) => Math.max(0, u - (n.unread && i < unread ? 1 : 0)))}>
                <span className={cx('notif-item__dot', !(n.unread && unread > 0) && 'is-read')} aria-hidden="true" />
                <span className="stack grow"><span className="t-body-m">{n.title}</span><span className="t-small muted">{n.body}</span></span>
                <span className="t-caption muted">{n.when}</span>
              </button>
            ))}
          </Dropdown>
          <Dropdown label="Help" align="right" width={240}
            items={[{ id: 'help', label: 'Help centre' }, { id: 'keys', label: 'Keyboard shortcuts', hint: '⌘K · ⌘J' }, { id: 'contact', label: 'Contact support' }]}
            trigger={({ open, toggle, ref }) => <IconButton ref={ref} icon={HelpCircleIcon} label="Help" className={cx(open && 'is-open')} onClick={toggle} aria-expanded={open} aria-haspopup="menu" />} />
        </div>

        <Dropdown label="Account" align="right" width={240}
          items={[{ id: 'profile', label: 'Profile', icon: UserCircleIcon }, { id: 'settings', label: 'Settings', icon: Settings01Icon }, { id: 'logout', label: 'Log out', icon: Logout01Icon, danger: true }]}
          trigger={({ open, toggle, ref }) => (
            <button ref={ref} className={cx('pillbox user', open && 'is-open')} onClick={toggle} aria-expanded={open} aria-haspopup="menu" aria-label="Account: Designer">
              <span className="user__photo"><img src={photo('user')} alt="" width={40} height={40} /></span>
              <span className="user__text"><span className="t-user">Designer</span><span className="t-small muted">Tester workspace</span></span>
              <Icon icon={ArrowDown01Icon} size={16} className={cx('chev', open && 'is-open')} />
            </button>
          )} />
      </div>
    </header>
  );
}
