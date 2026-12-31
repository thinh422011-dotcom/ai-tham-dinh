# Bộ nhận diện thương hiệu WAIT-10 — Phong cách UNBOUND

Tài liệu quy chuẩn màu sắc, typography và biểu tượng đồng bộ giữa **Website bản mới (`skin-unbound`)**, **Mini App PWA (PC / iOS / Android)** và **Ứng dụng Android (.APK)**.

---

## 1. Phong cách & Ngôn ngữ thị giác ("UNBOUND")
- **Phong cách**: **Comic / Graffiti / Neobrutalism** đậm năng lượng học sinh THPT — tạo sức hút thị giác mạnh nhưng vẫn rõ ràng, có cấu trúc.
- **Đặc trưng hình ảnh cốt lõi**:
  - **Nền Navy chấm bi Halftone** (`#161B45` → `#27327F` + lưới chấm xanh periwinkle `rgba(122,146,236,0.38)`).
  - **Tờ giấy kem dán nổi** (`#F6F2E4` / `#FFFDF5`), viền đen mực dày (`2.5px–3px solid #0A0C1C`) và **đổ bóng cứng không mờ** (`5px 5px 0 #0A0C1C` hoặc `#F0D36A`).
  - **Tia sét vàng (`#F0D36A`)** đổ bóng đen — dấu ấn năng lượng ở tiêu đề trang, cổng ĐÍCH Mini Game và ngay trên App Icon.
  - **Khung điều hướng đen – vàng**: Sidebar, Topbar và Bottom Navigation Bar dùng nền đen mực `#0A0C1C`, viền nhấn vàng dày `3px–4px solid #F0D36A`, tab đang chọn nghiêng `skewX(-5deg)` nền vàng chữ đen đổ bóng xanh `#B9CAFF`.
- **Typography**:
  - **Display / Tiêu đề / Số lớn**: `Anton` (fallback `Impact`) — nét đứng dày, đậm chất poster (đã được Service Worker cache để hiển thị cả khi Offline).
  - **Nội dung**: `Be Vietnam Pro` — hiện đại, hỗ trợ dấu tiếng Việt cực nét.

---

## 2. Bảng màu chuẩn UNBOUND (Design Tokens)

### A. Màu nền, viền & điểm nhấn
| Vai trò | Biến CSS | Mã màu HEX | Ứng dụng |
|---|---|---|---|
| **Nền Navy sâu** | `--navy` / `--bg` | `#161B45` | Nền trang halftone, nền App Icon, Splash Screen Android |
| **Đen mực (Ink)** | `--black` / `--ink` | `#0A0C1C` | Sidebar, Topbar, Bottom Nav, Status Bar, viền dày & bóng cứng |
| **Vàng tia sét (Gold)** | `--gold` | `#F0D36A` | Tia sét, nút chính, tab đang chọn, viền nhấn & huy hiệu `10:00` |
| **Xanh oải hương (Peri)** | `--peri` | `#B9CAFF` | Tên WAIT-10, tiêu đề poster viền đen, bóng cứng tab active |
| **Giấy kem (Paper)** | `--paper` / `--surface` | `#F6F2E4` | Khung nội dung chính, modal, thẻ giấy dán (`#FFFDF5`) |
| **Đỏ cam nhấn** | `--accent` | `#D63B12` | Đồng hồ 10 phút đang chạy, thanh tiến độ khảo sát |

### B. Bộ 4 màu chữ cái `W – A – I – T` bản UNBOUND
| Chữ cái | Biến CSS | Mã màu HEX | Ghi chú tạo hình |
|---|---|---|---|
| **W · Wait** | `--c-w` | `#2D44C8` | Xanh cobalt — viền đen `#0A0C1C`, đổ bóng vàng cứng `#F0D36A` |
| **A · Ask** | `--c-a` | `#C9570A` | Cam đất cháy — viền đen `#0A0C1C`, đổ bóng vàng cứng `#F0D36A` |
| **I · Identify** | `--c-i` | `#D1281F` | Đỏ rực cảnh báo — viền đen `#0A0C1C`, đổ bóng vàng cứng `#F0D36A` |
| **T · Think** | `--c-t` | `#8C6D00` | Vàng đồng ochre — viền đen `#0A0C1C`, đổ bóng vàng cứng `#F0D36A` |

---

## 3. Tài nguyên đã đồng bộ
- **App Icons UNBOUND**: `static/icons/icon-512.png`, `icon-192.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `favicon.svg` + đủ 5 mật độ Android `mipmap-*`.
- **Android Adaptive Icon & Splash**: nền gradient Navy (`#27327F` → `#161B45` → `#0D1030`), Dark Status Bar `#0A0C1C` liền mạch tuyệt đối với `.topbar` và `.bottomnav`.
- **Bảng trình bày bộ nhận diện**: `static/brand/wait10-brand-board.png`.
