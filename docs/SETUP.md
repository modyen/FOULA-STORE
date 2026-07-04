# دليل التثبيت والإعداد

## المتطلبات
- Node.js 14.0.0 أو أحدث
- npm 6.0.0 أو أحدث
- MongoDB (اختياري)

## خطوات الإعداد

### 1. استنساخ المستودع
```bash
git clone https://github.com/modyen/FOULA-STORE.git
cd FOULA-STORE
```

### 2. تثبيت المتطلبات
```bash
npm install
```

### 3. إعداد ملف البيئة
```bash
cp .env.example .env
```

ثم قم بتعديل ملف `.env` بالقيم المناسبة:
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/foula-store
```

### 4. تشغيل الخادم

#### في بيئة التطوير:
```bash
npm run dev
```

#### في بيئة الإنتاج:
```bash
npm start
```

### 5. التحقق من حالة الخادم
افتح المتصفح واذهب إلى:
```
http://localhost:5000/
```

أو استخدم curl:
```bash
curl http://localhost:5000/api/health
```

## المزايا

✅ Express.js - إطار عمل الويب
✅ MongoDB - قاعدة البيانات
✅ JWT - المصادقة الآمنة
✅ CORS - دعم الطلبات من أصول مختلفة
✅ Environment Variables - إدارة البيانات الحساسة
✅ Error Handling - معالجة الأخطاء

## التطوير

### إضافة متغيرات البيئة الجديدة
1. أضفها إلى ملف `.env`
2. استخدمها في الكود: `process.env.VARIABLE_NAME`

### إنشاء routes جديدة
1. أنشئ ملف جديد في `src/routes/`
2. أضفه إلى `server.js`

### إنشاء models جديدة
1. أنشئ ملف جديد في `src/models/`
2. حدد schema و export model

## استكشاف الأخطاء

### الخادم لا يبدأ
- تحقق من أن المنفذ (port) غير مستخدم
- تأكد من تثبيت جميع المتطلبات

### MongoDB لا يتصل
- تأكد من أن MongoDB قيد التشغيل
- تحقق من MONGODB_URI في ملف .env

## المساهمة
نرحب بالمساهمات! يرجى:
1. Fork المستودع
2. إنشاء فرع جديد
3. إجراء التغييرات
4. فتح Pull Request
