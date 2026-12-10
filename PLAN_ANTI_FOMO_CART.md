# KẾ HOẠCH DỰ ÁN: SOBERCART (GIỎ HÀNG THÔNG MINH CHỐNG FOMO CHO SINH VIÊN)

> **HƯỚNG DẪN DÀNH CHO AI AGENT (ANTIGRAVITY CLI):**
> Đây là tài liệu đặc tả và lộ trình thực thi duy nhất (Single Source of Truth). Bạn PHẢI tuân thủ quy trình **Quota-Resilient Workflow** ở Mục 1 để đảm bảo dự án có thể tạm dừng bất cứ lúc nào khi hết token/quota và tiếp tục lại chính xác tại điểm dừng mà không phải code lại từ đầu.

---

## 1. QUY TRÌNH THỰC THI CHỐNG MẤT NGỮ CẢNH (QUOTA-RESILIENT PROTOCOL)

Để xử lý giới hạn Token/Quota khi chạy trên Antigravity CLI, Agent phải tuân thủ nghiêm ngặt các quy tắc sau:

1. **Thực thi từng Phase một (Atomic Execution):** Chỉ làm tối đa **1 Phase** hoặc **2-3 Task nhỏ** trong mỗi lượt chạy. Không cố gắng tạo toàn bộ dự án trong một lần trả lời duy nhất.
2. **Cơ chế Checkpoint (Bắt buộc):**
   - Ngay khi hoàn thành một task con (ví dụ: `T1.1`), hãy cập nhật trực tiếp dấu `[ ]` thành `[x]` trong file này (hoặc ghi vào file `PROGRESS.md`).
   - Ghi chú ngắn gọn file nào vừa được tạo/sửa.
3. **Quy trình Khôi phục (Resume Protocol):** Khi người dùng gọi lại sau khi chờ hồi Quota:
   - Bước 1: Đọc lại file `PLAN_ANTI_FOMO_CART.md` này và kiểm tra danh sách file hiện có trong thư mục dự án.
   - Bước 2: Tìm task đầu tiên còn đánh dấu `[ ]`.
   - Bước 3: Tiếp tục code từ đúng task đó. **Tuyệt đối không viết lại** các file của những task đã đánh dấu `[x]` trừ khi cần sửa lỗi biên dịch.
4. **Cổng kiểm duyệt (Verification Gate):** Cuối mỗi Phase, bắt buộc chạy lệnh kiểm tra (ví dụ: `npm run build` hoặc `npx tsc --noEmit`) để đảm bảo không có lỗi trước khi chuyển Phase tiếp theo.

---

## 2. PHÂN TÍCH SẢN PHẨM & GIÁ TRỊ CỐT LÕI

### 2.1. Vấn đề cần giải quyết (Pain Points)
- Sinh viên dễ bị cuốn theo hiệu ứng **FOMO (Fear Of Missing Out)** trên TikTok Shop, Shopee, livestream review (đồ gia dụng mini dễ thương, mỹ phẩm hot trend, quần áo theo mùa).
- Các sàn TMĐT hiện tại chỉ hiển thị *lượt bán* và *đánh giá ngay sau khi nhận hàng* (lúc khách hàng đang hào hứng), không cho biết **tỷ lệ sử dụng thực tế sau 1-3 tháng** (mua về có dùng thật không hay "đắp chiếu").

### 2.2. Giải pháp: **SoberCart (Giỏ Hàng Tỉnh Táo)**
Một ứng dụng web mô phỏng sàn khám phá sản phẩm kết hợp **Giỏ hàng thông minh chống FOMO** dành riêng cho sinh viên:
1. **Khám phá Hot Trend kèm "Góc nhìn Thực tế":** Hiển thị các sản phẩm đang thịnh hành (Đồ gia dụng, Mỹ phẩm, Quần áo, Phụ kiện) nhưng đi kèm 2 chỉ số đối lập:
   - **Độ Hot Trend (Hype Score):** 0 - 100% (Mức độ phủ sóng trên MXH).
   - **Tỷ lệ sử dụng thực tế (Real Usage Rate):** % người mua vẫn còn sử dụng sau 3 tháng.
   - **Tỷ lệ "Đắp chiếu" / Hối hận (Regret Rate):** % người khuyên không nên mua theo trend.
2. **Đánh giá trung thực (Honest Reviews):** Phân tách rõ đánh giá "Mới mua (Hưng phấn)" và đánh giá "Sau 3 tháng sử dụng (Thực tế)".
3. **Cơ chế Giỏ hàng Thông minh (Anti-FOMO Cart):**
   - **Quy đổi chi phí sinh viên:** Tự động quy đổi giá tiền sang *số giờ làm thêm* (mặc định 25.000đ/giờ) và *số bát phở / ly trà sữa* để sinh viên thấy rõ cái giá phải trả.
   - **Cảnh báo FOMO (FOMO Alert):** Cảnh báo đỏ/vàng nếu sản phẩm có `Độ Hot > 80%` nhưng `Tỷ lệ sử dụng < 50%`.
   - **Bộ đếm "Hạ nhiệt" (Cooling-off Timer):** Khi thêm vào giỏ, sản phẩm bị khóa thanh toán trong 24h (có nút *Mô phỏng tua nhanh 24h* để người dùng dễ test demo).
   - **Bài kiểm tra "Tỉnh táo" trước khi chốt đơn:** Hỏi nhanh 3 câu trước khi cho thanh toán (Ví dụ: *"Bạn có món tương tự ở nhà chưa?"*, *"Tuần sau món này hết trend bạn có còn dùng không?"*).
   - **Quỹ Tiết Kiệm Chống FOMO:** Nếu sinh viên quyết định **Xóa khỏi giỏ (Bỏ qua không mua)**, số tiền đó sẽ được cộng vào **"Tổng tiền đã cứu được khỏi FOMO"** để tạo cảm giác thành tựu (Dopamine tích cực).

---

## 3. KIẾN TRÚC KỸ THUẬT (TECH STACK ĐƠN GIẢN & ỔN ĐỊNH)

Chọn stack nhẹ, ít lỗi thư viện, chạy ngay ở local không cần cài đặt Database phức tạp:
- **Framework:** React 18 + Vite + TypeScript.
- **Styling:** Tailwind CSS (giao diện hiện đại, hỗ trợ responsive mobile-first).
- **Icons:** `lucide-react`.
- **State & Storage:** React Context API + `localStorage` (lưu giỏ hàng, ngân sách tháng, lịch sử tiền tiết kiệm được, đánh giá người dùng thêm mới).
- **Dữ liệu:** Mock Data phong phú, thực tế bằng tiếng Việt (nằm trong `src/data/mockProducts.ts`).

### Cấu trúc thư mục mục tiêu
```text
sober-cart/
├── index.html
├── package.json
├── tailwind.config.js
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── types/
│   │   └── index.ts              # Định nghĩa TypeScript interfaces
│   ├── data/
│   │   └── mockProducts.ts       # 12+ sản phẩm hot trend (Gia dụng, Mỹ phẩm, Quần áo...)
│   ├── context/
│   │   └── AppContext.tsx        # Quản lý Cart, Budget, SavedMoney, Reviews (LocalStorage)
│   ├── utils/
│   │   └── format.ts             # Format VND, tính giờ làm thêm, tính mức độ rủi ro FOMO
│   └── components/
│       ├── Navbar.tsx            # Thanh điều hướng + Badge Giỏ hàng + Tiền đã tiết kiệm
│       ├── HeroBanner.tsx        # Giới thiệu ngắn + Thanh tiến độ Ngân sách tháng
│       ├── FilterBar.tsx         # Lọc theo Danh mục, Tìm kiếm, Sắp xếp (Hot nhất / Ít đắp chiếu nhất)
│       ├── ProductCard.tsx       # Thẻ sản phẩm hiển thị Hype vs Usage Rate trực quan
│       ├── ProductDetailModal.tsx# Chi tiết sản phẩm, biểu đồ tỷ lệ dùng & Review sau 3 tháng
│       ├── SmartCartDrawer.tsx   # Giỏ hàng thông minh, đồng hồ hạ nhiệt, quy đổi giờ làm thêm
│       ├── RealityCheckModal.tsx # Hộp thoại 3 câu hỏi tỉnh táo trước khi chốt đơn
│       └── SavingsDashboard.tsx  # Màn hình thống kê tiền đã cứu khỏi FOMO & chỉnh ngân sách
```

---

## 4. THIẾT KẾ DỮ LIỆU (DATA SCHEMA)

```typescript
export type Category = 'all' | 'gia-dung' | 'my-pham' | 'quan-ao' | 'phu-kien';

export interface Review {
  id: string;
  author: string;
  usageDuration: string;       // VD: "Sau 3 tháng", "Sau 6 tháng"
  stillUsing: boolean;         // Còn dùng hay đã vứt xó?
  rating: number;              // 1 - 5
  comment: string;
  isFomoPurchase: boolean;     // Có phải mua vì FOMO không?
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<Category, 'all'>;
  price: number;               // VNĐ
  image: string;               // URL ảnh Unsplash hoặc placeholder chất lượng cao
  trendTag: string;            // VD: "Hot TikTok", "Viral Threads", "Best Seller"
  hypeScore: number;           // Độ hot trend (0 - 100)
  actualUsageRate: number;     // Tỷ lệ vẫn sử dụng sau 3 tháng (0 - 100)
  regretRate: number;          // Tỷ lệ hối hận khi mua (0 - 100)
  avgUsagePerMonth: number;    // Số lần dùng trung bình/tháng (để tính chi phí/lần dùng)
  shortRealityNote: string;    // Lời khuyên thẳng thắn 1 câu
  reviews: Review[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  addedAt: number;             // Timestamp lúc thêm vào giỏ (để đếm ngược 24h)
  cooldownBypassed: boolean;   // Cho phép nút "Tua nhanh 24h (Demo)" mở khóa
}

export interface SavedFomoRecord {
  id: string;
  productName: string;
  amountSaved: number;
  category: Exclude<Category, 'all'>;
  date: string;
}
```

---

## 5. LỘ TRÌNH THỰC THI CHI TIẾT (EXECUTION ROADMAP)

### PHASE 1: Khởi tạo dự án & Cấu hình cơ bản
**Mục tiêu:** Tạo project Vite + React + TypeScript + Tailwind CSS chạy được không lỗi.
- [x] `T1.1`: Khởi tạo dự án Vite React-TS trong thư mục hiện tại (hoặc `sober-cart`), cài đặt `lucide-react`, `tailwindcss`, `postcss`, `autoprefixer`. *(Đã khởi tạo tại `C:\Users\ADMIN\Desktop\WebFomo`)*
- [x] `T1.2`: Cấu hình `tailwind.config.js` và `src/index.css` (dùng font chữ sạch sẽ như Inter/Be Vietnam Pro từ Google Fonts trong `index.html`). *(Đã cấu hình `tailwind.config.js`, `postcss.config.js`, `index.html`, `src/index.css`)*
- [x] `T1.3`: Tạo cấu trúc thư mục rỗng theo Mục 3 (`types`, `data`, `context`, `utils`, `components`). *(Đã tạo các thư mục trong `src/`)*
- [x] **Verification Gate 1:** Chạy `npm run build` thành công. *(Đã build thành công trong 289ms)*

### PHASE 2: Thiết kế Dữ liệu, Mock Data & Quản lý Trạng thái (State)
**Mục tiêu:** Có đầy đủ dữ liệu sản phẩm sinh viên chân thực và bộ quản lý State lưu được vào `localStorage`.
- [x] `T2.1`: Tạo `src/types/index.ts` với đầy đủ các interface ở Mục 4. *(Đã tạo `src/types/index.ts`)*
- [x] `T2.2`: Tạo `src/utils/format.ts` chứa các hàm:
  - `formatVND(amount: number)`
  - `calcPartTimeHours(price: number, hourlyRate: number)` (mặc định 25.000đ/giờ)
  - `getFomoRiskLevel(hype: number, usage: number)`: trả về `'high' | 'medium' | 'safe'` kèm màu sắc và nhãn cảnh báo. *(Đã tạo `src/utils/format.ts`)*
- [x] `T2.3`: Tạo `src/data/mockProducts.ts` gồm **12 sản phẩm** chia đều 4 nhóm: *(Đã tạo `src/data/mockProducts.ts` với 12 sản phẩm và đánh giá thực tế)*
  - *Đồ gia dụng (3 món):* Nồi lẩu điện mini đa năng, Máy ép trái cây cầm tay mini (FOMO cao, dùng ít), Đèn hoàng hôn sống ảo (FOMO cực cao, đắp chiếu nhiều).
  - *Mỹ phẩm (3 món):* Son kem lì màu hot trend TikTok, Máy rửa mặt sóng âm mini (dễ vứt xó), Sữa rửa mặt dịu nhẹ cơ bản (An toàn, tỷ lệ dùng 92%).
  - *Quần áo (3 món):* Áo khoác Bomber Local Brand viral, Quần ống rộng basic (An toàn, tỷ lệ dùng 88%), Giày sneaker độn đế siêu hot (đau chân, tỷ lệ dùng thấp).
  - *Phụ kiện/Khác (3 món):* Tai nghe chụp tai retro decor bàn học, Bình giữ nhiệt 1L trend, Giá đỡ laptop nhôm (Tỷ lệ dùng cao 90%).
  - Mỗi sản phẩm có tối thiểu 2-3 review thực tế tiếng Việt (có cả review sau 3 tháng).
- [x] `T2.4`: Tạo `src/context/AppContext.tsx` quản lý:
  - `products` (có thể thêm review mới từ người dùng).
  - `cart` (thêm, xóa thường, xóa kiểu "Né FOMO thành công" để cộng tiền tiết kiệm, nút tua nhanh thời gian hạ nhiệt 24h).
  - `monthlyBudget` (mặc định 2.000.000đ) và `hourlyWage` (mặc định 25.000đ).
  - `savedRecords` (danh sách các món đã kiềm chế không mua) và `purchasedHistory`.
  - Đồng bộ toàn bộ với `localStorage`. *(Đã tạo `src/context/AppContext.tsx`)*
- [x] **Verification Gate 2:** Chạy `npx tsc --noEmit` không có lỗi TypeScript. *(Đã kiểm tra `npx tsc --noEmit` và `npm run build` thành công, exit code 0)*

### PHASE 3: Giao diện Chính & Khám phá Sản phẩm Hot Trend
**Mục tiêu:** Người dùng xem được danh sách sản phẩm hot trend, lọc theo danh mục và nhìn thấy ngay mức độ FOMO vs Tỷ lệ sử dụng.
- [x] `T3.1`: Tạo `src/components/Navbar.tsx`:
  - Logo **SoberCart** (kèm slogan nhỏ: *"Mua bằng lý trí, không mua bằng FOMO"*).
  - Nút chuyển tab nhanh: **Khám phá Trend** | **Góc Tiết Kiệm**.
  - Hiển thị nhanh số tiền đã tiết kiệm được + Nút mở Giỏ hàng (có số lượng badge). *(Đã tạo `src/components/Navbar.tsx`)*
- [x] `T3.2`: Tạo `src/components/HeroBanner.tsx`:
  - Thanh thống kê nhanh: Ngân sách mua sắm tháng này, Đã tiêu, Tiền đã cứu khỏi FOMO. *(Đã tạo `src/components/HeroBanner.tsx`)*
- [x] `T3.3`: Tạo `src/components/FilterBar.tsx`:
  - Ô tìm kiếm theo tên sản phẩm.
  - Các nút lọc danh mục: *Tất cả*, *Đồ gia dụng*, *Mỹ phẩm*, *Quần áo*, *Phụ kiện*.
  - Bộ lọc sắp xếp: *Đang Hot Trend nhất*, *Tỷ lệ dùng thật cao nhất*, *Dễ "đắp chiếu" nhất*, *Giá thấp đến cao*. *(Đã tạo `src/components/FilterBar.tsx`)*
- [x] `T3.4`: Tạo `src/components/ProductCard.tsx`:
  - Ảnh sản phẩm + Tag Trend (VD: 🔥 Hot TikTok) + Badge cảnh báo FOMO (Đỏ: *Cảnh báo FOMO*, Vàng: *Cân nhắc kỹ*, Xanh: *Đáng tiền*).
  - Tên sản phẩm, giá tiền + dòng nhỏ quy đổi giờ làm thêm (VD: `~ 14 giờ làm thêm`).
  - **2 thanh progress bar so sánh trực quan:**
    1. Độ Hot Trend (màu cam/hồng).
    2. Tỷ lệ dùng thật sau 3 tháng (màu xanh lá nếu >= 70%, vàng 45-69%, đỏ < 45%).
  - Nút "Xem thực tế" và nút "Thêm vào giỏ hạ nhiệt". *(Đã tạo `src/components/ProductCard.tsx`)*
- [x] `T3.5`: Ráp các component vào `src/App.tsx` (tạm thời hiển thị lưới sản phẩm hoàn chỉnh). *(Đã cập nhật `src/App.tsx`)*
- [x] **Verification Gate 3:** Chạy `npm run build` thành công. *(Đã chạy `npx tsc --noEmit` và `npm run build` thành công trong 691ms)*

### PHASE 4: Chi tiết Sản phẩm & Đánh giá Thực tế (Honest Reviews)
**Mục tiêu:** Khi bấm vào sản phẩm, sinh viên thấy phân tích sâu về tỷ lệ sử dụng và đọc/viết đánh giá thực tế.
- [x] `T4.1`: Tạo `src/components/ProductDetailModal.tsx`:
  - Hiển thị đầy đủ chỉ số: Độ Hot, Tỷ lệ dùng sau 3 tháng, Tỷ lệ hối hận, Số lần dùng TB/tháng.
  - Tính toán **Chi phí trên mỗi lần sử dụng (Cost per use)** trong 3 tháng (VD: *Mua 350k, dùng 3 lần = 116k/lần dùng*).
  - Hộp **"Lời khuyên tỉnh táo"** (`shortRealityNote`).
  - Danh sách Review có nhãn rõ ràng: *Vẫn đang dùng* (xanh) vs *Đã đắp chiếu* (đỏ) và tag *Mua vì FOMO*.
  - Form đơn giản cho phép người dùng tự đóng góp 1 đánh giá thực tế mới cho sản phẩm. *(Đã tạo `src/components/ProductDetailModal.tsx`)*
- [x] `T4.2`: Kết nối `ProductDetailModal` với `ProductCard` trong `src/App.tsx`. *(Đã kết nối trong `src/App.tsx`)*
- [x] **Verification Gate 4:** Chạy `npm run build` thành công. *(Đã chạy `npx tsc --noEmit` và `npm run build` thành công trong 720ms)*

### PHASE 5: Giỏ hàng Thông minh Chống FOMO (Core Feature)
**Mục tiêu:** Biến giỏ hàng thành công cụ "hãm phanh" hành vi mua sắm bốc đồng.
- [x] `T5.1`: Tạo `src/components/SmartCartDrawer.tsx`:
  - Mở dạng ngăn kéo (slide-over drawer) bên phải màn hình.
  - Hiển thị cảnh báo tổng quan nếu giỏ hàng vượt quá `monthlyBudget` hoặc có nhiều món `actualUsageRate < 50%`.
  - Với mỗi sản phẩm trong giỏ:
    - Hiển thị đồng hồ đếm ngược **Thời gian hạ nhiệt 24h** (tính từ `addedAt`). Nếu chưa hết 24h, không cho chốt đơn món đó, kèm nút nhỏ **"⏩ Tua nhanh 24h (Chế độ Demo)"** để người dùng dễ trải nghiệm.
    - Hiển thị quy đổi: *Tương đương X giờ làm thêm / Y ly trà sữa (35k)*.
    - Nút nổi bật màu xanh: **"Tỉnh táo rồi - Bỏ qua & Tiết kiệm"** (Xóa khỏi giỏ và cộng thẳng tiền vào Quỹ Tiết Kiệm Chống FOMO kèm thông báo chúc mừng).
  - Nút **"Tiếp tục kiểm tra trước khi mua"** (chỉ mở khi có món đã hết thời gian hạ nhiệt). *(Đã tạo `src/components/SmartCartDrawer.tsx`)*
- [x] `T5.2`: Tạo `src/components/RealityCheckModal.tsx`:
  - Hiện ra khi bấm thanh toán từ Giỏ hàng.
  - Đưa ra 3 câu hỏi checklist bắt buộc tích:
    1. *"Mình đã kiểm tra tỷ lệ sử dụng thực tế và chấp nhận rủi ro nếu món này nhanh chán?"*
    2. *"Mình mua vì thực sự cần dùng trong 30 ngày tới, không phải chỉ vì thấy mọi người đang khoe?"*
    3. *"Khoản tiền này không làm ảnh hưởng đến tiền ăn/tiền trọ cuối tháng?"*
  - Có 2 lựa chọn rõ ràng:
    - Nút chính (nổi bật): **"Thôi không mua nữa! Cất tiền tiết kiệm"** (hủy mua và cộng vào quỹ tiết kiệm).
    - Nút phụ (nhỏ hơn): **"Tôi vẫn quyết định mua"** (hoàn tất đơn hàng, trừ vào ngân sách tháng). *(Đã tạo `src/components/RealityCheckModal.tsx`)*
- [x] **Verification Gate 5:** Chạy `npm run build` thành công. *(Đã kết nối trong `src/App.tsx`, chạy `npx tsc --noEmit` và `npm run build` thành công trong 700ms)*

### PHASE 6: Góc Tiết Kiệm (Dashboard) & Hoàn thiện Sản phẩm
**Mục tiêu:** Tạo động lực dài hạn cho sinh viên và kiểm tra lại toàn bộ UI/UX.
- [x] `T6.1`: Tạo `src/components/SavingsDashboard.tsx`:
  - Thẻ tổng quan lớn: **Tổng số tiền đã cứu khỏi FOMO**, **Số món đồ đã né thành công**, **Số giờ làm thêm đã tiết kiệm được**.
  - Khu vực cài đặt cá nhân cho sinh viên: Cho phép chỉnh sửa **Ngân sách mua sắm/tháng** và **Mức lương làm thêm/giờ**.
  - Danh sách lịch sử các món đã "Né FOMO thành công" kèm ngày tháng.
  - Nút "Reset dữ liệu mẫu" (để dễ test lại từ đầu). *(Đã tạo `src/components/SavingsDashboard.tsx`)*
- [x] `T6.2`: Hoàn thiện Responsive (hiển thị đẹp trên cả Mobile và Desktop), thêm Toast Notification nhẹ khi thêm vào giỏ hoặc khi tiết kiệm tiền thành công. *(Đã kết nối trong `src/App.tsx`)*
- [x] `T6.3`: Kiểm tra toàn diện (không có ảnh lỗi, không có lỗi console, không vỡ layout). *(Đã bổ sung SVG fallback cho ảnh trong `ProductCard`, `ProductDetailModal`, `SmartCartDrawer`)*
- [x] **Verification Gate 6 (Final):** Chạy `npm run build` thành công 100% và viết hướng dẫn chạy nhanh vào `README.md`. *(Đã tạo `README.md`, chạy `npx tsc --noEmit` và `npm run build` thành công trong 705ms)*

---

## 6. HƯỚNG DẪN THIẾT KẾ UI/UX NGẮN GỌN
- **Tông màu chủ đạo:** Nền sáng dịu (`bg-slate-50`), màu nhấn chính là Xanh ngọc/Xanh lá tỉnh táo (`emerald-600`) tượng trưng cho sự kiểm soát tài chính; màu Cam/Hồng (`amber-500`, `rose-500`) dùng cho chỉ số Hot Trend và Cảnh báo FOMO.
- **Ảnh sản phẩm:** Sử dụng URL ảnh thật từ Unsplash hoặc fallback SVG đẹp mắt nếu ảnh không tải được (tránh bị icon ảnh vỡ).
- **Ngôn ngữ:** 100% Tiếng Việt tự nhiên, gần gũi với sinh viên Việt Nam.

