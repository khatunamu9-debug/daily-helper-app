দৈনন্দিন সহায়ক — Offline PWA সংস্করণ

এই অ্যাপে আছে:
- ক্যালকুলেটর
- নোটপ্যাড (নোট এই ডিভাইসের এই ব্রাউজারে localStorage-এ থাকে)
- দৈর্ঘ্য, ওজন ও তাপমাত্রা কনভার্টার
- PWA ও Service Worker-এর মাধ্যমে অফলাইন অ্যাপ ফাইল ক্যাশ

GitHub Pages-এ প্রকাশ:
1. ZIP Extract করুন।
2. সব ফাইল (index.html, style.css, script.js, manifest.webmanifest, service-worker.js, icon.svg, README.txt) GitHub repository-র root-এ আপলোড করুন।
3. Commit changes করুন।
4. Settings > Pages > Deploy from a branch নির্বাচন করুন।
5. Branch main এবং folder /(root) দিয়ে Save করুন।
6. HTTPS-এ প্রকাশিত লিংকটি মোবাইল Chrome-এ খুলুন।
7. প্রথমবার ইন্টারনেট থাকা অবস্থায় অ্যাপটি পুরো লোড হতে দিন। তারপর অন্তত একবার আবার খুলে ক্যাশ তৈরি হতে দিন।
8. Chrome মেনু থেকে "Install app" বা "Add to Home screen" নির্বাচন করুন।

অফলাইন ব্যবহারের নোট:
- Service Worker সাধারণত HTTPS বা localhost-এ কাজ করে; GitHub Pages HTTPS দেয়।
- প্রথমবার ডাউনলোড/লোড করার সময় ইন্টারনেট দরকার।
- Google Fonts অফলাইনে নাও আসতে পারে; সেক্ষেত্রে ডিভাইসের fallback font ব্যবহৃত হবে।
- নোট শুধু একই ডিভাইস ও একই ব্রাউজারের localStorage-এ থাকে। Browser data মুছলে নোট হারাতে পারে।
- এটি PWA ওয়েব অ্যাপ; Android APK নয়।
