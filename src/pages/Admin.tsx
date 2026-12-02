import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useStore, fmt, jdate } from '../store';
import { adminSeed as s, caseStages, offers, partners } from '../data/mock';

function Kpi({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="kpi">
      <small>{label}</small>
      <b>{value}</b>
      {sub && <span className="muted small">{sub}</span>}
    </div>
  );
}

function SignupChart({ data }: { data: number[] }) {
  const max = Math.max(...data);
  const W = 560;
  const H = 180;
  const bw = W / data.length;
  return (
    <svg viewBox={`0 0 ${W} ${H + 24}`} className="chart" role="img" aria-label="عضویت روزانه در ۱۴ روز اخیر">
      {data.map((v, i) => {
        const h = (v / max) * H;
        // RTL: most recent day on the left
        const x = W - (i + 1) * bw;
        return (
          <g key={i}>
            <rect x={x + 6} y={H - h} width={bw - 12} height={h} rx={4} className={i === data.length - 1 ? 'bar-now' : 'bar'}>
              <title>{fmt(v)} عضو</title>
            </rect>
            {(i % 2 === 1 || i === data.length - 1) && (
              <text x={x + bw / 2} y={H + 16} textAnchor="middle" className="axis">
                {fmt(data.length - 1 - i)}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export default function Admin() {
  const { appointments, vouchers, user, family, tx } = useStore();
  const conversion = Math.round((s.members / 30 / s.dailyVisitors) * 100);
  const usageMax = Math.max(...s.serviceUsage.map((u) => u.value));
  const liveSpend = tx.filter((x) => x.kind === 'debit').reduce((a, x) => a + x.amount, 0);

  return (
    <div className="admin">
      <header className="admin-top">
        <Link to="/profile" className="icon-btn light" aria-label="بازگشت به اپ">
          <ArrowRight size={20} />
        </Link>
        <div>
          <h1>داشبورد مدیریت کاروان</h1>
          <p>نمای مدیر · داده‌های نمایشی فاز ۱ (تهران)</p>
        </div>
      </header>

      <section className="kpis">
        <Kpi label="اعضای ثبت‌نام‌شده" value={fmt(s.members + (user ? 1 : 0))} sub={`${fmt(s.familyMembers + family.length)} نفر با احتساب خانواده`} />
        <Kpi label="نرخ تبدیل مراجعه به عضویت" value={`٪${fmt(conversion)}`} sub={`از ${fmt(s.dailyVisitors)} مراجعه‌ی روزانه`} />
        <Kpi label="اعضای فعال ماهانه" value={fmt(s.monthlyActive)} />
        <Kpi label="نرخ تکرار خرید" value={`٪${fmt(s.repeatRate)}`} />
        <Kpi label="شرکای فعال" value={fmt(s.partners)} sub="هدف فاز ۱: ۳ تا ۵" />
        <Kpi label="صرفه‌جویی خانوارها" value={`${fmt(s.savingsToman / 1_000_000)} م‌ت`} sub={`${fmt(s.vouchersIssued + vouchers.length)} بن صادرشده`} />
        <Kpi label="معرفی موفق شغلی" value={fmt(s.jobsPlaced)} />
        <Kpi label="رضایت کاربران" value={`${s.satisfaction.toLocaleString('fa-IR')} از ۵`} />
      </section>

      <section className="admin-grid">
        <div className="panel">
          <h3>عضویت روزانه (۱۴ روز اخیر)</h3>
          <SignupChart data={s.signupsLast14} />
          <p className="muted small">محور افقی: چند روز پیش · افت‌ها مربوط به روزهای جمعه است.</p>
        </div>
        <div className="panel">
          <h3>استفاده از خدمات (ماه جاری)</h3>
          {s.serviceUsage.map((u) => (
            <div key={u.label} className="hbar">
              <span>{u.label}</span>
              <div className="hbar-track">
                <div style={{ width: `${(u.value / usageMax) * 100}%` }} />
              </div>
              <b>{fmt(u.value)}</b>
            </div>
          ))}
        </div>
      </section>

      <section className="admin-grid">
        <div className="panel">
          <h3>نوبت‌ها و پرونده‌های گذرنامه (زنده از این دستگاه)</h3>
          <table className="table">
            <thead>
              <tr>
                <th>کد پیگیری</th>
                <th>خدمت</th>
                <th>تاریخ</th>
                <th>وضعیت</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a) => (
                <tr key={a.id}>
                  <td dir="ltr">{a.tracking}</td>
                  <td>{a.service}</td>
                  <td>{jdate(a.date)} · {a.slot}</td>
                  <td>{a.stage === 0 ? 'رزرو شده' : caseStages[a.stage]}</td>
                </tr>
              ))}
              {appointments.length === 0 && (
                <tr>
                  <td colSpan={4} className="muted">
                    هنوز نوبتی ثبت نشده است.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="panel">
          <h3>عملکرد شرکا</h3>
          <table className="table">
            <thead>
              <tr>
                <th>شریک</th>
                <th>بن فعال</th>
                <th>بن مصرف‌شده</th>
              </tr>
            </thead>
            <tbody>
              {partners.map((p, i) => {
                const mine = vouchers.filter((v) => offers.find((o) => o.id === v.offerId)?.partnerId === p.id);
                return (
                  <tr key={p.id}>
                    <td>
                      <span className="dot-color" style={{ background: p.color }} /> {p.name}
                    </td>
                    <td>{fmt(1200 - i * 180 + mine.filter((v) => !v.used).length)}</td>
                    <td>{fmt(860 - i * 140 + mine.filter((v) => v.used).length)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="muted small">خرید از کیف پول در این دستگاه: {fmt(liveSpend)} تومان</p>
        </div>
      </section>

      <p className="muted small center">
        در نسخه‌ی واقعی: پنل شرکا، مدیریت محتوا و راهنمای شهر، مدیریت نوبت‌ها و گزارش تجمیعی و بی‌نام از نیازهای جامعه.
      </p>
    </div>
  );
}
