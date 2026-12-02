import { QRCodeSVG } from 'qrcode.react';
import { Users } from 'lucide-react';
import { Header } from '../components/ui';
import { useStore, fmt, jdate } from '../store';

export default function Card() {
  const { t, user, family, points } = useStore();
  const u = user!;
  return (
    <div className="page">
      <Header title={t.card} back={false} />
      <div className="member-card">
        <div className="row between">
          <div>
            <small>کارت عضویت دیجیتال</small>
            <h2>{u.name}</h2>
          </div>
          <div className="logo sm">ک</div>
        </div>
        <div className="qr-wrap">
          <QRCodeSVG value={`karvan:member:${u.memberId}`} size={170} level="M" />
        </div>
        <div className="row between card-meta">
          <div>
            <small>{t.memberNo}</small>
            <b dir="ltr">{u.memberId}</b>
          </div>
          <div>
            <small>سطح</small>
            <b>{u.tier}</b>
          </div>
          <div>
            <small>{t.points}</small>
            <b>{fmt(points)}</b>
          </div>
        </div>
        <div className="row between card-meta">
          <div>
            <small>عضویت از</small>
            <b>{jdate(u.joinedAt, { year: 'numeric', month: 'long', day: 'numeric' })}</b>
          </div>
          <div>
            <small>
              <Users size={12} /> {t.family}
            </small>
            <b>{fmt(family.length)} نفر</b>
          </div>
        </div>
      </div>
      <p className="muted small center">{t.showAtCounter}</p>
      <div className="note">
        کارت فیزیکی برای اعضایی که کمتر از گوشی استفاده می‌کنند، در میز راهنمای سالن انتظار صادر می‌شود.
      </div>
    </div>
  );
}
