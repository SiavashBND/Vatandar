import { useState } from 'react';
import { Baby, BadgeCheck, Briefcase, ChevronDown, Clock, GraduationCap, HeartPulse, Home, Phone, Scale, Search } from 'lucide-react';
import { Header } from '../components/ui';
import { useStore } from '../store';
import { faqs, guideCategories, places } from '../data/mock';

const icons = { GraduationCap, HeartPulse, Scale, Briefcase, Home, Baby } as const;

export function Guide() {
  const { t } = useStore();
  const [cat, setCat] = useState<string | null>(null);
  const [q, setQ] = useState('');

  const list = places.filter((p) => (!cat || p.cat === cat) && (!q || p.name.includes(q) || p.area.includes(q)));

  return (
    <div className="page">
      <Header title={t.cityGuide} />
      <div className="search">
        <input placeholder="جستجوی مرکز یا منطقه…" value={q} onChange={(e) => setQ(e.target.value)} />
        <span className="search-icon">
          <Search size={18} />
        </span>
      </div>
      <div className="tiles small-tiles">
        {guideCategories.map((c) => {
          const Icon = icons[c.icon as keyof typeof icons];
          return (
            <button key={c.id} className={`tile ${cat === c.id ? 'on' : ''}`} onClick={() => setCat(cat === c.id ? null : c.id)}>
              <span className="tile-icon" style={{ background: cat === c.id ? '#E2A93B' : '#124E5C' }}>
                <Icon size={20} color="#fff" />
              </span>
              <span>{c.title}</span>
            </button>
          );
        })}
      </div>

      {list.map((p) => (
        <div key={p.id} className="card">
          <div className="row between">
            <b>{p.name}</b>
            {p.verified ? (
              <span className="verified">
                <BadgeCheck size={14} /> تأییدشده
              </span>
            ) : (
              <span className="badge badge-neutral">در حال بررسی</span>
            )}
          </div>
          <p className="muted small">{p.area}</p>
          <p className="small row gap">
            <span>
              <Clock size={13} /> {p.hours}
            </span>
          </p>
          {p.note && <p className="small note-inline">{p.note}</p>}
          <a className="btn btn-sm btn-outline" href={`tel:${p.phone}`}>
            <Phone size={14} /> <span dir="ltr">{p.phone}</span>
          </a>
        </div>
      ))}
      {list.length === 0 && <p className="muted center">موردی یافت نشد.</p>}
    </div>
  );
}

export function Faq() {
  const { t } = useStore();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="page">
      <Header title={t.faq} />
      <div className="card list">
        {faqs.map((f, i) => (
          <div key={i} className="faq">
            <button className="faq-q" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
              <span>{f.q}</span>
              <ChevronDown size={18} className={open === i ? 'rot' : ''} />
            </button>
            {open === i && <p className="faq-a">{f.a}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
