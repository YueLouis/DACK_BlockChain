# Báo cáo kỹ thuật demo

## 1. Tên đề tài

**Ứng dụng Blockchain trong truy xuất nguồn gốc chuỗi cung ứng.**

Ví dụ triển khai trong demo là truy xuất nguồn gốc nông sản. Hệ thống theo dõi một lô hàng từ nông trại, kiểm định, kho lưu trữ, vận chuyển đến siêu thị và người tiêu dùng.

## 2. Mục tiêu của demo

Demo được xây dựng để minh họa các ý chính của học phần:

- Dữ liệu được ghi thành các block.
- Mỗi block có hash riêng, previous hash và timestamp.
- Khi dữ liệu cũ bị sửa, hash không còn khớp và hệ thống phát hiện chuỗi không hợp lệ.
- Smart contract có thể quản lý vai trò và trạng thái lô hàng.
- Người tiêu dùng có thể tra cứu lịch sử sản phẩm bằng mã lô hoặc QR.

## 3. Thành phần hệ thống

| Thành phần | File | Vai trò |
|---|---|---|
| Frontend demo | `frontend/index.html`, `frontend/styles.css`, `frontend/app.js` | Giao diện tạo lô hàng, ghi sự kiện, tra cứu và xem blockchain ledger |
| Smart contract | `contracts/SupplyChainTraceability.sol` | Mô hình hóa vai trò, lô hàng, sự kiện, document hash và trạng thái |
| Dữ liệu mẫu | `data/sample-batches.json` | Cung cấp các lô nông sản mẫu để demo |
| Sơ đồ | `assets/*.svg` | Dùng trong báo cáo và slide |

## 4. Luồng nghiệp vụ

1. Nông trại tạo lô nông sản mới.
2. Hệ thống tạo block đầu tiên cho lô hàng.
3. Đơn vị kiểm định ghi kết quả đạt hoặc không đạt.
4. Kho lưu trữ ghi điều kiện bảo quản, nhiệt độ và cảnh báo nếu có.
5. Đơn vị vận chuyển ghi thời điểm giao nhận.
6. Siêu thị xác nhận sản phẩm được đưa lên kệ.
7. Người tiêu dùng tra cứu lịch sử bằng mã lô.

## 5. Dữ liệu trong một sự kiện

Mỗi sự kiện trong demo có các trường:

| Trường | Ý nghĩa |
|---|---|
| `batchId` | Mã định danh duy nhất của lô hàng |
| `eventType` | Loại sự kiện trong chuỗi cung ứng |
| `role` | Vai trò của bên ghi dữ liệu |
| `actorName` | Tên đơn vị thực hiện |
| `location` | Địa điểm phát sinh sự kiện |
| `timestamp` | Thời điểm ghi nhận |
| `documentRef` | Tài liệu off-chain liên quan |
| `dataHash` | Hash của dữ liệu sự kiện |
| `blockIndex` | Vị trí block trong blockchain demo |

## 6. Cấu trúc block trong demo

```js
{
  index: 3,
  timestamp: "2026-05-14T13:40:00.000Z",
  previousHash: "00a9...",
  data: {
    type: "TRACE_EVENT",
    event: {
      batchId: "XOAI-ST-2026-001",
      eventType: "WAREHOUSE_IN",
      actorName: "Kho lạnh Mekong Fresh"
    }
  },
  nonce: 248,
  hash: "00df..."
}
```

Hash của block được tính từ `index`, `timestamp`, `previousHash`, `data` và `nonce`. Demo yêu cầu hash bắt đầu bằng `00` để minh họa ý tưởng Proof of Work ở mức nhẹ.

## 7. Cơ chế chống sửa đổi

Khi một block cũ bị thay đổi:

1. Nội dung `data` khác ban đầu.
2. Hash tính lại sẽ khác hash đang lưu.
3. Block tiếp theo vẫn trỏ đến hash cũ qua `previousHash`.
4. Hàm kiểm tra toàn vẹn sẽ báo blockchain không hợp lệ.

Trong app, nút `Mô phỏng sửa dữ liệu` dùng để minh họa tính chất này.

## 8. Vai trò Smart Contract

Smart contract `SupplyChainTraceability.sol` có các chức năng:

- Đăng ký thành viên theo vai trò.
- Chỉ nông trại mới được tạo lô hàng.
- Chỉ đơn vị kiểm định mới được ghi kết quả kiểm định.
- Chỉ kho mới được ghi sự kiện bảo quản hoặc cảnh báo nhiệt độ.
- Chỉ đơn vị vận chuyển mới được ghi giao nhận.
- Chỉ siêu thị mới được xác nhận sản phẩm lên kệ.
- Cơ quan quản lý có thể ghi sự kiện thu hồi.
- Hash tài liệu off-chain được lưu để kiểm chứng tính toàn vẹn.

## 9. Điểm nên nói khi báo cáo

Demo này không phải hệ thống sản xuất thật, mà là mô hình phục vụ học phần. Điểm quan trọng là chứng minh được:

- Blockchain phù hợp với bài toán có nhiều bên cùng ghi dữ liệu.
- Dữ liệu sau khi ghi khó bị sửa mà không bị phát hiện.
- Smart contract giúp ràng buộc vai trò và điều kiện nghiệp vụ.
- Nên kết hợp blockchain với QR code, IoT và cơ sở dữ liệu off-chain.
