import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { CalendarDays, Check, FileText, Lock, Search } from 'lucide-react';
import { Badge, Empty, Header, Sheet, toast } from '../components/ui';
import { useStore, fmt, jdate, type Appointment } from '../store';
import { caseStages, passportServices, timeSlots } from '../data/mock';

function nextWorkingDays(n: number) {
  const out: Date[] = [];
  const d = new Date();
  while (out.length < n) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 5) out.push(new Date(d)); // skip Friday
  }
  return out;
}

// Deterministic "fully booked" slots so the demo looks realistic.
const isFull = (dayIdx: number, slotIdx: number) => (dayIdx * 3 + slotIdx * 7) % 5 === 0;

export default function Passport() {
  const { t } = useStore();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') === 'track' ? 'track' : 'book';
  return (
    <div className="page">
      <Header title={t.passport} />
      <div className="tabs">
        <button className={tab === 'book' ? 'on' : ''} onClick={() => setParams({})}>
          نوبت جدید
        </button>
        <button className={tab === 'track' ? 'on' : ''} onClick={() => setParams({ tab: 'track' })}>
          پیگیری پرونده
        </button>
      </div>
      {tab === 'book' ? <Book onDone={() => setParams({ tab: 'track' })} /> : <Track />}
      <div className="note">
        <Lock size={14} /> اطلاعات پرونده‌ی گذرنامه در سیستمی جداگانه نگهداری می‌شود و به بخش تجاری متصل نیست.
      </div>
    </div>
  );
}

function Book({ onDone }: { onDone: () => void }) {
  const { api } = useStore();
  const [service, setService] = useState<string | null>(null);
  const [day, setDay] = useState<number | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [persons, setPersons] = useState(1);
  const [done, setDone] = useState<Appointment | null>(null);
  const days = useMemo(() => nextWorkingDays(7), []);
  const svc = passportServices.find((s) => s.id === service);

  return (
    <>
      <div className="step">
        <span className="step-n">۱</span> نوع خدمت
      </div>
      <div className="choice-list">
        {passportServices.map((s) => (
          <button key={s.id} className={`choice ${service === s.id ? 'on' : ''}`} onClick={() => setService(s.id)}>
            <FileText size={18} />
            <span>{s.title}</span>
            {service === s.id && <Check size={18} className="ms-auto" />}
          </button>
        ))}
      </div>

      {svc && (
        <div className="card">
          <b className="small">مدارک لازم</b>
          <ul className="bullets small">
            {svc.docs.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      )}

      {svc && (
        <>
          <div className="step">
            <span className="step-n">۲</span> روز و ساعت مراجعه
          </div>
          <div className="hscroll days">
            {days.map((d, i) => (
              <button key={i} className={`day ${day === i ? 'on' : ''}`} onClick={() => { setDay(i); setSlot(null); }}>
                <small>{d.toLocaleDateString('fa-IR', { weekday: 'short' })}</small>
                <b>{d.toLocaleDateString('fa-IR-u-ca-persian', { day: 'numeric' })}</b>
                <small>{d.toLocaleDateString('fa-IR-u-ca-persian', { month: 'short' })}</small>
              </button>
            ))}
          </div>
          {day !== null && (
            <div className="slots">
              {timeSlots.map((s, i) => {
                const full = isFull(day, i);
                return (
                  <button key={s} disabled={full} className={`slot ${slot === s ? 'on' : ''}`} onClick={() => setSlot(s)}>
                    {full ? 'تکمیل' : s}
                  </button>
                );
              })}
            </div>
          )}
        </>
      )}

      {slot && day !== null && (
        <>
          <div className="step">
            <span className="step-n">۳</span> تعداد نفرات (اعضای خانواده)
          </div>
          <div className="stepper">
            <button onClick={() => setPersons(Math.max(1, persons - 1))}>−</button>
            <b>{fmt(persons)}</b>
            <button onClick={() => setPersons(Math.min(8, persons + 1))}>+</button>
          </div>
          <button
            className="btn btn-primary btn-lg btn-block mt"
            onClick={() => {
              const a = api.book(svc!.title, days[day].toISOString(), slot, persons);
              setDone(a);
            }}
          >
            <CalendarDays size={18} /> ثبت نوبت
          </button>
        </>
      )}

      <Sheet open={!!done} onClose={() => { setDone(null); onDone(); }} title="نوبت شما ثبت شد ✅">
        {done && (
          <div className="center">
            <div className="qr-wrap inline">
              <QRCodeSVG value={`karvan:appt:${done.tracking}`} size={140} />
            </div>
            <p>
              کد پیگیری: <b dir="ltr">{done.tracking}</b>
            </p>
            <p className="muted small">
              {done.service} · {jdate(done.date, { weekday: 'long', day: 'numeric', month: 'long' })} · ساعت {done.slot}
            </p>
            <p className="muted small">پیامک یادآوری یک روز قبل از نوبت ارسال می‌شود.</p>
            <button className="btn btn-primary btn-block" onClick={() => { setDone(null); toast('نوبت به پرونده‌های شما اضافه شد'); onDone(); }}>
              مشاهده‌ی پرونده‌ها
            </button>
          </div>
        )}
      </Sheet>
    </>
  );
}

function Timeline({ stage }: { stage: number }) {
  return (
    <ol className="timeline">
      {caseStages.map((s, i) => (
        <li key={s} className={i < stage ? 'done' : i === stage ? 'current' : ''}>
          <span className="dot">{i < stage ? <Check size={12} /> : null}</span>
          {s}
        </li>
      ))}
    </ol>
  );
}

function Track() {
  const { appointments, api } = useStore();
  const [q, setQ] = useState('');
  const [result, setResult] = useState<Appointment | null | 'none'>(null);

  return (
    <>
      <form
        className="search"
        onSubmit={(e) => {
          e.preventDefault();
          const found = appointments.find((a) => a.tracking.toLowerCase() === q.trim().toLowerCase());
          setResult(found ?? 'none');
        }}
      >
        <input dir="ltr" placeholder="کد پیگیری، مثلاً PSP-482913" value={q} onChange={(e) => setQ(e.target.value)} />
        <button className="btn btn-primary" aria-label="جستجو">
          <Search size={18} />
        </button>
      </form>
      {result === 'none' && <p className="error">پرونده‌ای با این کد یافت نشد.</p>}
      {result && result !== 'none' && (
        <div className="card">
          <b>{result.service}</b>
          <Timeline stage={result.stage} />
        </div>
      )}

      <h3 className="section-title">پرونده‌های من</h3>
      {appointments.length === 0 && <Empty text="هنوز نوبتی ثبت نکرده‌اید." />}
      {appointments.map((a) => (
        <div key={a.id} className="card">
          <div className="row between">
            <div>
              <b>{a.service}</b>
              <p className="muted small">
                <span dir="ltr">{a.tracking}</span> · {fmt(a.persons)} نفر
              </p>
            </div>
            <Badge tone={a.stage === 0 ? 'gold' : 'teal'}>{a.stage === 0 ? 'نوبت رزرو شده' : caseStages[a.stage]}</Badge>
          </div>
          <p className="small">
            <CalendarDays size={14} /> {jdate(a.date, { weekday: 'long', day: 'numeric', month: 'long' })} · ساعت {a.slot}
          </p>
          <Timeline stage={a.stage} />
          {a.stage === 0 && (
            <button className="btn btn-ghost btn-sm danger" onClick={() => api.cancelAppointment(a.id)}>
              لغو نوبت
            </button>
          )}
        </div>
      ))}
    </>
  );
}
