# FOULA-STORE API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
جميع الطلبات المحمية تتطلب JWT Token في Header
```
Authorization: Bearer <token>
```

## Endpoints

### Products
- `GET /products` - الحصول على جميع المنتجات
- `GET /products/:id` - الحصول على منتج معين
- `POST /products` - إنشاء منتج جديد (Admin only)
- `PUT /products/:id` - تحديث منتج (Admin only)
- `DELETE /products/:id` - حذف منتج (Admin only)

### Authentication
- `POST /auth/register` - التسجيل
- `POST /auth/login` - تسجيل الدخول
- `POST /auth/logout` - تسجيل الخروج

### Users
- `GET /users/profile` - الحصول على بيانات المستخدم
- `PUT /users/profile` - تحديث بيانات المستخدم

### Orders
- `GET /orders` - الحصول على طلبياتي
- `POST /orders` - إنشاء طلب جديد
- `GET /orders/:id` - الحصول على تفاصيل الطلب
- `PUT /orders/:id` - تحديث حالة الطلب (Admin only)
- `DELETE /orders/:id` - إلغاء الطلب

## Response Format
```json
{
  "status": "success",
  "message": "Request message",
  "data": {}
}
```
