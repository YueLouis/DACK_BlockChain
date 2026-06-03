# Đồ án cuối kỳ: Blockchain trong truy xuất nguồn gốc chuỗi cung ứng

Đề tài: **Ứng dụng Blockchain trong truy xuất nguồn gốc chuỗi cung ứng**  
Ví dụ xuyên suốt: **Truy xuất nguồn gốc nông sản bằng Blockchain**

## Thành viên nhóm

| MSSV | Họ tên |
|---|---|
| 23162005 | Trịnh Trâm Anh |
| 23162009 | Lê Thị Thuỳ Dung |
| 23162078 | Đàng Thiện Quang |
| 23162079 | Trương Trần Nhật Quang |
| 23162102 | Nguyễn Trọng Tín |

## Sản phẩm trong thư mục

```text
blockchain-supply-chain-report/
|-- README.md
|-- frontend/
|   |-- index.html
|   |-- styles.css
|   `-- app.js
|-- contracts/
|   `-- SupplyChainTraceability.sol
|-- data/
|   `-- sample-batches.json
|-- tools/
|   `-- verify-project.js
|-- assets/
|   |-- so_do_mo_hinh.svg
|   `-- blockchain_flow.svg
|-- docs/
|   |-- GIAI_THICH_DEMO_BLOCKCHAIN.md
|   |-- BAO_CAO_KY_THUAT.md
|   |-- HUONG_DAN_THUYET_TRINH.md
|   `-- PHAN_CONG_NHOM.md
`-- references/
    `-- tai_lieu_tham_khao.md
```

## Nên đọc file nào trước?

Nếu chưa hiểu blockchain, đọc theo thứ tự này:

1. `docs/GIAI_THICH_DEMO_BLOCKCHAIN.md`  
   Giải thích bài từ số 0, có phần MySQL, từng tab trong demo và cách nói khi thuyết trình.

2. `frontend/index.html`  
   Mở demo để nhìn trực tiếp lô nông sản, block, hash và truy xuất nguồn gốc.

3. `docs/HUONG_DAN_THUYET_TRINH.md`  
   Kịch bản trình bày, phân chia ai nói phần nào và câu hỏi dự phòng.

4. `docs/BAO_CAO_KY_THUAT.md`  
   Giải thích kỹ thuật hơn về cấu trúc block, dữ liệu sự kiện và smart contract.

5. `contracts/SupplyChainTraceability.sol`  
   Smart contract Solidity minh họa nếu muốn nói sâu hơn về phần code blockchain.

## Bố cục project

| Thư mục | Ý nghĩa |
|---|---|
| `frontend/` | Web demo chạy trực tiếp bằng trình duyệt |
| `contracts/` | Smart contract Solidity |
| `data/` | Dữ liệu mẫu cho các lô nông sản |
| `assets/` | Sơ đồ dùng cho báo cáo hoặc slide |
| `docs/` | Tài liệu giải thích, hướng dẫn thuyết trình, phân công nhóm |
| `references/` | Tài liệu tham khảo |
| `tools/` | Script kiểm tra nhanh project |

## Cách chạy demo

Demo không cần cài `npm` hay chạy backend.

1. Mở file `frontend/index.html` bằng trình duyệt.
2. Bấm tab `Ghi dữ liệu` để tạo lô hàng mới hoặc thêm sự kiện.
3. Bấm tab `Truy xuất` để tra cứu lịch sử lô hàng.
4. Bấm tab `Sổ cái` để xem block, hash, previous hash và kiểm tra tính toàn vẹn.
5. Bấm `Mô phỏng sửa dữ liệu` để thấy rõ khi dữ liệu bị sửa thì hash không còn khớp.

Nếu muốn chạy bằng local server:

```powershell
cd "E:\Học kì 6 2025-2026\Blockchain BCAP\DACK\blockchain-supply-chain-report\frontend"
python -m http.server 8080
```

Sau đó mở `http://localhost:8080`.

## Kiểm tra nhanh project

Nếu máy có Node.js, có thể chạy:

```powershell
cd "E:\Học kì 6 2025-2026\Blockchain BCAP"
node "DACK\blockchain-supply-chain-report\tools\verify-project.js"
node --check "DACK\blockchain-supply-chain-report\frontend\app.js"
```

## Ý tưởng chính

Hệ thống mô phỏng quá trình ghi nhận vòng đời một lô nông sản:

1. Nông trại tạo lô hàng.
2. Đơn vị kiểm định ghi kết quả.
3. Kho lưu trữ ghi điều kiện bảo quản.
4. Đơn vị vận chuyển ghi quá trình giao hàng.
5. Siêu thị xác nhận nhận hàng.
6. Người tiêu dùng tra cứu bằng mã lô/QR.

Mỗi sự kiện được đóng gói thành một block có `timestamp`, `previousHash`, `dataHash`, `nonce` và `hash`. Vì vậy nếu sửa dữ liệu cũ, chuỗi sẽ bị phát hiện không hợp lệ.

## Ghi chú khi nộp bài

Đây là project demo phục vụ học phần. Frontend mô phỏng blockchain bằng JavaScript để dễ trình bày. File Solidity trong `contracts/` là smart contract tương ứng nếu muốn triển khai thử trên Ethereum, Remix hoặc Hardhat.
