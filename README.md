# براعم — لوحة الإدارة / Baraem admin

لوحة إدارة محتوى تطبيق براعم: المراحل والفئات ونصوص البطاقات والوسائط، وكمان عدّادات الحسابات المسجلة.

Admin panel for the Baraem app: stages, categories, card text, media, and counts for the accounts that signed up.

- Live: https://refaq-admin.pages.dev
- API: https://refaq-api.meebrain3.workers.dev (نفس الـ Worker بتاع التطبيق)

## إيه اللي بتعمله / What it does

- **المحتوى**: بتعرض المراحل الست وكل فئة جوّاها، تضيف فئة جديدة، تمسح فئة، وتعدّل نصوص البطاقة
  (النص الأساسي، جمل تقولها، إيه اللي ما تعملهوش) وترتيب الفئة.
- **الوسائط**: ترفع صورة أو فيديو للفئة، الصورة بتروح Cloudinary عن طريق الـ signed upload بتاع الـ Worker،
  والرابط بيرجع ويتخزن في D1 في جدول `media` وبيتربط بالفئة في `categories.media_id` — فالتطبيق بيقراه فورًا.
- **الحسابات**: قائمة اللي سجلوا، وعدّادات بس (عدد الأطفال وعدد الملاحظات). مفيش أي نصوص أو بيانات أطفال.

## مين يقدر يدخل / Who can sign in

الدخول بجوجل، وبعد كده الـ Worker بيتأكد إن الـ Google sub موجود في جدول `admins` في D1. اللي مش في الجدول
بيشوف رسالة إنه مش من الإدارة ومش بيوصله أي محتوى. أول أدمن هو حساب المالك:

```sql
INSERT INTO admins (sub, email, note, created_at)
VALUES ('109808072912910605279', 'meebrain3@gmail.com', 'first admin (owner)', datetime('now'));
```

عشان تضيف أدمن تاني، هات الـ sub بتاعه من جدول `users` وضيفه في `admins`:
`wrangler d1 execute refaq-content --remote --command "INSERT INTO admins ..."` أو من الـ D1 REST API.

Sign-in is Google, then the Worker checks the Google sub against the `admins` table in D1. Anyone else gets a
"not an admin" screen and no data. Add an admin by inserting their sub from `users` into `admins`.

## المسارات / Endpoints used

| Method | Path | Note |
| --- | --- | --- |
| GET | `/api/admin/me` | هل الحساب أدمن + بياناته |
| GET | `/api/admin/overview` | المراحل والفئات والإجماليات |
| GET | `/api/admin/categories/:id` | فئة كاملة + البطاقة + الميديا |
| POST | `/api/admin/categories` | إضافة فئة |
| PATCH | `/api/admin/categories/:id` | تعديل الاسم/الترتيب/النصوص/الميديا |
| DELETE | `/api/admin/categories/:id` | حذف فئة |
| GET | `/api/admin/accounts` | الحسابات + عدّادات فقط |
| POST | `/api/media` | رفع ميديا (multipart, `category_id`) |

كل مسارات `/api/admin/*` بتحتاج `Authorization: Bearer <session>` لحساب موجود في `admins`.

## التشغيل / Running it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
```

مفيش أي أسرار في المستودع: الواجهة بتعرف عنوان الـ API بس، وكل الأسرار (جوجل، نيون، كلاوديناري، مفتاح الجلسة)
بتاعة الـ Worker. The repo holds no secrets: the UI only knows the API origin; every credential lives in the
Worker's secrets.

## اللغتين / Languages

عربي وإنجليزي، زرار اللغة في الهيدر، والاختيار بيتحفظ في المتصفح. Arabic and English with a header toggle,
saved per browser.
