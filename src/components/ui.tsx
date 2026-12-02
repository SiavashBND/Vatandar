import { useEffect, useState, type ReactNode } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { ArrowRight, CreditCard, Home, LayoutGrid, User, Wallet, X } from 'lucide-react';
import { useStore } from '../store';

export function Header({ title, back = true, action }: { title: string; back?: boolean; action?: ReactNode }) {
  const nav = useNavigate();
  return (
    <header className="topbar">
      {back ? (
        <button className="icon-btn" aria-label="بازگشت" onClick={() => nav(-1)}>
          <ArrowRight size={22} />
        </button>
      ) : (
        <span style={{ width: 40 }} />
      )}
      <h1>{title}</h1>
      <span className="topbar-action">{action}</span>
    </header>
  );
}

export function BottomNav() {
  const { t } = useStore();
  const items = [
    { to: '/', icon: Home, label: t.home, end: true },
    { to: '/services', icon: LayoutGrid, label: t.services },
    { to: '/card', icon: CreditCard, label: t.card },
    { to: '/wallet', icon: Wallet, label: t.wallet },
    { to: '/profile', icon: User, label: t.profile },
  ];
  return (
    <nav className="bottomnav">
      {items.map(({ to, icon: Icon, label, end }) => (
        <NavLink key={to} to={to} end={end} className={({ isActive }) => (isActive ? 'active' : '')}>
          <Icon size={22} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}

export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-head">
          <h3>{title}</h3>
          <button className="icon-btn" aria-label="بستن" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Badge({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'gold' | 'green' | 'teal' | 'red' }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

export function Empty({ text }: { text: string }) {
  return <div className="empty">{text}</div>;
}

// Minimal toast: call toast('...') from anywhere; <Toaster /> is mounted once in App.
export function toast(message: string) {
  window.dispatchEvent(new CustomEvent('karvan-toast', { detail: message }));
}

export function Toaster() {
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => {
    let timer: number | undefined;
    const on = (e: Event) => {
      setMsg((e as CustomEvent<string>).detail);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setMsg(null), 2600);
    };
    window.addEventListener('karvan-toast', on);
    return () => window.removeEventListener('karvan-toast', on);
  }, []);
  return msg ? <div className="toast" role="status">{msg}</div> : null;
}
