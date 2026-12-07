# BLOX KING — official starter

Đây là bộ mã nguồn khởi đầu cho website BLOX KING: Next.js + Supabase Auth + PostgreSQL.
Nó **không phải bản đã triển khai online** và chưa có thanh toán thật.

## 1. Chuẩn bị
- Tạo project Supabase.
- Trong Supabase → SQL Editor, chạy toàn bộ `supabase/schema.sql`.
- Sao chép `.env.example` thành `.env.local`, điền Project URL và anon/public key.
- Không bao giờ đưa `service_role` key vào biến `NEXT_PUBLIC_*` hoặc mã chạy trên trình duyệt.

## 2. Chạy thử trên máy
```bash
npm install
npm run dev
```
Mở http://localhost:3000

## 3. Đưa lên Vercel
- Đẩy thư mục này lên một GitHub repository.
- Import repository trong Vercel.
- Thêm `NEXT_PUBLIC_SUPABASE_URL` và `NEXT_PUBLIC_SUPABASE_ANON_KEY` vào Environment Variables.
- Deploy.

## 4. Thiết lập OWNER
- Đăng ký tài khoản bằng email của chủ shop.
- Vào Supabase → SQL Editor.
- Mở đoạn UPDATE ở cuối `supabase/schema.sql`, thay OWNER_EMAIL bằng email của bạn rồi chạy.
- Không cho người khác quyền OWNER. Chỉ triển khai luồng cấp ADMIN/STAFF ở backend có kiểm tra vai trò.

## Những phần còn cần hoàn thiện trước khi mở bán
- Backend/API tạo đơn hàng và kiểm tra quyền quản trị phía server.
- Trang quản trị, quản lý đơn và quy trình phân quyền an toàn.
- Tích hợp cổng thanh toán hợp pháp; hiện tại không thu thập mã thẻ cào, OTP, mật khẩu Roblox hay thông tin ngân hàng.
- Điều khoản, chính sách hoàn tiền, thông tin liên hệ và kiểm tra quy định nền tảng/game.
- Kiểm thử bảo mật/RLS trước khi nhận khách.

Đơn hàng/dữ liệu thật không nên được xử lý chỉ bằng giao diện trình duyệt.
