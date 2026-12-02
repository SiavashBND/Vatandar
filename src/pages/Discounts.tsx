import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { BadgeCheck, Star, Store } from 'lucide-react';
import { Badge, Empty, Header, Sheet, toast } from '../components/ui';
import { useStore, fmt, jdate, money, type Voucher } from '../store';
import { offers, partners } from '../data/mock';

const SAMPLE_BASKET = 400000; // toman, used to simulate an in-store purchase

export default function Discounts() {
  const { t, points, vouchers, api } = useStore();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') ?? 'offers';
  const [show, setShow] = useState<Voucher | null>(null);

  return (
    <div className="page">
      <Header
        title={t.discounts}
        action={
          <span className="pill dark">
            <Star size={13} /> {fmt(points)}
          </span>
        }
      />
      <div className="tabs">
        <button className={tab === 'offers' ? 'on' : ''} onClick={() => setParams({})}>
          پیشنهادها
        </button>
        <button className={tab === 'mine' ? 'on' : ''} onClick={() => setParams({ tab: 'mine' })}>
          {t.myVouchers} ({fmt(vouchers.filter((v) => !v.used).length)})
        </button>
        <button className={tab === 'partners' ? 'on' : ''} onClick={() => setParams({ tab: 'partners' })}>
          فروشگاه‌های همکار
        </button>
      </div>

      {tab === 'offers' &&
        offers.map((o) => {
          const p = partners.find((p) => p.id === o.partnerId)!;
          const enough = points >= o.costPoints;
          return (
            <div key={o.id} className="card offer">
              <div className="offer-pct" style={{ background: p.color }}>
                ٪{fmt(o.discount)}
              </div>
              <div className="grow">
                <div className="row gap">
                  <b>{o.title}</b>
                  {o.tag && <Badge tone="gold">{o.tag}</Badge>}
                </div>
                <p className="muted small">{o.desc}</p>
                <p className="small">
                  <Store size={13} /> {p.name}
                </p>
              </div>
              <button
                className={`btn btn-sm ${enough ? 'btn-primary' : 'btn-outline'}`}
                disabled={!enough}
                onClick={() => {
                  const v = api.claimVoucher(o.id);
                  if (v) {
                    toast('بن به «بن‌های من» اضافه شد');
                    setShow(v);
                  }
                }}
              >
                {o.costPoints ? `${fmt(o.costPoints)} امتیاز` : 'رایگان'}
              </button>
            </div>
          );
        })}

      {tab === 'mine' && (
        <>
          {vouchers.length === 0 && <Empty text="هنوز بنی دریافت نکرده‌اید." />}
          {vouchers.map((v) => {
            const o = offers.find((o) => o.id === v.offerId)!;
            const p = partners.find((p) => p.id === o.partnerId)!;
            return (
              <button key={v.id} className={`card voucher ${v.used ? 'used' : ''}`} onClick={() => !v.used && setShow(v)}>
                <div className="voucher-side" style={{ background: p.color }}>
                  ٪{fmt(o.discount)}
                </div>
                <div className="grow">
                  <b>{o.title}</b>
                  <p className="muted small">
                    {p.name} · دریافت {jdate(v.claimedAt)}
                  </p>
                  <p className="small" dir="ltr">{v.code}</p>
                </div>
                <Badge tone={v.used ? 'neutral' : 'green'}>{v.used ? 'استفاده شده' : 'فعال'}</Badge>
              </button>
            );
          })}
        </>
      )}

      {tab === 'partners' && (
        <div className="card list">
          {partners.map((p) => (
            <div key={p.id} className="list-item">
              <span className="tile-icon sm" style={{ background: p.color }}>
                <Store size={18} color="#fff" />
              </span>
              <div className="grow">
                <b>
                  {p.name} <BadgeCheck size={14} color="#3D8B73" />
                </b>
                <p className="muted small">
                  {p.category} · {fmt(p.branches)} شعبه در تهران
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <VoucherSheet v={show} onClose={() => setShow(null)} />
    </div>
  );
}

function VoucherSheet({ v, onClose }: { v: Voucher | null; onClose: () => void }) {
  const { api, balance } = useStore();
  if (!v) return null;
  const o = offers.find((o) => o.id === v.offerId)!;
  const p = partners.find((p) => p.id === o.partnerId)!;
  const final = Math.round(SAMPLE_BASKET * (1 - o.discount / 100));
  return (
    <Sheet open onClose={onClose} title={o.title}>
      <div className="center">
        <div className="qr-wrap inline">
          <QRCodeSVG value={`karvan:voucher:${v.code}`} size={150} />
        </div>
        <p dir="ltr">
          <b>{v.code}</b>
        </p>
        <p className="muted small">این کد را هنگام خرید در {p.name} به صندوق‌دار نشان دهید.</p>
        <div className="card soft">
          <p className="small">شبیه‌سازی خرید در فروشگاه (سبد {money(SAMPLE_BASKET)})</p>
          <p>
            مبلغ پس از تخفیف: <b>{money(final)}</b>
          </p>
          <button
            className="btn btn-primary btn-block"
            onClick={() => {
              if (!api.pay(`خرید از ${p.name} با ${o.title}`, final)) {
                toast(`موجودی کافی نیست (موجودی: ${money(balance)})`);
                return;
              }
              api.useVoucher(v.id);
              onClose();
              toast(`پرداخت شد · ${money(SAMPLE_BASKET - final)} صرفه‌جویی کردید`);
            }}
          >
            پرداخت با کیف پول
          </button>
        </div>
      </div>
    </Sheet>
  );
}
