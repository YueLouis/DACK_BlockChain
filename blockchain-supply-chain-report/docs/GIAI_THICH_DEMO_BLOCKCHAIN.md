# Giải thích demo Blockchain truy xuất nguồn gốc nông sản

Tài liệu này dùng để giúp thành viên trong nhóm hiểu demo trước khi viết báo cáo hoặc thuyết trình. Nội dung bám theo project `blockchain-supply-chain-report`.

## 1. Bài này có cần MySQL không?

Với demo hiện tại: **không cần MySQL**.

Lý do là mục tiêu chính của đồ án không phải xây dựng hệ thống quản lý kho hoàn chỉnh, mà là chứng minh các ý chính của blockchain:

- Dữ liệu được ghi thành từng block.
- Mỗi block có hash riêng.
- Mỗi block lưu `previousHash` của block trước.
- Mỗi block có timestamp.
- Nếu sửa dữ liệu cũ, hash không còn khớp và hệ thống phát hiện blockchain không hợp lệ.
- Smart contract có thể kiểm soát ai được ghi dữ liệu và ghi loại dữ liệu nào.

Trong hệ thống thực tế, MySQL/PostgreSQL vẫn có thể được dùng để lưu dữ liệu phụ. Ví dụ:

- Thông tin tài khoản người dùng.
- Ảnh sản phẩm.
- File chứng nhận kiểm định.
- Dữ liệu thống kê, báo cáo.
- Cache để truy vấn nhanh.

Tuy nhiên, dữ liệu quan trọng cần chống sửa đổi sẽ được ghi lên blockchain hoặc ghi hash lên blockchain. Vì vậy có thể hiểu:

```text
Blockchain = sổ cái chống sửa đổi, dùng để kiểm chứng dữ liệu.
MySQL = cơ sở dữ liệu truyền thống, dùng để lưu dữ liệu phụ và truy vấn nhanh.
```

Với đồ án cuối kỳ môn Blockchain, demo không dùng MySQL là hợp lý vì trọng tâm đang nằm ở blockchain.

## 2. Demo này đang làm gì?

Demo mô phỏng quá trình truy xuất nguồn gốc một lô nông sản.

Ví dụ một lô xoài đi qua các bước:

```text
Nông trại
→ Kiểm định
→ Kho lưu trữ
→ Vận chuyển
→ Siêu thị
→ Người tiêu dùng
```

Mỗi bước tạo ra một sự kiện. Ví dụ:

- Nông trại tạo lô hàng.
- Đơn vị kiểm định xác nhận đạt chuẩn.
- Kho ghi nhiệt độ bảo quản.
- Đơn vị vận chuyển ghi thời gian giao hàng.
- Siêu thị xác nhận sản phẩm được lên kệ.

Trong demo, mỗi sự kiện này được ghi thành một block trong blockchain mô phỏng.

## 3. Vì sao dùng blockchain cho truy xuất nguồn gốc?

Chuỗi cung ứng có nhiều bên tham gia. Nếu mỗi bên giữ dữ liệu riêng thì sẽ có một số vấn đề:

- Dữ liệu bị phân tán.
- Người tiêu dùng khó kiểm tra thật giả.
- Khi có sự cố, việc truy ngược nguồn gốc mất nhiều thời gian.
- Một bên có thể sửa dữ liệu cũ nếu hệ thống chỉ là cơ sở dữ liệu tập trung.

Blockchain giúp giải quyết bằng cách ghi lại lịch sử sản phẩm theo chuỗi block. Khi dữ liệu đã ghi, nếu bị sửa thì hash sẽ thay đổi và hệ thống có thể phát hiện.

## 4. Các khái niệm cần hiểu

### Block

Block là một gói dữ liệu.

Trong đồ án, một block có thể chứa:

```text
Mã lô: XOAI-ST-2026-001
Sự kiện: Kiểm định đạt chuẩn
Người ghi: Trung tâm kiểm định
Thời gian: 14/05/2026
Hash block trước: ...
Hash block hiện tại: ...
```

Hiểu đơn giản:

```text
Block = một dòng lịch sử quan trọng của lô hàng.
```

### Hash

Hash là dấu vân tay số của dữ liệu.

Cùng một dữ liệu sẽ tạo ra cùng một hash. Nếu sửa dữ liệu dù rất nhỏ, hash sẽ thay đổi mạnh.

Ví dụ:

```text
Dữ liệu cũ: Xoài Sóc Trăng, thu hoạch ngày 14/05
Dữ liệu mới: Xoài Sóc Trăng, thu hoạch ngày 15/05
```

Chỉ đổi ngày thu hoạch nhưng hash sẽ khác. Vì vậy hash giúp phát hiện dữ liệu có bị sửa hay không.

### Previous hash

Mỗi block lưu hash của block trước.

Ví dụ:

```text
Block 1 có hash = AAA
Block 2 lưu previousHash = AAA
Block 2 có hash = BBB
Block 3 lưu previousHash = BBB
```

Nếu ai sửa Block 1, hash của Block 1 không còn là `AAA`. Khi đó Block 2 đang trỏ về hash cũ nên chuỗi bị phát hiện không hợp lệ.

Đây là lý do gọi là blockchain:

```text
Block + Chain = các block nối thành chuỗi.
```

### Timestamp

Timestamp là thời gian ghi nhận dữ liệu.

Trong truy xuất nguồn gốc, timestamp giúp biết:

- Lô hàng được tạo khi nào.
- Kiểm định lúc nào.
- Nhập kho lúc nào.
- Vận chuyển lúc nào.
- Lên kệ lúc nào.

### Smart contract

Smart contract là luật nghiệp vụ được viết thành code.

Trong đồ án, smart contract có thể quy định:

- Chỉ nông trại được tạo lô hàng.
- Chỉ đơn vị kiểm định được ghi kết quả kiểm định.
- Chỉ kho được ghi thông tin bảo quản hoặc cảnh báo nhiệt độ.
- Chỉ đơn vị vận chuyển được ghi thông tin giao nhận.
- Chỉ siêu thị được xác nhận sản phẩm lên kệ.

Ví dụ logic:

```text
Nếu kiểm định đạt chuẩn
thì trạng thái lô hàng = Đã kiểm định

Nếu nhiệt độ vượt ngưỡng
thì trạng thái lô hàng = Cảnh báo
```

## 5. Giải thích từng tab trong demo

### Tab Tổng quan

Tab này cho thấy danh sách các lô nông sản mẫu.

Ví dụ:

```text
XOAI-ST-2026-001
CA-PHE-LD-2026-009
RAU-DL-2026-021
```

Tab này minh họa bài toán chuỗi cung ứng: một sản phẩm đi qua nhiều bên, nên cần hệ thống ghi nhận lịch sử minh bạch.

Câu có thể nói khi thuyết trình:

> Tab Tổng quan cho thấy một lô nông sản đi qua nhiều bên trong chuỗi cung ứng. Mỗi bên có thể phát sinh dữ liệu riêng, vì vậy cần một hệ thống ghi nhận minh bạch để truy xuất lại lịch sử sản phẩm.

### Tab Ghi dữ liệu

Tab này có hai chức năng:

```text
Tạo lô nông sản
Ghi sự kiện mới
```

Khi tạo lô hàng, hệ thống tạo sự kiện đầu tiên cho sản phẩm. Khi ghi sự kiện mới, hệ thống thêm một block mới vào blockchain mô phỏng.

Ví dụ:

```text
Vai trò: Kiểm định
Loại sự kiện: Kiểm định đạt chuẩn
Đơn vị thực hiện: Trung tâm kiểm định nông sản
```

Ý nghĩa:

```text
Một bên trong chuỗi cung ứng đang ghi tiếp lịch sử của lô hàng.
```

Câu có thể nói khi thuyết trình:

> Tab Ghi dữ liệu mô phỏng việc các bên trong chuỗi cung ứng ghi sự kiện lên blockchain. Mỗi lần tạo lô hoặc thêm sự kiện, hệ thống tạo một block mới chứa dữ liệu, thời gian ghi nhận và hash.

### Tab Truy xuất

Tab này là góc nhìn của người tiêu dùng hoặc cơ quan quản lý.

Người dùng chỉ cần nhập mã lô hoặc quét QR mô phỏng để xem lịch sử:

```text
Nông trại tạo lô
Kiểm định đạt chuẩn
Nhập kho bảo quản
Bắt đầu vận chuyển
Lên kệ tại siêu thị
```

Câu có thể nói khi thuyết trình:

> Tab Truy xuất cho phép người tiêu dùng hoặc cơ quan quản lý xem lại toàn bộ lịch sử của lô hàng. Nhờ blockchain, thông tin được ghi lại theo chuỗi sự kiện có thể kiểm chứng.

### Tab Sổ cái

Đây là tab quan trọng nhất để chứng minh blockchain.

Tab này hiển thị các block:

```text
Block #0
Block #1
Block #2
Block #3
...
```

Mỗi block có:

```text
Thời gian
Người ghi
Nonce
Previous hash
Hash
```

Nút `Kiểm tra toàn vẹn` dùng để kiểm tra chuỗi block còn hợp lệ hay không.

Nút `Mô phỏng sửa dữ liệu` cố tình sửa dữ liệu trong một block cũ. Sau đó hệ thống sẽ báo chuỗi không hợp lệ.

Câu có thể nói khi thuyết trình:

> Tab Sổ cái minh họa cách blockchain chống sửa đổi dữ liệu. Mỗi block có hash riêng và lưu previous hash của block trước. Khi dữ liệu trong một block bị sửa, hash của block đó thay đổi, làm chuỗi không còn khớp. Vì vậy hệ thống có thể phát hiện dữ liệu đã bị can thiệp.

### Tab Smart Contract

Tab này giải thích smart contract trong đồ án.

Smart contract giúp:

- Đăng ký thành viên.
- Tạo lô hàng.
- Ghi sự kiện.
- Kiểm tra hash tài liệu.
- Cập nhật trạng thái lô hàng.
- Kiểm soát vai trò của từng bên.

Câu có thể nói khi thuyết trình:

> Smart contract giúp tự động hóa quy trình và kiểm soát vai trò. Không phải ai cũng được ghi dữ liệu tùy ý lên blockchain. Mỗi bên chỉ được thực hiện đúng chức năng của mình trong chuỗi cung ứng.

## 6. Bản Word/PDF ban đầu có đúng với demo không?

Có. Bản Word/PDF ban đầu của nhóm đang đi đúng hướng với demo hiện tại.

Bản ban đầu chọn đề tài:

```text
Ứng dụng Blockchain trong truy xuất nguồn gốc chuỗi cung ứng
```

Demo hiện tại triển khai đúng ví dụ xuyên suốt:

```text
Truy xuất nguồn gốc nông sản bằng Blockchain
```

Các phần trong bản ban đầu khớp với demo như sau:

| Nội dung trong Word/PDF ban đầu | Phần tương ứng trong demo |
|---|---|
| Blockchain là gì | Tab Sổ cái, block, hash, previous hash |
| Hash, timestamp, tính bất biến | Block trong tab Sổ cái |
| Consensus/permissioned blockchain | Ý tưởng cấp quyền cho các bên tham gia |
| Smart contract | Tab Smart Contract và file Solidity |
| Chuỗi cung ứng nông sản | Tab Tổng quan và Tab Truy xuất |
| Ghi dữ liệu theo từng giai đoạn | Tab Ghi dữ liệu |
| Người tiêu dùng quét QR | Tab Truy xuất |
| Lợi ích và hạn chế | Phần báo cáo/thuyết trình |

Điểm cần lưu ý: bản Word/PDF ban đầu giống một bản hoạch định/báo cáo lý thuyết. Project code hiện tại là phần demo minh họa cho bản đó. Hai phần không mâu thuẫn nhau, mà bổ sung cho nhau.

## 7. Câu nói tóm tắt để nhớ bài

Nếu chỉ nhớ một đoạn, hãy nhớ đoạn này:

> Demo của nhóm em mô phỏng một lô nông sản đi từ nông trại đến siêu thị. Mỗi sự kiện trong quá trình đó được ghi thành một block. Mỗi block có hash, previous hash và timestamp. Khi dữ liệu cũ bị sửa, hash không còn khớp nên hệ thống phát hiện blockchain không hợp lệ. Smart contract được dùng để quy định ai được ghi dữ liệu và ghi loại dữ liệu nào.

## 8. Cách nhớ từng tab

```text
Tổng quan = bài toán chuỗi cung ứng
Ghi dữ liệu = thêm sự kiện vào blockchain
Truy xuất = người dùng xem lịch sử sản phẩm
Sổ cái = xem block, hash, previous hash
Smart Contract = luật tự động kiểm soát vai trò
```

## 9. Điểm cần nói để tránh bị hỏi khó

Blockchain không phải phép màu.

Blockchain giúp dữ liệu sau khi ghi khó bị sửa, nhưng không tự đảm bảo dữ liệu nhập ban đầu là đúng. Nếu người nhập gian lận ngay từ đầu thì blockchain vẫn có thể ghi nhận dữ liệu sai. Vì vậy khi triển khai thực tế cần kết hợp:

- Kiểm định chất lượng.
- QR code.
- IoT đo nhiệt độ, độ ẩm.
- Cơ sở dữ liệu off-chain.
- Quy trình xác thực người tham gia.
- Khung pháp lý và chữ ký số.
