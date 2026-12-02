import { useState } from 'react';
import { Globe, ShieldCheck } from 'lucide-react';
import { LANGS } from '../i18n';
import { useStore } from '../store';

export function LanguagePick() {
  const { api } = useStore();
  return (
    <div className="auth">
      <div className="auth-hero">
        <div className="logo">ک</div>
        <h1>کاروان</h1>
        <p>پلتفرم جامع خدمات اتباع افغانستانی</p>
      </div>
      <div className="auth-card">
        <h2 className="center">
          <Globe size={18} /> زبان خود را انتخاب کنید · خپله ژبه وټاکئ
        </h2>
        <div className="lang-list">
          {LANGS.map((l) => (
            <button key={l.code} className="btn btn-outline btn-lg" onClick={() => api.setLang(l.code)}>
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const toLatin = (s: string) => s.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));

export function Login() {
  const { t, api } = useStore();
  const [step, setStep] = useState<'phone' | 'otp' | 'name'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const [err, setErr] = useState('');

  const phoneOk = /^09\d{9}$/.test(toLatin(phone));

  return (
    <div className="auth">
      <div className="auth-hero">
        <div className="logo">ک</div>
        <h1>{t.appName}</h1>
        <p>{t.tagline}</p>
      </div>
      <div className="auth-card">
        {step === 'phone' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!phoneOk) return setErr('شماره باید ۱۱ رقم و با ۰۹ شروع شود');
              setErr('');
              setStep('otp');
            }}
          >
            <h2>{t.login}</h2>
            <label className="field">
              <span>{t.phone}</span>
              <input inputMode="numeric" dir="ltr" placeholder="09xxxxxxxxx" value={phone} onChange={(e) => setPhone(e.target.value)} autoFocus />
            </label>
            {err && <p className="error">{err}</p>}
            <button className="btn btn-primary btn-lg btn-block">{t.sendCode}</button>
            <p className="muted small center mt">
              <ShieldCheck size={14} /> عضویت اختیاری است و خدمات گذرنامه منوط به آن نیست.
            </p>
          </form>
        )}
        {step === 'otp' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (toLatin(otp) !== '1234') return setErr('کد وارد شده صحیح نیست');
              setErr('');
              setStep('name');
            }}
          >
            <h2>{t.otp}</h2>
            <p className="muted small">کد ۴ رقمی به {phone} پیامک شد.</p>
            <label className="field">
              <input inputMode="numeric" dir="ltr" className="otp" maxLength={4} value={otp} onChange={(e) => setOtp(e.target.value)} autoFocus />
            </label>
            <p className="hint">{t.otpHint}</p>
            {err && <p className="error">{err}</p>}
            <button className="btn btn-primary btn-lg btn-block">{t.confirm}</button>
            <button type="button" className="btn btn-ghost btn-block" onClick={() => setStep('phone')}>
              ویرایش شماره
            </button>
          </form>
        )}
        {step === 'name' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (name.trim().length < 3) return setErr('نام را کامل وارد کنید');
              api.register(toLatin(phone), name.trim());
            }}
          >
            <h2>{t.welcome} 🎉</h2>
            <label className="field">
              <span>{t.fullName}</span>
              <input value={name} onChange={(e) => setName(e.target.value)} autoFocus />
            </label>
            {err && <p className="error">{err}</p>}
            <div className="gift">
              🎁 هدیه‌ی عضویت: <b>۵۰٬۰۰۰ تومان</b> اعتبار + <b>۳۰۰ امتیاز</b> + بن ۲۰٪ پوشک کودک
            </div>
            <button className="btn btn-gold btn-lg btn-block">{t.continue}</button>
          </form>
        )}
      </div>
    </div>
  );
}
