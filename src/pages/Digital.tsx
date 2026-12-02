import { useState } from 'react';
import { Headphones, MessageCircle, Send } from 'lucide-react';
import { Badge, Header, toast } from '../components/ui';
import { useStore, jdate, money } from '../store';
import { internetPacks, operators, topupAmounts } from '../data/mock';

export function Digital() {
  const { t, user, balance, api } = useStore();
  const [kind, setKind] = useState<'charge' | 'net' | 'sim'>('charge');
  const [op, setOp] = useState(operators[0].id);
  const [phone, setPhone] = useState(user!.phone);
  const [amount, setAmount] = useState(topupAmounts[1]);
  const [pack, setPack] = useState(internetPacks[0].id);

  const opName = operators.find((o) => o.id === op)!.name;
  const price = kind === 'charge' ? amount : kind === 'net' ? internetPacks.find((p) => p.id === pack)!.price : 150000;
  const memberDiscount = kind === 'charge' ? 0.02 : 0.05;
  const final = Math.round(price * (1 - memberDiscount));

  return (
    <div className="page">
      <Header title={t.digital} />
      <div className="tabs">
        <button className={kind === 'charge' ? 'on' : ''} onClick={() => setKind('charge')}>
          شارژ
        </button>
        <button className={kind === 'net' ? 'on' : ''} onClick={() => setKind('net')}>
          بسته‌ی اینترنت
        </button>
        <button className={kind === 'sim' ? 'on' : ''} onClick={() => setKind('sim')}>
          سیم‌کارت جدید
        </button>
      </div>

      <div className="chips">
        {operators.map((o) => (
          <button key={o.id} className={`chip ${o.id === op ? 'on' : ''}`} onClick={() => setOp(o.id)}>
            <span className="dot-color" style={{ background: o.color }} /> {o.name}
          </button>
        ))}
      </div>

      {kind !== 'sim' && (
        <label className="field">
          <span>شماره</span>
          <input dir="ltr" inputMode="numeric" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </label>
      )}

      {kind === 'charge' && (
        <div className="chips">
          {topupAmounts.map((a) => (
            <button key={a} className={`chip ${a === amount ? 'on' : ''}`} onClick={() => setAmount(a)}>
              {money(a)}
            </button>
          ))}
        </div>
      )}
      {kind === 'net' && (
        <div className="choice-list">
          {internetPacks.map((p) => (
            <button key={p.id} className={`choice ${pack === p.id ? 'on' : ''}`} onClick={() => setPack(p.id)}>
              <span className="grow">{p.title}</span>
              <b>{money(p.price)}</b>
            </button>
          ))}
        </div>
      )}
      {kind === 'sim' && (
        <div className="card">
          <b>سیم‌کارت دائمی {opName}</b>
          <p className="muted small">ثبت درخواست آنلاین و تحویل در باجه‌ی همکار در سالن مراجعه. مدرک لازم: گذرنامه یا کارت اقامت معتبر.</p>
        </div>
      )}

      <div className="card soft">
        <div className="row between small">
          <span>مبلغ</span>
          <span>{money(price)}</span>
        </div>
        <div className="row between small">
          <span>تخفیف اعضا</span>
          <Badge tone="green">٪{(memberDiscount * 100).toLocaleString('fa-IR')}</Badge>
        </div>
        <div className="row between">
          <b>قابل پرداخت</b>
          <b>{money(final)}</b>
        </div>
        <p className="muted small">موجودی کیف پول: {money(balance)}</p>
        <button
          className="btn btn-primary btn-lg btn-block"
          onClick={() => {
            const title = kind === 'charge' ? `شارژ ${opName}` : kind === 'net' ? `بسته‌ی اینترنت ${opName}` : `سیم‌کارت ${opName}`;
            if (!api.pay(title, final)) return toast('موجودی کافی نیست؛ ابتدا کیف پول را شارژ کنید');
            toast(kind === 'sim' ? 'درخواست سیم‌کارت ثبت شد؛ در باجه تحویل بگیرید' : 'خرید با موفقیت انجام شد');
          }}
        >
          پرداخت از کیف پول
        </button>
      </div>
    </div>
  );
}

export function Support() {
  const { t, tickets, api } = useStore();
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  return (
    <div className="page">
      <Header title={t.support} />
      <div className="channels">
        <a className="card channel" href="tel:00000">
          <Headphones size={22} />
          <b>مرکز تماس</b>
          <small className="muted">دری · پښتو · فارسی</small>
        </a>
        <a className="card channel" href="#" onClick={(e) => { e.preventDefault(); toast('بات تلگرام در نسخه‌ی نهایی فعال می‌شود'); }}>
          <Send size={22} />
          <b>بات تلگرام</b>
          <small className="muted">پاسخ خودکار ۲۴ ساعته</small>
        </a>
        <a className="card channel" href="#" onClick={(e) => { e.preventDefault(); toast('واتس‌اپ در نسخه‌ی نهایی فعال می‌شود'); }}>
          <MessageCircle size={22} />
          <b>واتس‌اپ</b>
          <small className="muted">پیام و ویس</small>
        </a>
      </div>

      <h3 className="section-title">ثبت درخواست / شکایت</h3>
      <form
        className="card"
        onSubmit={(e) => {
          e.preventDefault();
          if (!subject.trim() || !message.trim()) return toast('موضوع و متن را وارد کنید');
          api.addTicket(subject.trim(), message.trim());
          setSubject('');
          setMessage('');
          toast('درخواست ثبت شد؛ پاسخ از طریق پیامک اطلاع داده می‌شود');
        }}
      >
        <label className="field">
          <span>موضوع</span>
          <select value={subject} onChange={(e) => setSubject(e.target.value)}>
            <option value="">انتخاب کنید</option>
            {['نوبت گذرنامه', 'بن و تخفیف', 'کیف پول', 'کاریابی', 'شکایت از فروشگاه همکار', 'سایر'].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>متن پیام</span>
          <textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)} />
        </label>
        <button className="btn btn-primary btn-block">ارسال</button>
      </form>

      {tickets.length > 0 && (
        <div className="card list">
          {tickets.map((tk) => (
            <div key={tk.id} className="list-item">
              <div className="grow">
                <b className="small">{tk.subject}</b>
                <p className="muted small">
                  <span dir="ltr">{tk.id}</span> · {jdate(tk.date)}
                </p>
              </div>
              <Badge tone="gold">{tk.status}</Badge>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
