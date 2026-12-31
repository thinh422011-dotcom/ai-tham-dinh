# Hướng dẫn phát hành Mini App WAIT-10 (Máy tính + Android APK + iPhone)

Tài liệu này hướng dẫn từng bước để đưa dự án WAIT-10 lên mạng và phát hành **Mini App** cho cả **Máy tính (Windows/macOS)**, **Android (PWA & file `.APK`)** và **iPhone/iPad (iOS)** mà **không cần đưa lên CH Play hay App Store**.

---

## 1. Cấu trúc mới đã bổ sung cho Mini App

| Thành phần | Vai trò |
|---|---|
| `manifest.webmanifest` | Khai báo tên app, màu chủ đạo, chế độ toàn màn hình (`standalone`), icon và lối tắt nhanh (WAIT-10, AI, Mini Game). |
| `sw.js` | Service Worker giúp lưu bộ nhớ đệm (cache) để dùng được **khi mất mạng (Offline)** cho giao diện, tài liệu, đồng hồ WAIT-10 và Mini Game. |
| `static/icons/` | Bộ icon WAIT-10 đầy đủ kích thước (`icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `favicon.svg`). |
| `main.py` | Đã bổ sung route phục vụ `/manifest.webmanifest`, `/sw.js`, `/favicon.svg` và thư mục `/static`. |
| `index.html` | Đã nâng cấp thanh điều hướng dưới đáy (Bottom Navigation Bar) trên điện thoại, hỗ trợ tràn viền safe-area, thanh báo Offline và popup **"Tải Mini App"**. |
| `android-app/` | Dự án Android thuần (Kotlin + WebViewAssetLoader) đóng gói trực tiếp WAIT-10 thành file `.APK` siêu nhẹ (~3–4 MB), hỗ trợ chọn ảnh bước I-1, xuất file CSV, nút Back vật lý và không mất trạng thái khi xoay màn hình. |
| `.github/workflows/build-apk.yml` | Quy trình **GitHub Actions** tự động đồng bộ `index.html` và build ra file `WAIT10-miniapp.apk` miễn phí trên đám mây (không cần cài Android Studio trên máy). |

---

## 2. Cách xuất file `WAIT10-miniapp.apk` tự động qua GitHub Actions

Bạn không cần cài Node.js hay Android Studio trên máy tính:

1. **Đẩy toàn bộ thư mục dự án `ai-tham-dinh-main` lên GitHub** (tạo một repository mới hoặc đẩy vào repository hiện có của dự án).
2. Trên trang GitHub repository của bạn, bấm vào tab **Actions**.
3. Chọn workflow **Build WAIT-10 Mini App (APK)** ở cột bên trái.
   - Mỗi lần bạn `push` code mới lên nhánh `main` (hoặc `master`), GitHub sẽ tự động chạy build (~2 phút).
   - Hoặc bạn bấm nút **Run workflow** → giữ chọn **Tự động phát hành bản tải mới nhất (GitHub Release)** → bấm **Run workflow**.
4. **Lấy file `.APK`**:
   - **Cách A (Tải từ Artifacts)**: Bấm vào lượt chạy màu xanh vừa xong → cuộn xuống mục **Artifacts** → tải `WAIT10-miniapp-apk` và giải nén lấy file `WAIT10-miniapp.apk`.
   - **Cách B (Link tải trực tiếp vĩnh viễn từ Releases)**: Vào mục **Releases** ở cột phải trang chủ repo → bạn sẽ thấy file `WAIT10-miniapp.apk`. Đường link tải thẳng luôn cố định là:
     ```text
     https://github.com/<TÊN-GITHUB-CỦA-BẠN>/<TÊN-REPO>/releases/latest/download/WAIT10-miniapp.apk
     ```

### Gắn link tải `.APK` vào ngay trong giao diện web
1. Mở file `index.html`, tìm dòng:
   ```js
   const APK_DOWNLOAD_URL = '';
   ```
2. Dán đường link tải trực tiếp từ GitHub Releases ở bước trên vào giữa cặp dấu nháy đơn, ví dụ:
   ```js
   const APK_DOWNLOAD_URL = 'https://github.com/ten-cua-ban/wait10/releases/latest/download/WAIT10-miniapp.apk';
   ```
3. Lưu lại và đẩy lên GitHub để Render tự cập nhật. Từ lúc đó, người dùng Android bấm **⬇ Tải App** trên web sẽ thấy ngay nút **📦 Tải WAIT-10 (.APK)**.

---

## 3. Cập nhật web trên Render (để bật PWA 1 chạm)

Render giữ nguyên hoàn toàn cấu hình cũ, không cần đổi lệnh build/start:
- **Build command**: `pip install -r requirements.txt`
- **Start command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
- **Environment**: `GEMINI_API_KEY` (bắt buộc), `GEMINI_MODEL` (tùy chọn).

Sau khi Render triển khai xong (có HTTPS mặc định), tính năng **PWA (cài 1 chạm)** và **Offline** sẽ tự động kích hoạt!

---

## 4. Hướng dẫn cài đặt cho người dùng cuối

### Trên Máy tính (Windows / macOS)
1. Mở địa chỉ web WAIT-10 (`https://ai-tham-dinh.onrender.com`) bằng **Chrome** hoặc **Microsoft Edge**.
2. Bấm nút **⬇ Tải Mini App** ở góc dưới bên trái (hoặc biểu tượng cài đặt ở góc phải thanh địa chỉ) → bấm **Cài đặt**.
3. Biểu tượng **WAIT-10** sẽ xuất hiện trên Desktop / Start Menu và mở thành cửa sổ ứng dụng riêng gọn đẹp.

### Trên Điện thoại Android
- **Cách 1 (Không cần tải file — tự cập nhật)**: Mở web bằng Chrome → bấm **⬇ Tải App** ở góc trên bên phải → chọn **Cài đặt ngay**.
- **Cách 2 (Cài bằng file `.APK`)**: Tải file `WAIT10-miniapp.apk` → mở file → nếu máy hỏi thì bật **Cho phép cài đặt từ nguồn này** → bấm **Cài đặt**.

### Trên iPhone / iPad (iOS)
1. Mở web WAIT-10 bằng trình duyệt **Safari**.
2. Bấm nút **Chia sẻ** (biểu tượng mũi tên đi lên) ở thanh dưới cùng.
3. Chọn **Thêm vào Màn hình chính (Add to Home Screen)** → bấm **Thêm**.

---

## 5. Lưu ý khi bạn muốn cập nhật nội dung sau này
- Bạn **chỉ cần sửa duy nhất file `index.html`** ở thư mục gốc.
- Khi đẩy lên GitHub:
  - **Render** tự cập nhật bản web + các máy đã cài PWA.
  - **GitHub Actions** tự động sao chép `index.html` mới nhất vào `android-app` và build lại file `WAIT10-miniapp.apk` đồng bộ hoàn toàn!
