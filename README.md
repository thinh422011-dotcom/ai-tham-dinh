# WAIT-10

**Nghiên cứu tác động của video ngắn đến hành vi mua bốc đồng ở học sinh trung học phổ thông và giải pháp can thiệp số WAIT-10 tích hợp trợ lý AI**

Lĩnh vực: Khoa học xã hội và hành vi · Sơn La, 2026
Học sinh: Trương Lê Hải Minh (11 Anh 2), Bùi Đức Thịnh (11 Toán 2) – Trường THPT Chuyên Sơn La
Giáo viên hướng dẫn: Nguyễn Cao Dư – Trường THPT Chuyên Sơn La

## Thành phần

| File | Vai trò |
|---|---|
| `index.html` | Toàn bộ website: Tổng quan, Phương pháp, WAIT-10, AI phân tích, Mini Game |
| `main.py` | Máy chủ FastAPI: trả trang web và gọi trợ lý AI Gemini (`/api/analyze`, `/api/nudge`, `/health`) |
| `requirements.txt` | Thư viện Python cần cài |
| `.gitignore` | Không đưa file `.env` (chứa khóa API) lên GitHub |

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
