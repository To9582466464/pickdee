# PickDee Admin — Phase 3

## สิ่งที่เพิ่ม
- หน้าเข้าสู่ระบบ `/admin` และหน้า Dashboard
- จัดการสินค้า (เพิ่ม/แก้ไข/ลบ, ราคา, รูปภาพ HTTPS, หมวดหมู่, สถานะเผยแพร่, ลิงก์ Affiliate)
- จัดการหมวดหมู่ (เพิ่ม/แก้ไข/ลบ)
- จัดการบทความ (เพิ่ม/แก้ไข/ลบ, ฉบับร่าง/เผยแพร่)
- API หลังบ้านต้องผ่านการยืนยันตัวตนทุกครั้ง

## เตรียมระบบก่อนใช้งาน
1. ตั้งค่า `DATABASE_URL` และรัน `npm run db:migrate` เพื่อสร้างตารางตาม Phase 1
2. ตั้งค่า `ADMIN_SESSION_SECRET` เป็นค่าสุ่มที่มีความยาวอย่างน้อย 32 ตัวอักษร (แนะนำ 64 ตัวอักษร) ห้ามใช้ค่าตัวอย่างใน `.env.example`
3. ตั้งค่า `ADMIN_EMAIL`, `ADMIN_PASSWORD` (อย่างน้อย 12 ตัวอักษร) และ `ADMIN_DISPLAY_NAME` ใน Environment Variables ของเครื่องที่รันระบบ
4. รัน `npm run admin:create` เพื่อสร้าง/รีเซ็ตรหัสผ่านบัญชีผู้ดูแลตามอีเมลที่ระบุ
5. ลบ `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_DISPLAY_NAME` ออกจาก Environment Variables หลังสร้างบัญชีแล้ว
6. รัน `npm start` แล้วเปิด `/admin`

> คำสั่ง `admin:create` จะสร้างบัญชี role=admin หรือรีเซ็ตบัญชีอีเมลเดิมให้เป็น admin หากรันซ้ำ จึงควรตั้งค่ารหัสผ่านชั่วคราวที่แข็งแรงและเก็บเป็นความลับ

## ความปลอดภัย
- รหัสผ่านเก็บด้วย scrypt + salt แบบสุ่ม โดยใช้ Node.js crypto ไม่เก็บรหัสผ่านดิบ
- Session token ลงลายเซ็น HMAC-SHA256, อายุ 8 ชั่วโมง, HttpOnly, SameSite=Strict และเปิด Secure cookie เมื่อ `NODE_ENV=production`
- ตรวจสอบสถานะผู้ใช้จากฐานข้อมูลทุก request และยกเลิก session เมื่อบัญชีถูกปิดใช้งานหรือมีการเปลี่ยนรหัสผ่าน/ข้อมูลบัญชี
- จำกัดการลองเข้าสู่ระบบ 8 ครั้งต่อ 15 นาทีต่อ IP
- ตรวจ Origin สำหรับคำขอที่ส่งข้อมูล และใช้ parameterized SQL queries
- URL รูปภาพและ Affiliate ต้องเป็น HTTPS
- ควรใช้งานผ่าน HTTPS ใน production และตั้ง `TRUST_PROXY=true` เฉพาะเมื่ออยู่หลัง trusted reverse proxy เช่น Render

## ข้อจำกัดที่ยังเหลือ
- ยังไม่มีระบบอัปโหลดไฟล์รูปภาพ ต้องใช้ URL รูปภาพ HTTPS จากแหล่งที่ได้รับอนุญาต
- ยังไม่มีระบบลืมรหัสผ่าน/เปลี่ยนรหัสผ่านในหน้า Admin ให้ใช้ขั้นตอน `admin:create` โดยผู้ดูแลระบบ
- การจัดการผู้ใช้และกำหนดสิทธิ์แยกละเอียด ยังไม่อยู่ใน Phase 3
- การลบสินค้าเป็นการลบถาวร และข้อมูล click_logs ที่อ้างอิงสินค้านั้นจะถูกลบตาม foreign key cascade
- การจัดการบทความรองรับเนื้อหาแบบข้อความธรรมดา ไม่แสดงผล HTML จากผู้ใช้

## API หลังบ้าน
- `POST /api/admin/auth/login`
- `POST /api/admin/auth/logout`
- `GET /api/admin/auth/me`
- `GET /api/admin/dashboard`
- `GET|POST /api/admin/products`, `PUT|DELETE /api/admin/products/:id`
- `GET|POST /api/admin/categories`, `PUT|DELETE /api/admin/categories/:id`
- `GET|POST /api/admin/articles`, `PUT|DELETE /api/admin/articles/:id`
