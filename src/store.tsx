// Client-side "fake backend" for the MVP. Every action here maps to a future API endpoint,
// so the real project can replace this file with HTTP calls without touching the pages.
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { getDict, type Dict, type Lang } from './i18n';
import { offers } from './data/mock';

export type Member = { id: string; name: string; relation: string; birthYear: number };
export type Tx = { id: string; title: string; amount: number; kind: 'credit' | 'debit'; points?: number; date: string };
export type Voucher = { id: string; offerId: string; code: string; claimedAt: string; used: boolean };
export type Appointment = {
  id: string;
  service: string;
  date: string;
  slot: string;
  tracking: string;
  stage: number;
  createdAt: string;
  persons: number;
};
export type Ticket = { id: string; subject: string; message: string; date: string; status: 'باز' | 'پاسخ داده شد' };
export type SkillProfile = { title: string; skills: string; experience: string; city: string; phoneVisible: boolean };

export type User = { phone: string; name: string; memberId: string; joinedAt: string; tier: 'برنزی' | 'نقره‌ای' | 'طلایی' };

type State = {
  lang: Lang;
  langChosen: boolean;
  user: User | null;
  family: Member[];
  balance: number;
  points: number;
  tx: Tx[];
  vouchers: Voucher[];
  appointments: Appointment[];
  applied: string[];
  skill: SkillProfile | null;
  tickets: Ticket[];
};

const KEY = 'karvan-mvp-v1';
const uid = () => Math.random().toString(36).slice(2, 9);
const now = () => new Date().toISOString();
const code = (prefix: string) => `${prefix}-${Math.floor(100000 + Math.random() * 900000)}`;

const empty: State = {
  lang: 'prs',
  langChosen: false,
  user: null,
  family: [],
  balance: 0,
  points: 0,
  tx: [],
  vouchers: [],
  appointments: [],
  applied: [],
  skill: null,
  tickets: [],
};

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...empty, ...JSON.parse(raw) };
  } catch {
    /* storage unavailable: run in-memory */
  }
  return empty;
}

function makeApi(s: State, set: (fn: (s: State) => State) => void) {
  return {
    setLang(lang: Lang) {
      set((s) => ({ ...s, lang, langChosen: true }));
    },
    register(phone: string, name: string) {
      const daysAgo = (d: number) => new Date(Date.now() - d * 864e5).toISOString();
      const welcomeOffer = offers.find((o) => o.costPoints === 0)!;
      set((s) => ({
        ...s,
        user: {
          phone,
          name,
          memberId: `KRV-${Math.floor(10000000 + Math.random() * 89999999)}`,
          joinedAt: now(),
          tier: 'برنزی',
        },
        family: [{ id: uid(), name, relation: 'سرپرست خانوار', birthYear: 1365 }],
        // Welcome gift plus a sample top-up so wallet payments can be demoed immediately.
        balance: 550000,
        points: 300,
        tx: [
          { id: uid(), title: 'افزایش موجودی (درگاه پرداخت)', amount: 500000, kind: 'credit', date: now() },
          { id: uid(), title: 'هدیه‌ی خوش‌آمد عضویت', amount: 50000, kind: 'credit', points: 300, date: now() },
        ],
        vouchers: [{ id: uid(), offerId: welcomeOffer.id, code: code('BON'), claimedAt: now(), used: false }],
        // A sample in-progress case so the tracking timeline can be demoed right away.
        appointments: [
          {
            id: uid(),
            service: 'تمدید گذرنامه',
            date: daysAgo(12),
            slot: '۰۹:۳۰',
            tracking: 'PSP-482913',
            stage: 2,
            createdAt: daysAgo(14),
            persons: 1,
          },
        ],
      }));
    },
    logout() {
      set((s) => ({ ...empty, lang: s.lang, langChosen: true }));
    },
    resetDemo() {
      try {
        localStorage.removeItem(KEY);
      } catch {
        /* ignore */
      }
      set(() => empty);
    },
    addMember(m: Omit<Member, 'id'>) {
      set((s) => ({
        ...s,
        family: [...s.family, { ...m, id: uid() }],
        points: s.points + 50,
        tx: [{ id: uid(), title: `تکمیل پروفایل خانوار: ${m.name}`, amount: 0, kind: 'credit', points: 50, date: now() }, ...s.tx],
      }));
    },
    removeMember(id: string) {
      set((s) => ({ ...s, family: s.family.filter((f) => f.id !== id) }));
    },
    topUp(amount: number) {
      set((s) => ({
        ...s,
        balance: s.balance + amount,
        tx: [{ id: uid(), title: 'افزایش موجودی (درگاه پرداخت)', amount, kind: 'credit', date: now() }, ...s.tx],
      }));
    },
    /** Pay from wallet. Earns 1 point per 1,000 toman. Returns false if balance is insufficient. */
    pay(title: string, amount: number): boolean {
      if (s.balance < amount) return false;
      const pts = Math.floor(amount / 1000);
      set((s) => ({
        ...s,
        balance: s.balance - amount,
        points: s.points + pts,
        tx: [{ id: uid(), title, amount, kind: 'debit', points: pts, date: now() }, ...s.tx],
      }));
      return true;
    },
    claimVoucher(offerId: string): Voucher | null {
      const offer = offers.find((o) => o.id === offerId)!;
      if (s.points < offer.costPoints) return null;
      const v: Voucher = { id: uid(), offerId, code: code('BON'), claimedAt: now(), used: false };
      set((s) => ({
        ...s,
        points: s.points - offer.costPoints,
        vouchers: [v, ...s.vouchers],
        tx: offer.costPoints
          ? [{ id: uid(), title: `دریافت ${offer.title}`, amount: 0, kind: 'debit', points: -offer.costPoints, date: now() }, ...s.tx]
          : s.tx,
      }));
      return v;
    },
    useVoucher(id: string) {
      set((s) => ({ ...s, vouchers: s.vouchers.map((v) => (v.id === id ? { ...v, used: true } : v)) }));
    },
    book(service: string, date: string, slot: string, persons: number): Appointment {
      const a: Appointment = { id: uid(), service, date, slot, persons, tracking: code('PSP'), stage: 0, createdAt: now() };
      set((s) => ({ ...s, appointments: [a, ...s.appointments] }));
      return a;
    },
    cancelAppointment(id: string) {
      set((s) => ({ ...s, appointments: s.appointments.filter((a) => a.id !== id) }));
    },
    apply(jobId: string) {
      set((s) => ({ ...s, applied: s.applied.includes(jobId) ? s.applied : [...s.applied, jobId] }));
    },
    saveSkill(p: SkillProfile) {
      set((s) => ({ ...s, skill: p, points: s.skill ? s.points : s.points + 100 }));
    },
    addTicket(subject: string, message: string) {
      set((s) => ({
        ...s,
        tickets: [{ id: code('TK'), subject, message, date: now(), status: 'باز' }, ...s.tickets],
      }));
    },
  };
}

type Ctx = State & { t: Dict; api: ReturnType<typeof makeApi> };
const StoreCtx = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [state]);

  const value = useMemo<Ctx>(
    () => ({ ...state, t: getDict(state.lang), api: makeApi(state, setState) }),
    [state],
  );
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const c = useContext(StoreCtx);
  if (!c) throw new Error('useStore outside provider');
  return c;
}

// ---- formatting helpers ----
export const fmt = (n: number) => n.toLocaleString('fa-IR');
export const money = (n: number) => `${fmt(n)} تومان`;
export const jdate = (iso: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long' }) =>
  new Date(iso).toLocaleDateString('fa-IR-u-ca-persian', opts);
