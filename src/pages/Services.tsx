import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { Header } from '../components/ui';
import { useStore } from '../store';
import { serviceTiles } from './Home';

const upcoming: { title: string; phase: number }[] = [
  { title: 'آموزش و مهارت‌آموزی', phase: 2 },
  { title: 'دانش‌آموزان و دانشجویان', phase: 2 },
  { title: 'زنان و توانمندسازی', phase: 2 },
  { title: 'نمایشگاه و بازارچه', phase: 2 },
  { title: 'غذا و کترینگ', phase: 2 },
  { title: 'مسکن و اسکان', phase: 2 },
  { title: 'داوطلبی و خیریه / طرح «یک حامی»', phase: 2 },
  { title: 'سلامت و درمان', phase: 3 },
  { title: 'سالمندان و افراد دارای معلولیت', phase: 3 },
  { title: 'خدمات اضطراری', phase: 3 },
  { title: 'خدمات بین‌المللی', phase: 4 },
];

export default function Services() {
  const { t } = useStore();
  return (
    <div className="page">
      <Header title={t.services} back={false} />
      <h3 className="section-title">فعال در فاز ۱</h3>
      <div className="card list">
        {serviceTiles(t).map(({ to, icon: Icon, label, color }) => (
          <Link key={to} to={to} className="list-item link-row">
            <span className="tile-icon sm" style={{ background: color }}>
              <Icon size={18} color="#fff" />
            </span>
            <b className="grow">{label}</b>
            <span className="chev">‹</span>
          </Link>
        ))}
      </div>

      <h3 className="section-title">به‌زودی</h3>
      <div className="card list">
        {upcoming.map((u) => (
          <div key={u.title} className="list-item disabled">
            <Lock size={16} />
            <span className="grow">{u.title}</span>
            <span className="badge badge-neutral">فاز {u.phase.toLocaleString('fa-IR')}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
