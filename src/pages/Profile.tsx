import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Briefcase, Globe, LogOut, RotateCcw, Trash2, UserPlus } from 'lucide-react';
import { Header, Sheet, toast } from '../components/ui';
import { LANGS } from '../i18n';
import { useStore, fmt } from '../store';

const relations = ['همسر', 'فرزند', 'پدر', 'مادر', 'خواهر', 'برادر', 'سایر'];

export default function Profile() {
  const { t, user, family, lang, api } = useStore();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [relation, setRelation] = useState(relations[1]);
  const [birthYear, setBirthYear] = useState('1395');

  return (
    <div className="page">
      <Header title={t.profile} back={false} />
      <div className="card profile-head">
        <div className="avatar">{user!.name.slice(0, 1)}</div>
        <div>
          <b>{user!.name}</b>
          <p className="muted small" dir="ltr">{user!.phone}</p>
        </div>
      </div>

      <div className="row between">
        <h3 className="section-title">{t.family}</h3>
        <button className="btn btn-sm btn-outline" onClick={() => setOpen(true)}>
          <UserPlus size={16} /> افزودن
        </button>
      </div>
      <div className="card list">
        {family.map((m, i) => (
          <div key={m.id} className="list-item">
            <div className="avatar sm">{m.name.slice(0, 1)}</div>
            <div className="grow">
              <b>{m.name}</b>
              <p className="muted small">
                {m.relation} · متولد {fmt(m.birthYear).replace(/٬/g, '')}
              </p>
            </div>
            {i > 0 && (
              <button className="icon-btn" aria-label="حذف" onClick={() => api.removeMember(m.id)}>
                <Trash2 size={16} />
              </button>
            )}
          </div>
        ))}
      </div>
      <p className="muted small">اطلاعات خانوار فقط با رضایت شما و برای پیشنهاد خدمات مرتبط استفاده می‌شود.</p>

      <h3 className="section-title">
        <Globe size={16} /> {t.language}
      </h3>
      <div className="chips">
        {LANGS.map((l) => (
          <button key={l.code} className={`chip ${l.code === lang ? 'on' : ''}`} onClick={() => api.setLang(l.code)}>
            {l.label}
          </button>
        ))}
      </div>

      <div className="card list mt">
        <Link to="/jobs?tab=profile" className="list-item link-row">
          <Briefcase size={18} />
          <span className="grow">پروفایل مهارت و رزومه</span>
          <span className="chev">‹</span>
        </Link>
        <Link to="/admin" className="list-item link-row">
          <BarChart3 size={18} />
          <span className="grow">{t.admin} (نمای مدیر)</span>
          <span className="chev">‹</span>
        </Link>
        <button
          className="list-item link-row"
          onClick={() => {
            if (confirm('همه‌ی داده‌های نمایشی پاک شود؟')) api.resetDemo();
          }}
        >
          <RotateCcw size={18} />
          <span className="grow">شروع مجدد دمو</span>
        </button>
        <button className="list-item link-row danger" onClick={() => api.logout()}>
          <LogOut size={18} />
          <span className="grow">{t.logout}</span>
        </button>
      </div>

      <Sheet open={open} onClose={() => setOpen(false)} title="افزودن عضو خانواده">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (name.trim().length < 2) return;
            api.addMember({ name: name.trim(), relation, birthYear: Number(birthYear) || 1400 });
            setOpen(false);
            setName('');
            toast('عضو جدید اضافه شد · ۵۰ امتیاز گرفتید');
          }}
        >
          <label className="field">
            <span>نام</span>
            <input value={name} onChange={(e) => setName(e.target.value)} autoFocus />
          </label>
          <label className="field">
            <span>نسبت</span>
            <select value={relation} onChange={(e) => setRelation(e.target.value)}>
              {relations.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>سال تولد (شمسی)</span>
            <input inputMode="numeric" dir="ltr" value={birthYear} onChange={(e) => setBirthYear(e.target.value)} />
          </label>
          <button className="btn btn-primary btn-lg btn-block">ذخیره</button>
        </form>
      </Sheet>
    </div>
  );
}
