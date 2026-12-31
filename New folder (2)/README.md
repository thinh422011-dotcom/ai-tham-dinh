# WAIT-10

**Nghiên cứu tác động của video ngắn đến hành vi mua bốc đồng ở học sinh trung học phổ thông và giải pháp can thiệp số WAIT-10 tích hợp trợ lý AI**

Lĩnh vực: Khoa học xã hội và hành vi · Sơn La, 2026
Học sinh: Trương Lê Hải Minh (11 Anh 2), Bùi Đức Thịnh (11 Toán 2)
Giáo viên hướng dẫn: Nguyễn Cao Dư

## Thành phần

| File / Thư mục | Vai trò |
|---|---|
| `index.html` | Toàn bộ giao diện Mini App: Tổng quan, Phương pháp, WAIT-10, AI phân tích, Mini Game, thanh điều hướng mobile & popup tải app |
| `main.py` | Máy chủ FastAPI: phục vụ Mini App (PWA), icon tĩnh và gọi trợ lý AI Gemini (`/api/analyze`, `/api/nudge`, `/health`) |
| `manifest.webmanifest`, `sw.js`, `static/icons/` | Thành phần PWA giúp cài 1 chạm trên máy tính/điện thoại và dùng được khi mất mạng (Offline) |
| `android-app/`, `.github/workflows/build-apk.yml` | Gói Android thuần và quy trình GitHub Actions tự động xuất file `WAIT10-miniapp.apk` |
| `HUONG_DAN_MINI_APP.md` | Hướng dẫn chi tiết cách xuất file `.APK` trên GitHub và cài Mini App trên PC, Android, iOS |
| `requirements.txt` | Thư viện Python cần cài |
| `.gitignore` | Không đưa file `.env` (chứa khóa API) và tệp build tạm lên GitHub |

## Chạy thử trên máy

```bash
pip install -r requirements.txt
export GEMINI_API_KEY="khóa-của-bạn"      # Windows: set GEMINI_API_KEY=khóa-của-bạn
uvicorn main:app --reload
```

Mở http://127.0.0.1:8000

## Đưa lên Render

- Build command: `pip install -r requirements.txt`
- Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
- Mục **Environment**: thêm biến `GEMINI_API_KEY` (bắt buộc), `GEMINI_MODEL` (không bắt buộc).

## Lưu ý an toàn

- Khóa API chỉ đặt trong biến môi trường của máy chủ, **không** ghi vào `index.html` hay đưa lên GitHub.
- Thông tin từ trợ lý AI chỉ là gợi ý để suy nghĩ, có thể sai. Website không bán hàng và không nhận tiền từ người bán nào.
- Dữ liệu lượt dùng chỉ lưu ẩn danh trên máy người dùng.
