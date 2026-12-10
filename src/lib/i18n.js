// نصوص اللوحة بالعربي والإنجليزي، والاختيار بيتحفظ في المتصفح
import { useEffect, useState } from 'react'

const DICT = {
  ar: {
    'app.title': 'لوحة إدارة براعم',
    'app.subtitle': 'محتوى التطبيق العام: المراحل والفئات والبطاقات والوسائط.',
    'nav.content': 'المحتوى',
    'nav.accounts': 'الحسابات',
    'lang.switch': 'English',
    'signin.title': 'لوحة الإدارة',
    'signin.body': 'الدخول بحساب جوجل مسموح له بالإدارة بس.',
    'signin.button': 'تسجيل الدخول بجوجل',
    'signin.checking': 'بنتأكد من الحساب…',
    'signin.notAdmin': 'الحساب ده مسجل دخول، بس مش من حسابات الإدارة.',
    'common.loading': 'بيحمّل…',
    'common.error': 'حصل خطأ',
    'common.retry': 'جرّب تاني',
    'common.save': 'حفظ',
    'common.saving': 'بيحفظ…',
    'common.saved': 'اتحفظ',
    'common.cancel': 'إلغاء',
    'common.delete': 'حذف',
    'common.deleteConfirm': 'متأكد إنك عايز تحذف الفئة دي؟',
    'common.back': 'رجوع',
    'common.signOut': 'تسجيل الخروج',
    'common.signedInAs': 'مسجل الدخول باسم',
    'dash.stages': 'مراحل',
    'dash.categories': 'فئة',
    'dash.withCards': 'بطاقة جاهزة',
    'dash.withMedia': 'بميديا',
    'dash.accounts': 'حساب',
    'dash.addCategory': 'إضافة فئة',
    'dash.categoryName': 'اسم الفئة',
    'dash.add': 'أضف',
    'dash.noCard': 'بدون نص',
    'dash.cardReady': 'فيها نص',
    'dash.media': 'صورة',
    'dash.empty': 'مفيش فئات في المرحلة دي.',
    'cat.title': 'تعديل الفئة',
    'cat.stage': 'المرحلة',
    'cat.name': 'الاسم',
    'cat.rank': 'الترتيب',
    'cat.cases': 'عدد الحالات',
    'cat.pct': 'النسبة %',
    'cat.normal': 'النص الأساسي (إيه الطبيعي في السن ده)',
    'cat.say': 'جمل تقولها، جملة في كل سطر',
    'cat.avoid': 'إيه اللي ما تعملهوش، سطر لكل حاجة',
    'cat.media': 'الصورة أو الفيديو',
    'cat.upload': 'ارفع صورة أو فيديو',
    'cat.replace': 'استبدل الميديا',
    'cat.removeMedia': 'شيل الميديا',
    'cat.noMedia': 'مفيش ميديا مرفوعة',
    'cat.uploading': 'بيرفع…',
    'cat.mediaStored': 'الميديا اترفعت واتربطت بالفئة، والرابط اتخزن في D1.',
    'accounts.title': 'الحسابات المسجلة',
    'accounts.note': 'عدّادات بس. مفيش أي ملاحظات أو بيانات أطفال بتظهر هنا.',
    'accounts.email': 'البريد',
    'accounts.name': 'الاسم',
    'accounts.schema': 'مساحة نيون',
    'accounts.created': 'تاريخ التسجيل',
    'accounts.lastLogin': 'آخر دخول',
    'accounts.children': 'أطفال',
    'accounts.records': 'ملاحظات',
    'accounts.empty': 'مفيش حسابات لسه.',
    'accounts.count': 'حساب'
  },
  en: {
    'app.title': 'Baraem admin',
    'app.subtitle': 'Public app content: stages, categories, cards and media.',
    'nav.content': 'Content',
    'nav.accounts': 'Accounts',
    'lang.switch': 'العربية',
    'signin.title': 'Admin panel',
    'signin.body': 'Sign in with a Google account that is allowed to administer.',
    'signin.button': 'Sign in with Google',
    'signin.checking': 'Checking the account…',
    'signin.notAdmin': 'This account is signed in but is not on the admin list.',
    'common.loading': 'Loading…',
    'common.error': 'Something went wrong',
    'common.retry': 'Try again',
    'common.save': 'Save',
    'common.saving': 'Saving…',
    'common.saved': 'Saved',
    'common.cancel': 'Cancel',
    'common.delete': 'Delete',
    'common.deleteConfirm': 'Delete this category?',
    'common.back': 'Back',
    'common.signOut': 'Sign out',
    'common.signedInAs': 'Signed in as',
    'dash.stages': 'Stages',
    'dash.categories': 'Categories',
    'dash.withCards': 'With a card',
    'dash.withMedia': 'With media',
    'dash.accounts': 'Accounts',
    'dash.addCategory': 'Add a category',
    'dash.categoryName': 'Category name',
    'dash.add': 'Add',
    'dash.noCard': 'No text yet',
    'dash.cardReady': 'Has text',
    'dash.media': 'Media',
    'dash.empty': 'No categories in this stage yet.',
    'cat.title': 'Edit category',
    'cat.stage': 'Stage',
    'cat.name': 'Name',
    'cat.rank': 'Order',
    'cat.cases': 'Cases',
    'cat.pct': 'Percent %',
    'cat.normal': 'Main text (what is normal at this age)',
    'cat.say': 'Lines to say, one per line',
    'cat.avoid': 'What not to do, one per line',
    'cat.media': 'Image or video',
    'cat.upload': 'Upload an image or video',
    'cat.replace': 'Replace media',
    'cat.removeMedia': 'Remove media',
    'cat.noMedia': 'No media uploaded',
    'cat.uploading': 'Uploading…',
    'cat.mediaStored': 'Media uploaded and linked; the URL is stored in D1.',
    'accounts.title': 'Signed-up accounts',
    'accounts.note': 'Counts only. No notes or child data are shown here.',
    'accounts.email': 'Email',
    'accounts.name': 'Name',
    'accounts.schema': 'Neon space',
    'accounts.created': 'Signed up',
    'accounts.lastLogin': 'Last sign-in',
    'accounts.children': 'Children',
    'accounts.records': 'Records',
    'accounts.empty': 'No accounts yet.',
    'accounts.count': 'accounts'
  }
}

const KEY = 'refaq.admin.lang'

export function getLang() {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'ar' || saved === 'en') return saved
  } catch {
    /* ignore */
  }
  return 'ar'
}

export function useLang() {
  const [lang, setLang] = useState(getLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem(KEY, lang)
    } catch {
      /* ignore */
    }
  }, [lang])

  const t = (key) => (DICT[lang] && DICT[lang][key]) || (DICT.ar[key] || key)
  return { lang, setLang, t }
}
