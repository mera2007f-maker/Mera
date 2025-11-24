// server.js

// 1. استدعاء مكتبة Express
const express = require('express');

// 2. إنشاء تطبيق Express
const app = express();

// 3. تحديد المنفذ (Port) الذي سيعمل عليه الخادم (سنستخدم 5000 كمثال)
const PORT = process.env.PORT || 5000;

// 4. استخدام middleware للسماح بتحليل بيانات JSON المرسلة في الطلبات
app.use(express.json());

// 5. نقطة نهاية (Endpoint) أساسية للاختبار
app.get('/', (req, res) => {
    res.send('✅ خادم AI Flippa Clone يعمل بنجاح! جاهز للربط بقاعدة البيانات.');
    });

    // 6. تشغيل الخادم
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
            console.log(`للاختبار، افتح: http://localhost:${PORT}`);
            });
            