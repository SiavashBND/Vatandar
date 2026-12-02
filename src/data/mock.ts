// Demo content for the phase-1 MVP. In the real product this comes from the backend / admin panel.
// All partner and business names here are fictional placeholders.

export type Partner = { id: string; name: string; category: string; branches: number; color: string };

export const partners: Partner[] = [
  { id: 'p1', name: 'هایپر خانواده', category: 'کالای اساسی', branches: 12, color: '#E2A93B' },
  { id: 'p2', name: 'فروشگاه دنیای کودک', category: 'لوازم کودک', branches: 6, color: '#7FB7A4' },
  { id: 'p3', name: 'داروخانه سلامت', category: 'بهداشتی و دارویی', branches: 9, color: '#5B8DB8' },
  { id: 'p4', name: 'پوشاک ارزان', category: 'پوشاک', branches: 4, color: '#C97B63' },
  { id: 'p5', name: 'نمایندگی سیم‌کارت مرکز', category: 'سیم‌کارت و شارژ', branches: 3, color: '#124E5C' },
];

export type Offer = {
  id: string;
  partnerId: string;
  title: string;
  desc: string;
  discount: number; // percent
  costPoints: number; // 0 = free voucher
  tag?: string;
};

export const offers: Offer[] = [
  { id: 'o1', partnerId: 'p2', title: 'بن پوشک کودک', desc: 'تخفیف خرید پوشک همه‌ی سایزها', discount: 20, costPoints: 0, tag: 'هدیه‌ی خوش‌آمد' },
  { id: 'o2', partnerId: 'p2', title: 'بن شیر خشک', desc: 'تخفیف شیر خشک و غذای کودک', discount: 15, costPoints: 150 },
  { id: 'o3', partnerId: 'p1', title: 'سبد کالای اساسی', desc: 'برنج، روغن، حبوبات و قند با قیمت ویژه', discount: 12, costPoints: 200, tag: 'پرطرفدار' },
  { id: 'o4', partnerId: 'p3', title: 'بن بهداشتی بانوان', desc: 'نوار بهداشتی و محصولات بهداشتی', discount: 25, costPoints: 100 },
  { id: 'o5', partnerId: 'p3', title: 'تخفیف داروهای پرمصرف', desc: 'داروهای بدون نسخه و اقلام سلامت', discount: 10, costPoints: 0 },
  { id: 'o6', partnerId: 'p4', title: 'لباس زمستانی کودک', desc: 'کاپشن، کلاه و دستکش', discount: 30, costPoints: 250 },
  { id: 'o7', partnerId: 'p1', title: 'خرید گروهی برنج ۱۰ کیلویی', desc: 'خرید عمده‌ی خانوار با قیمت گروهی', discount: 18, costPoints: 300 },
];

export type Job = {
  id: string;
  title: string;
  company: string;
  area: string;
  type: 'تمام‌وقت' | 'پاره‌وقت' | 'دورکاری' | 'پروژه‌ای';
  salary: string;
  tags: string[];
  forWomen?: boolean;
  verified: boolean;
  posted: number; // days ago
};

export const jobs: Job[] = [
  { id: 'j1', title: 'کارگر ماهر ساختمانی', company: 'شرکت ساختمانی نمونه', area: 'تهران - غرب', type: 'تمام‌وقت', salary: '۱۵ تا ۱۸ میلیون', tags: ['بیمه', 'سرویس'], verified: true, posted: 1 },
  { id: 'j2', title: 'خیاط', company: 'تولیدی پوشاک ستاره', area: 'تهران - جنوب', type: 'تمام‌وقت', salary: '۱۲ تا ۱۵ میلیون', tags: ['بیمه'], forWomen: true, verified: true, posted: 2 },
  { id: 'j3', title: 'آشپز رستوران', company: 'رستوران سنتی بهار', area: 'تهران - مرکز', type: 'تمام‌وقت', salary: '۱۴ میلیون + غذا', tags: ['غذا'], verified: true, posted: 3 },
  { id: 'j4', title: 'تولید محتوای دیجیتال', company: 'آژانس خلاق', area: 'دورکاری', type: 'دورکاری', salary: 'پروژه‌ای', tags: ['آموزش'], forWomen: true, verified: false, posted: 4 },
  { id: 'j5', title: 'کارگر انبار', company: 'پخش مویرگی آرین', area: 'شهرری', type: 'تمام‌وقت', salary: '۱۱ میلیون', tags: ['سرویس', 'بیمه'], verified: true, posted: 5 },
  { id: 'j6', title: 'تعمیرکار موبایل', company: 'مرکز تعمیرات پارس', area: 'تهران - شرق', type: 'پاره‌وقت', salary: 'درصدی', tags: ['کارآموزی'], verified: true, posted: 6 },
  { id: 'j7', title: 'قالی‌باف (در منزل)', company: 'کارگاه فرش هنر', area: 'در منزل', type: 'پروژه‌ای', salary: 'متری', tags: ['کار در منزل'], forWomen: true, verified: true, posted: 7 },
];

export type GuideCategory = { id: string; title: string; icon: string };
export const guideCategories: GuideCategory[] = [
  { id: 'edu', title: 'آموزشی', icon: 'GraduationCap' },
  { id: 'health', title: 'درمانی', icon: 'HeartPulse' },
  { id: 'legal', title: 'حقوقی و اقامتی', icon: 'Scale' },
  { id: 'work', title: 'اشتغال', icon: 'Briefcase' },
  { id: 'housing', title: 'اسکان', icon: 'Home' },
  { id: 'women', title: 'زنان و کودکان', icon: 'Baby' },
];

export type Place = { id: string; cat: string; name: string; area: string; phone: string; hours: string; verified: boolean; note?: string };
export const places: Place[] = [
  { id: 'g1', cat: 'edu', name: 'مدرسه‌ی پذیرنده‌ی اتباع - منطقه ۱۵', area: 'منطقه ۱۵', phone: '۰۲۱-۰۰۰۰۰۰۰۱', hours: 'شنبه تا چهارشنبه ۸-۱۴', verified: true, note: 'مدارک: کارت اقامت، کارنامه‌ی قبلی' },
  { id: 'g2', cat: 'edu', name: 'مرکز سوادآموزی بزرگسالان', area: 'منطقه ۱۷', phone: '۰۲۱-۰۰۰۰۰۰۰۲', hours: 'عصرها ۱۶-۱۹', verified: true },
  { id: 'g3', cat: 'health', name: 'درمانگاه خیریه‌ی نمونه', area: 'منطقه ۱۶', phone: '۰۲۱-۰۰۰۰۰۰۰۳', hours: 'همه‌روزه ۸-۲۰', verified: true, note: 'ویزیت با تعرفه‌ی کم‌هزینه' },
  { id: 'g4', cat: 'health', name: 'مرکز بهداشت و واکسیناسیون', area: 'منطقه ۱۹', phone: '۰۲۱-۰۰۰۰۰۰۰۴', hours: 'شنبه تا پنجشنبه ۸-۱۳', verified: true },
  { id: 'g5', cat: 'legal', name: 'دفتر مشاوره‌ی حقوقی رایگان', area: 'منطقه ۱۲', phone: '۰۲۱-۰۰۰۰۰۰۰۵', hours: 'یکشنبه و سه‌شنبه ۱۰-۱۴', verified: true },
  { id: 'g6', cat: 'legal', name: 'دارالترجمه‌ی رسمی همکار', area: 'منطقه ۶', phone: '۰۲۱-۰۰۰۰۰۰۰۶', hours: 'شنبه تا پنجشنبه ۹-۱۷', verified: true, note: '۱۰٪ تخفیف برای اعضا' },
  { id: 'g7', cat: 'work', name: 'مرکز فنی‌وحرفه‌ای', area: 'منطقه ۱۸', phone: '۰۲۱-۰۰۰۰۰۰۰۷', hours: 'شنبه تا چهارشنبه ۸-۱۶', verified: true },
  { id: 'g8', cat: 'housing', name: 'مشاور املاک معتبر (همکار)', area: 'منطقه ۱۵', phone: '۰۲۱-۰۰۰۰۰۰۰۸', hours: 'همه‌روزه ۹-۲۰', verified: false, note: 'در حال راستی‌آزمایی' },
  { id: 'g9', cat: 'women', name: 'مهدکودک مقرون‌به‌صرفه', area: 'منطقه ۱۷', phone: '۰۲۱-۰۰۰۰۰۰۰۹', hours: 'شنبه تا چهارشنبه ۷-۱۶', verified: true },
];

export const faqs: { q: string; a: string }[] = [
  { q: 'برای تمدید گذرنامه چه مدارکی لازم است؟', a: 'گذرنامه‌ی قبلی، کارت اقامت معتبر، دو قطعه عکس و رسید پرداخت. فهرست کامل هنگام رزرو نوبت نمایش داده می‌شود.' },
  { q: 'آیا عضویت در کاروان برای دریافت خدمات گذرنامه اجباری است؟', a: 'خیر. عضویت کاملاً اختیاری است و ارائه‌ی خدمات گذرنامه هرگز منوط به عضویت، خرید یا دریافت کمک نیست.' },
  { q: 'اطلاعات من چگونه محافظت می‌شود؟', a: 'اطلاعات پرونده‌ی گذرنامه در سیستمی جداگانه نگهداری می‌شود و هیچ ارتباط خودکاری با بخش تجاری ندارد. داده‌ی شخصی شما فروخته نمی‌شود.' },
  { q: 'بن تخفیف را چطور استفاده کنم؟', a: 'بن را از بخش «تخفیف و بن خانوار» دریافت کنید و کد یا QR آن را هنگام خرید در فروشگاه همکار نشان دهید.' },
  { q: 'امتیاز چطور جمع می‌شود؟', a: 'با هر خرید از طریق کیف پول، معرفی دوستان و تکمیل پروفایل خانوار امتیاز می‌گیرید و می‌توانید آن را با بن تخفیف عوض کنید.' },
  { q: 'آیا ثبت‌نام فرزندان در مدرسه از طریق اپ ممکن است؟', a: 'در فاز اول، راهنمای مدارس پذیرنده و مدارک لازم ارائه می‌شود. ثبت‌نام آنلاین در فاز دوم اضافه خواهد شد.' },
];

export const news: { id: string; title: string; date: string; body: string }[] = [
  { id: 'n1', title: 'ساعات کاری باجه‌ی گذرنامه در ایام تعطیل', date: '۱۰ آذر', body: 'باجه‌ها در روزهای پنجشنبه از ساعت ۸ تا ۱۲ پاسخگو هستند.' },
  { id: 'n2', title: 'آغاز طرح بن زمستانی کودک', date: '۸ آذر', body: 'خانوارهای دارای کودک زیر ۵ سال می‌توانند بن لباس زمستانی دریافت کنند.' },
  { id: 'n3', title: 'تغییر مدارک لازم برای تمدید اقامت', date: '۲ آذر', body: 'جزئیات به‌روزشده در بخش راهنمای حقوقی منتشر شد.' },
];

export const passportServices = [
  { id: 'issue', title: 'صدور گذرنامه‌ی جدید', docs: ['تذکره یا مدرک هویتی', 'کارت اقامت معتبر', '۲ قطعه عکس'] },
  { id: 'renew', title: 'تمدید گذرنامه', docs: ['گذرنامه‌ی قبلی', 'کارت اقامت معتبر', '۲ قطعه عکس'] },
  { id: 'split', title: 'تفکیک گذرنامه (فرزندان)', docs: ['گذرنامه‌ی والدین', 'شناسنامه یا تذکره‌ی فرزند', '۲ قطعه عکس فرزند'] },
  { id: 'lost', title: 'گذرنامه‌ی المثنی (مفقودی)', docs: ['گواهی مفقودی', 'کارت اقامت', '۲ قطعه عکس'] },
];

export const timeSlots = ['۰۸:۰۰', '۰۸:۳۰', '۰۹:۰۰', '۰۹:۳۰', '۱۰:۰۰', '۱۰:۳۰', '۱۱:۰۰', '۱۱:۳۰', '۱۲:۰۰'];

export const caseStages = ['ثبت درخواست', 'بررسی مدارک', 'ارسال به سفارت', 'صدور', 'آماده‌ی تحویل'];

export const operators = [
  { id: 'op1', name: 'همراه اول', color: '#3BA9D6' },
  { id: 'op2', name: 'ایرانسل', color: '#F2C200' },
  { id: 'op3', name: 'رایتل', color: '#8E3A8E' },
];

export const topupAmounts = [20000, 50000, 100000, 200000];

export const internetPacks = [
  { id: 'i1', title: '۵ گیگ - ۷ روزه', price: 35000 },
  { id: 'i2', title: '۲۰ گیگ - ۳۰ روزه', price: 120000 },
  { id: 'i3', title: '۵۰ گیگ - ۳۰ روزه', price: 220000 },
];

// Seeded numbers for the management dashboard demo (based on proposal: ~1000 visitors/day, 25% conversion).
export const adminSeed = {
  dailyVisitors: 1040,
  members: 6480,
  familyMembers: 21350,
  monthlyActive: 3920,
  repeatRate: 41,
  partners: 5,
  vouchersIssued: 9120,
  savingsToman: 1_840_000_000,
  jobsPlaced: 86,
  satisfaction: 4.6,
  signupsLast14: [180, 210, 195, 240, 260, 230, 120, 250, 270, 265, 290, 310, 280, 140],
  serviceUsage: [
    { label: 'نوبت گذرنامه', value: 3420 },
    { label: 'بن و تخفیف', value: 2860 },
    { label: 'سیم‌کارت و شارژ', value: 1710 },
    { label: 'راهنمای شهر', value: 1530 },
    { label: 'کاریابی', value: 940 },
  ],
};
