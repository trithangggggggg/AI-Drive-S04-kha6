# Lời giao cho từng bước

Họ tên: Chưa cung cấp
Lớp: Chưa cung cấp

Mỗi bước một khung bốn phần, nhỏ hơn khung tổng ở `THIET_KE.md`. Khung bước sau phải nói rõ bước trước đã xong những gì (đó là phần Bối cảnh của nó). Tiêu chí mỗi bước 3 đến 6 gạch. Commit khung của bước **trước khi giao** (`Yêu cầu bước K`); đã commit thì không sửa khối `text` đó nữa, câu sửa gửi thêm cho agent thì ghi vào nhật ký.

## Bước 1

```text
Mục tiêu: Mở rộng lệnh `add` để nhận `--han <YYYY-MM-DD>`, kiểm tra ngày hợp lệ và lưu hạn trong trường `due`.

Bối cảnh: App Node 22 có tệp chính `todo.js`, dữ liệu `todos.json`, và hiện có `add`, `list`, `done`. Đang ở bước 1: chưa có hỗ trợ hạn; `list` vẫn cần giữ nguyên trong bước này. Hợp đồng chi tiết ở `HOP_DONG_V2.md`.

Ràng buộc: Chỉ sửa `todo.js`; không cài gói npm hoặc đổi cấu trúc dữ liệu cũ. Không có `--han` thì `add` phải chạy như trước và không thêm trường `due`. Ngày sai phải báo một dòng, mã thoát 1, không sửa dữ liệu.

Tiêu chí hoàn thành:
- `node todo.js add "Đặt phòng họp" --han 2026-12-20` in `Đã thêm #1: Đặt phòng họp (hạn 2026-12-20)` và lưu `due: "2026-12-20"`.
- `node todo.js add Gửi lịch demo --han 2026-12-21` in `Đã thêm #1: Gửi lịch demo (hạn 2026-12-21)`.
- `node todo.js add "Việc thường"` vẫn in `Đã thêm #1: Việc thường` và đối tượng không có trường `due`.
- Với dữ liệu có sẵn, `node todo.js add A --han 20-12-2026` và `node todo.js add A --han 2026-02-30` mỗi lệnh in một dòng lý do, mã 1 và giữ nguyên dữ liệu.
- Với dữ liệu có sẵn, `node todo.js add A --han` in một dòng lý do, mã 1 và giữ nguyên dữ liệu.
```

## Bước 2

```text
Mục tiêu: ...
Bối cảnh: ...
Ràng buộc: ...
Tiêu chí hoàn thành:
- ...
```

## Bước 3

```text
Mục tiêu: ...
Bối cảnh: ...
Ràng buộc: ...
Tiêu chí hoàn thành:
- ...
```
