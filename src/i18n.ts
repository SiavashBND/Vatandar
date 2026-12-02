// UI strings for the three phase-1 languages.
// Dari (prs) falls back to Farsi (fa) for any key it does not override.
// NOTE: Dari and Pashto strings must be reviewed by a native speaker before launch.

export type Lang = 'fa' | 'prs' | 'ps';

export const LANGS: { code: Lang; label: string }[] = [
  { code: 'prs', label: 'دری' },
  { code: 'ps', label: 'پښتو' },
  { code: 'fa', label: 'فارسی' },
];

const fa = {
  appName: 'کاروان',
  tagline: 'یک حساب، همه‌ی خدمات',
  home: 'خانه',
  services: 'خدمات',
  wallet: 'کیف پول',
  card: 'کارت عضویت',
  profile: 'پروفایل',
  login: 'ورود / ثبت‌نام',
  phone: 'شماره موبایل',
  sendCode: 'دریافت کد تأیید',
  otp: 'کد تأیید',
  otpHint: 'کد آزمایشی: ۱۲۳۴',
  confirm: 'تأیید',
  fullName: 'نام و نام خانوادگی',
  continue: 'ادامه',
  welcome: 'خوش آمدید',
  hello: 'سلام',
  chooseLang: 'زبان خود را انتخاب کنید',
  language: 'زبان',
  balance: 'موجودی',
  points: 'امتیاز',
  toman: 'تومان',
  passport: 'نوبت و پیگیری گذرنامه',
  discounts: 'تخفیف و بن خانوار',
  jobs: 'کاریابی و بانک مهارت',
  cityGuide: 'راهنمای شهر تهران',
  faq: 'سؤالات متداول',
  digital: 'سیم‌کارت و شارژ',
  support: 'پشتیبانی',
  family: 'اعضای خانواده',
  logout: 'خروج',
  back: 'بازگشت',
  myVouchers: 'بن‌های من',
  topUp: 'افزایش موجودی',
  history: 'تراکنش‌ها',
  admin: 'داشبورد مدیریت',
  seeAll: 'همه',
  memberNo: 'شماره عضویت',
  showAtCounter: 'این کد را در باجه یا فروشگاه همکار نشان دهید',
  quickAccess: 'دسترسی سریع',
  offers: 'پیشنهادهای این هفته',
  news: 'اطلاع‌رسانی',
};

export type Dict = typeof fa;

const prs: Partial<Dict> = {
  passport: 'نوبت و پیگیری پاسپورت',
  phone: 'شماره مبایل',
  hello: 'سلام',
  welcome: 'خوش آمدید',
  family: 'اعضای فامیل',
  chooseLang: 'زبان خود را انتخاب کنید',
};

const ps: Dict = {
  appName: 'کاروان',
  tagline: 'یو حساب، ټول خدمتونه',
  home: 'کور',
  services: 'خدمتونه',
  wallet: 'بټوه',
  card: 'د غړیتوب کارت',
  profile: 'پروفایل',
  login: 'ننوتل / نوم لیکنه',
  phone: 'د ګرځنده شمېره',
  sendCode: 'د تایید کوډ ترلاسه کړئ',
  otp: 'د تایید کوډ',
  otpHint: 'آزمایښتي کوډ: ۱۲۳۴',
  confirm: 'تایید',
  fullName: 'بشپړ نوم',
  continue: 'دوام',
  welcome: 'ښه راغلاست',
  hello: 'سلام',
  chooseLang: 'خپله ژبه وټاکئ',
  language: 'ژبه',
  balance: 'موجودي',
  points: 'امتیاز',
  toman: 'تومان',
  passport: 'د پاسپورت وخت او تعقیب',
  discounts: 'تخفیف او د کورنۍ بن',
  jobs: 'دندې او د مهارت بانک',
  cityGuide: 'د تهران ښار لارښود',
  faq: 'پوښتنې او ځوابونه',
  digital: 'سیم کارت او چارج',
  support: 'ملاتړ',
  family: 'د کورنۍ غړي',
  logout: 'وتل',
  back: 'شاته',
  myVouchers: 'زما بنونه',
  topUp: 'موجودي زیاتول',
  history: 'راکړې ورکړې',
  admin: 'د مدیریت ډشبورډ',
  seeAll: 'ټول',
  memberNo: 'د غړیتوب شمېره',
  showAtCounter: 'دا کوډ په کړکۍ یا همکار پلورنځي کې وښیئ',
  quickAccess: 'چټک لاسرسی',
  offers: 'د دې اونۍ وړاندیزونه',
  news: 'خبرتیا',
};

export function getDict(lang: Lang): Dict {
  if (lang === 'ps') return ps;
  if (lang === 'prs') return { ...fa, ...prs };
  return fa;
}
