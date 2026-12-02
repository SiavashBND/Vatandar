import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BadgeCheck, MapPin, Wallet } from 'lucide-react';
import { Badge, Header, toast } from '../components/ui';
import { useStore, fmt } from '../store';
import { jobs } from '../data/mock';

const filters = ['همه', 'تمام‌وقت', 'پاره‌وقت', 'دورکاری', 'پروژه‌ای', 'ویژه‌ی زنان'] as const;

export default function Jobs() {
  const { t, applied, skill, api } = useStore();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') === 'profile' ? 'profile' : 'list';
  const [f, setF] = useState<(typeof filters)[number]>('همه');

  const list = jobs.filter((j) => (f === 'همه' ? true : f === 'ویژه‌ی زنان' ? j.forWomen : j.type === f));

  return (
    <div className="page">
      <Header title={t.jobs} />
      <div className="tabs">
        <button className={tab === 'list' ? 'on' : ''} onClick={() => setParams({})}>
          فرصت‌های شغلی
        </button>
        <button className={tab === 'profile' ? 'on' : ''} onClick={() => setParams({ tab: 'profile' })}>
          پروفایل مهارت من
        </button>
      </div>

      {tab === 'list' && (
        <>
          <div className="chips scroll">
            {filters.map((x) => (
              <button key={x} className={`chip ${x === f ? 'on' : ''}`} onClick={() => setF(x)}>
                {x}
              </button>
            ))}
          </div>
          {list.map((j) => {
            const done = applied.includes(j.id);
            return (
              <div key={j.id} className="card job">
                <div className="row between">
                  <b>{j.title}</b>
                  <Badge tone="teal">{j.type}</Badge>
                </div>
                <p className="small">
                  {j.company} {j.verified && <BadgeCheck size={14} color="#3D8B73" aria-label="کارفرمای تأییدشده" />}
                </p>
                <p className="muted small row gap">
                  <span>
                    <MapPin size={13} /> {j.area}
                  </span>
                  <span>
                    <Wallet size={13} /> {j.salary}
                  </span>
                  <span>{fmt(j.posted)} روز پیش</span>
                </p>
                <div className="row between">
                  <div className="row gap">
                    {j.tags.map((tg) => (
                      <Badge key={tg}>{tg}</Badge>
                    ))}
                    {j.forWomen && <Badge tone="gold">ویژه‌ی زنان</Badge>}
                  </div>
                  <button
                    className={`btn btn-sm ${done ? 'btn-ghost' : 'btn-primary'}`}
                    disabled={done}
                    onClick={() => {
                      if (!skill) {
                        toast('ابتدا پروفایل مهارت خود را بسازید');
                        setParams({ tab: 'profile' });
                        return;
                      }
                      api.apply(j.id);
                      toast('درخواست شما برای کارفرما ارسال شد');
                    }}
                  >
                    {done ? 'ارسال شد ✓' : 'درخواست'}
                  </button>
                </div>
              </div>
            );
          })}
        </>
      )}

      {tab === 'profile' && <SkillForm />}
    </div>
  );
}

function SkillForm() {
  const { skill, api } = useStore();
  const [title, setTitle] = useState(skill?.title ?? '');
  const [skills, setSkills] = useState(skill?.skills ?? '');
  const [experience, setExperience] = useState(skill?.experience ?? '۱ تا ۳ سال');
  const [city, setCity] = useState(skill?.city ?? 'تهران');
  const [phoneVisible, setPhoneVisible] = useState(skill?.phoneVisible ?? false);

  return (
    <form
      className="card"
      onSubmit={(e) => {
        e.preventDefault();
        if (!title.trim()) return toast('عنوان شغلی را وارد کنید');
        const first = !skill;
        api.saveSkill({ title: title.trim(), skills, experience, city, phoneVisible });
        toast(first ? 'پروفایل مهارت ثبت شد · ۱۰۰ امتیاز گرفتید' : 'پروفایل به‌روزرسانی شد');
      }}
    >
      <p className="muted small">پروفایل شما در بانک مهارت ثبت می‌شود و کارفرمایان تأییدشده می‌توانند آن را ببینند.</p>
      <label className="field">
        <span>عنوان شغلی / مهارت اصلی</span>
        <input placeholder="مثلاً: خیاط، بنا، آشپز" value={title} onChange={(e) => setTitle(e.target.value)} />
      </label>
      <label className="field">
        <span>مهارت‌ها (با ویرگول جدا کنید)</span>
        <textarea rows={3} value={skills} onChange={(e) => setSkills(e.target.value)} />
      </label>
      <label className="field">
        <span>سابقه‌ی کار</span>
        <select value={experience} onChange={(e) => setExperience(e.target.value)}>
          {['بدون سابقه', 'کمتر از ۱ سال', '۱ تا ۳ سال', '۳ تا ۱۰ سال', 'بیش از ۱۰ سال'].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>شهر</span>
        <input value={city} onChange={(e) => setCity(e.target.value)} />
      </label>
      <label className="check">
        <input type="checkbox" checked={phoneVisible} onChange={(e) => setPhoneVisible(e.target.checked)} />
        شماره‌ی من برای کارفرمایان تأییدشده نمایش داده شود
      </label>
      <button className="btn btn-primary btn-lg btn-block">ذخیره‌ی پروفایل</button>
    </form>
  );
}
