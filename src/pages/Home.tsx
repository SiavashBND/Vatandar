import { Link } from 'react-router-dom';
import { Bell, BookOpen, Briefcase, FileCheck2, Headphones, MapPin, QrCode, ShoppingBasket, Smartphone, Star } from 'lucide-react';
import { useStore, fmt, money } from '../store';
import { caseStages, news, offers, partners } from '../data/mock';

export function serviceTiles(t: ReturnType<typeof useStore>['t']) {
  return [
    { to: '/passport', icon: FileCheck2, label: t.passport, color: '#124E5C' },
    { to: '/discounts', icon: ShoppingBasket, label: t.discounts, color: '#C9902A' },
    { to: '/jobs', icon: Briefcase, label: t.jobs, color: '#3D8B73' },
    { to: '/guide', icon: MapPin, label: t.cityGuide, color: '#5B8DB8' },
    { to: '/digital', icon: Smartphone, label: t.digital, color: '#8E5BB8' },
    { to: '/faq', icon: BookOpen, label: t.faq, color: '#C97B63' },
    { to: '/support', icon: Headphones, label: t.support, color: '#4A6670' },
  ];
}

export default function Home() {
  const { t, user, balance, points, appointments, vouchers } = useStore();
  const active = appointments[0];
  const openVouchers = vouchers.filter((v) => !v.used).length;

  return (
    <div className="page">
      <section className="home-hero">
        <div className="row between">
          <div>
            <p className="muted-light">{t.hello}،</p>
            <h2>{user!.name}</h2>
          </div>
          <Link to="/card" className="qr-chip" aria-label={t.card}>
            <QrCode size={26} />
          </Link>
        </div>
        <div className="hero-stats">
          <Link to="/wallet">
            <span>{t.balance}</span>
            <b>{money(balance)}</b>
          </Link>
          <Link to="/wallet">
            <span>
              <Star size={12} /> {t.points}
            </span>
            <b>{fmt(points)}</b>
          </Link>
          <Link to="/discounts?tab=mine">
            <span>{t.myVouchers}</span>
            <b>{fmt(openVouchers)}</b>
          </Link>
        </div>
      </section>

      {active && (
        <Link to="/passport?tab=track" className="card case-card">
          <div className="row between">
            <div>
              <p className="muted small">پرونده‌ی {active.service}</p>
              <b>کد پیگیری {active.tracking}</b>
            </div>
            <span className="badge badge-teal">{caseStages[active.stage]}</span>
          </div>
          <div className="progress">
            <div style={{ width: `${((active.stage + 1) / caseStages.length) * 100}%` }} />
          </div>
        </Link>
      )}

      <h3 className="section-title">{t.quickAccess}</h3>
      <div className="tiles">
        {serviceTiles(t).map(({ to, icon: Icon, label, color }) => (
          <Link key={to} to={to} className="tile">
            <span className="tile-icon" style={{ background: color }}>
              <Icon size={22} color="#fff" />
            </span>
            <span>{label}</span>
          </Link>
        ))}
      </div>

      <div className="row between">
        <h3 className="section-title">{t.offers}</h3>
        <Link to="/discounts" className="link">
          {t.seeAll}
        </Link>
      </div>
      <div className="hscroll">
        {offers.slice(0, 5).map((o) => {
          const p = partners.find((p) => p.id === o.partnerId)!;
          return (
            <Link key={o.id} to="/discounts" className="offer-mini" style={{ borderTopColor: p.color }}>
              <b className="pct">٪{fmt(o.discount)}</b>
              <span>{o.title}</span>
              <small className="muted">{p.name}</small>
            </Link>
          );
        })}
      </div>

      <h3 className="section-title">
        <Bell size={16} /> {t.news}
      </h3>
      <div className="card list">
        {news.map((n) => (
          <div key={n.id} className="list-item">
            <div>
              <b>{n.title}</b>
              <p className="muted small">{n.body}</p>
            </div>
            <small className="muted nowrap">{n.date}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
