# Hướng dẫn thuyết trình demo

## 1. Mở đầu

Kính chào thầy/cô và các bạn. Nhóm em trình bày đề tài **“Ứng dụng Blockchain trong truy xuất nguồn gốc chuỗi cung ứng”**. Nhóm chọn ví dụ nông sản vì đây là lĩnh vực gần với thực tế Việt Nam, nơi người tiêu dùng ngày càng quan tâm sản phẩm đến từ đâu, được kiểm định và bảo quản như thế nào.

## 2. Nêu vấn đề

Trong chuỗi cung ứng truyền thống, dữ liệu thường nằm rải rác ở nhiều bên như nông trại, đơn vị kiểm định, kho lưu trữ, đơn vị vận chuyển và siêu thị. Nếu có sai sót hoặc gian lận, việc kiểm tra sản phẩm đến từ đâu và đã đi qua những bước nào sẽ mất nhiều thời gian.

## 3. Nêu giải pháp

Blockchain được dùng như một sổ cái phân tán. Mỗi sự kiện của lô hàng được ghi thành block có hash, timestamp và previous hash. Nếu dữ liệu cũ bị sửa, hash sẽ thay đổi và chuỗi bị phát hiện không hợp lệ.

## 4. Kịch bản demo

1. Mở `frontend/index.html`.
2. Ở tab `Tổng quan`, giới thiệu 3 lô nông sản mẫu.
3. Chọn lô `XOAI-ST-2026-001` và qua tab `Truy xuất`.
4. Giới thiệu timeline: nông trại tạo lô, kiểm định, nhập kho, vận chuyển, siêu thị.
5. Qua tab `Ghi dữ liệu`, thêm một sự kiện mới cho lô hàng.
6. Qua tab `Sổ cái`, chỉ ra block mới vừa được thêm.
7. Bấm `Kiểm tra toàn vẹn`, blockchain đang hợp lệ.
8. Bấm `Mô phỏng sửa dữ liệu`, hệ thống báo chuỗi không hợp lệ.
9. Kết luận: blockchain giúp phát hiện sửa đổi dữ liệu, nhưng vẫn cần dữ liệu đầu vào đúng và quy trình chuẩn.

## 5. Phần nói của từng thành viên

### Trịnh Trâm Anh

Giới thiệu đề tài, lý do chọn đề tài và mục tiêu. Nhấn mạnh bài toán người tiêu dùng cần biết nguồn gốc sản phẩm.

### Lê Thị Thuỳ Dung

Trình bày cơ sở lý thuyết: block, hash, timestamp, previous hash, consensus và smart contract.

### Đàng Thiện Quang

Trình bày vấn đề của chuỗi cung ứng truyền thống: dữ liệu phân tán, khó kiểm chứng, khó truy ngược khi có sự cố.

### Trương Trần Nhật Quang

Trình bày mô hình ứng dụng và smart contract: các actor, vai trò, dữ liệu ghi lên blockchain, quy trình sự kiện.

### Nguyễn Trọng Tín

Demo app, giải thích sổ cái blockchain, nút kiểm tra toàn vẹn và kết luận ưu điểm/hạn chế.

## 6. Câu hỏi dự phòng

### Blockchain có đảm bảo dữ liệu đầu vào đúng không?

Không hoàn toàn. Blockchain giúp dữ liệu sau khi ghi khó bị sửa, nhưng nếu người nhập dữ liệu ban đầu gian lận thì blockchain vẫn ghi nhận dữ liệu sai. Vì vậy cần kết hợp với kiểm định, IoT, QR code và quy trình xác thực.

### Vì sao không đưa tất cả tài liệu lên blockchain?

Vì blockchain không phù hợp để lưu file lớn. Cách hợp lý là lưu file gốc ở hệ thống off-chain, còn blockchain lưu hash của file để kiểm tra file có bị thay đổi hay không.

### Vì sao chuỗi cung ứng nên dùng permissioned blockchain?

Vì không phải ai cũng được ghi dữ liệu. Các bên như nông trại, kho, đơn vị vận chuyển và siêu thị cần được định danh, cấp quyền rõ ràng.

### Smart contract giúp gì trong bài này?

Smart contract giúp tự động ràng buộc vai trò và trạng thái. Ví dụ chỉ đơn vị kiểm định mới được ghi kết quả kiểm định, chỉ kho mới được ghi cảnh báo nhiệt độ.
