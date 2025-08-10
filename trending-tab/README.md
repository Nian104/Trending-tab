# YouTube Trending Replacement (Dark Mode) - Ready to Deploy

## Mục đích
Trang này mô phỏng **tab Thịnh Hành** cũ của YouTube (mọi thể loại) với giao diện nền tối, cập nhật mỗi 15 phút.
Bao gồm:
- Phần Video thịnh hành (trên)
- Phần Nhạc thịnh hành (dưới)
- Nút "Mở trên YouTube" cho từng video
- Serverless API proxy để giữ `YT_API_KEY` an toàn

## File chính
- `api/trending.js` - serverless function (Vercel) gọi YouTube Data API và trả về items (cached)
- `src/App.jsx`, `src/TrendingList.jsx`, `src/index.jsx` - frontend React (Vite)
- `vercel.json` - cấu hình deploy

## Hướng dẫn nhanh (Deploy to Vercel)
1. Tạo API key YouTube Data API v3:
   - Vào Google Cloud Console -> Tạo project -> Bật "YouTube Data API v3" -> Credentials -> API key.
2. Tải source code (zip) và đẩy lên GitHub, hoặc upload trực tiếp khi import vào Vercel.
3. Trên Vercel: Import Project từ GitHub hoặc upload zip.
4. Trong phần Environment Variables, thêm:
   - `YT_API_KEY` = <API_KEY_BẠN_LẤY>
5. Deploy. Site sẽ chạy sau ~1–3 phút.

## Lưu ý
- 15 phút caching được xử lý đơn giản bằng bộ nhớ tạm trong function (Vercel serverless may cold-start; for production consider Redis or scheduled builds).
- Nếu muốn, bạn có thể đổi `regionCode` mặc định từ 'VN' sang 'US' trong `api/trending.js`.

