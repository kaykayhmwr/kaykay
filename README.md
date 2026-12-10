# NGUYEN HO VINH HIEN — Portfolio V3

React + TypeScript + Vite, CSS thuần. Node.js 22 recommended.

## Run
Extract ZIP, open portfolio/ in VS Code, then run:

```sh
npm install
npm run dev
```
Open the URL printed by Vite (usually http://localhost:5173).
Build: `npm run build`. Preview: `npm run preview`.

## Nội dung
- Story 01: ảnh, họ tên, liên hệ, mục tiêu, học vấn, kinh nghiệm, kỹ năng, chứng chỉ.
- Story 02: 3 dự án học thuật theo CV. Không tự thêm dự án hoặc link demo chưa cung cấp.
- Nội dung dài cuộn dọc; nhấn thanh story, khoảng trắng hai bên, phím mũi tên hoặc vuốt ngang để đổi story. Không reload.
- ENG/VIE cập nhật React state, lưu lựa chọn vào localStorage, giữ story hiện tại.
- src/locales/en.ts và vi.ts: nội dung theo hai CV; sửa riêng từng bản.
- src/content.ts: liên hệ và link chứng chỉ từ CV. Lưu ý đây là thông tin công khai khi deploy; xóa nếu không muốn công khai.

## Typography
src/style.css: h1 tên, h2 địa điểm, h3 tiêu đề, .h4 đoạn văn (thẻ p), ba heading căn giữa, .h4 căn đều, dòng cuối căn trái. Font1 Helvetica Regular; font2 HelveticaNeue-CondensedBold; font3 Helvetica Medium. Đặt font có bản quyền của bạn vào public/fonts theo README.txt. Hiện chưa có font gốc, dùng fallback. Nếu deploy dưới subpath, sửa URL font theo base path của host.

## Intro
src/Intro.tsx: introConfig chứa nickname, name, portrait, durations (ms) và counterStart/End. Sáu cảnh, tổng 2020 ms. Bộ đếm định dạng 8 chữ số; chạy từ 00:00:09:59 đến 99:99:99:99. Không có nút skip. Nếu thiết bị bật reduced motion, intro không chạy. src/intro.css: màu, noise, outline-name (font3, chữ trong suốt, viền trắng), reveal-photo/tint. Ảnh hiện lấy trực tiếp từ CV, có thể thay riêng bằng cách thêm intro-portrait.jpg rồi sửa portrait trong introConfig. Ảnh chính public/images/portrait.jpg.

## Kiểm tra
Không cài được npm dependencies trong môi trường tạo ZIP vì DNS/npm registry không truy cập được; chưa xác nhận build hoặc chạy trình duyệt. Không chứa node_modules. 
