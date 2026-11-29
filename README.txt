BILIM ONLINE — КОЛЛЕДЖГЕ АРНАЛҒАН БІЛІМ БЕРУ ПЛАТФОРМАСЫ

Іске қосу: архивті шығарып, bilimnation/index.html файлын браузерде ашыңыз.

Беттер:
index.html — басты бет; welcome.html — кіру/тіркелу; profile.html — жеке профиль; courses.html — 1–4 курс каталогы; course1.html–course4.html — жеке курстар; tests.html — тест; contact.html — әкімшілікке пікір қалдыру.

assets/style.css және assets/extra.css — дизайн, адаптивтілік және анимациялар.
assets/script.js және assets/extra.js — сайт логикасы.

ЕСКЕРТУ: тіркелу мен пікірлер localStorage ішінде тек осы браузерде сақталады. Бұл көппайдаланушылық сервер емес. Нақты аккаунттар, әкімші панелі және ортақ пікірлер үшін backend пен деректер қоры қажет. Құпиясөз серверге жіберілмейді және сақталмайды.

ЖАҢА: welcome.html — сайтқа кіру/тіркелу беті. index.html ашылғанда, студент кірмеген болса, осы бетке бағыттайды ("Қонақ ретінде жалғастыру" арқылы өтуге болады).
Аккаунттар (құпиясөз хэші) localStorage ішінде тек осы браузерде сақталады — бұл демо. Нақты қауіпсіздік үшін backend (Firebase/Supabase) қажет.
assets/pro.css және assets/pro.js — прогресс, сертификат, пайдаланушы белгісі.

FIREBASE: assets/firebase-config.js ішіне Firebase Web App мәндерін қойыңыз (apiKey, authDomain, projectId, appId).
Firebase Console → Authentication → Sign-in method: Email/Password және Google қосыңыз; Settings → Authorized domains ішіне сайт доменін қосыңыз.
Firebase file:// арқылы жұмыс істемейді: сайтты localhost, Firebase Hosting, GitHub Pages немесе Netlify арқылы ашыңыз.
БЕЙНЕ/МӘТІН: assets/lessons.js — әр сабаққа v:[...] ішіне YouTube сілтемесін/ID қойыңыз; мәтін мен қосымша сұрақтарды осы файлда өзгертіңіз.
Тіл: курстар, курс беттері, профиль және байланыс беті толық аударылады; сабақ мәтіндері әзірге қазақша.

FIRESTORE: прогресс пен профиль users/{uid} құжатында сақталады (assets/cloud.js). Firebase Console → Firestore Database → Rules ішіне мына ережені қойыңыз:
rules_version = '2';
service cloud.firestore { match /databases/{database}/documents { match /users/{userId} { allow read, write: if request.auth != null && request.auth.uid == userId; } } }
