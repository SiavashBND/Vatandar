import { useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, Plus, Star } from 'lucide-react';
import { Header, Sheet, toast } from '../components/ui';
import { useStore, fmt, jdate, money } from '../store';

const amounts = [50000, 100000, 200000, 500000];

export default function Wallet() {
  const { t, balance, points, tx, api } = useStore();
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState(amounts[1]);

  return (
    <div className="page">
      <Header title={t.wallet} back={false} />
      <div className="wallet-card">
        <small>{t.balance}</small>
        <h2>{money(balance)}</h2>
        <div className="row between">
          <span className="pill">
            <Star size={14} /> {fmt(points)} {t.points}
          </span>
          <button className="btn btn-gold" onClick={() => setOpen(true)}>
            <Plus size={16} /> {t.topUp}
          </button>
        </div>
      </div>

      <div className="card">
        <b>باشگاه امتیاز چطور کار می‌کند؟</b>
        <ul className="bullets small">
          <li>هر ۱٬۰۰۰ تومان خرید از کیف پول = ۱ امتیاز</li>
          <li>افزودن هر عضو خانواده = ۵۰ امتیاز · ثبت پروفایل مهارت = ۱۰۰ امتیاز</li>
          <li>امتیازها را در بخش «تخفیف و بن خانوار» با بن عوض کنید</li>
        </ul>
      </div>

      <h3 className="section-title">{t.history}</h3>
      <div className="card list">
        {tx.map((x) => (
          <div key={x.id} className="list-item">
            <span className={`tx-icon ${x.kind}`}>{x.kind === 'credit' ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}</span>
            <div className="grow">
              <b className="small">{x.title}</b>
              <p className="muted small">{jdate(x.date, { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}</p>
            </div>
            <div className="end">
              {x.amount > 0 && <b className={x.kind === 'credit' ? 'pos' : 'neg'}>{x.kind === 'credit' ? '+' : '−'}{fmt(x.amount)}</b>}
              {x.points ? <small className="muted block">{x.points > 0 ? '+' : '−'}{fmt(Math.abs(x.points))} امتیاز</small> : null}
            </div>
          </div>
        ))}
      </div>

      <Sheet open={open} onClose={() => setOpen(false)} title={t.topUp}>
        <div className="chips">
          {amounts.map((a) => (
            <button key={a} className={`chip ${a === amount ? 'on' : ''}`} onClick={() => setAmount(a)}>
              {money(a)}
            </button>
          ))}
        </div>
        <p className="muted small">پرداخت از طریق درگاه دارای مجوز انجام می‌شود (در این نسخه نمایشی است).</p>
        <button
          className="btn btn-primary btn-lg btn-block"
          onClick={() => {
            api.topUp(amount);
            setOpen(false);
            toast(`${money(amount)} به کیف پول اضافه شد`);
          }}
        >
          پرداخت {money(amount)}
        </button>
      </Sheet>
    </div>
  );
}
