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
Mục tiêu: Cập nhật `list` để hiện hạn cho từng việc có trường `due`.

Bối cảnh: Bước 1 đã hoàn tất: `add <tên> --han <YYYY-MM-DD>` kiểm tra và lưu hạn trong `due`; `add` không có `--han` vẫn tạo việc như cũ. Tệp chính là `todo.js`, dữ liệu ở `todos.json`; hiện `list` chưa hiện hạn.

Ràng buộc: Chỉ sửa `todo.js`; không cài gói npm hoặc đổi cách lưu dữ liệu. Việc không có `due` và dữ liệu cũ không có trường này phải hiển thị y như trước. Giữ nguyên trạng thái `[ ]`/`[x]` và các lệnh `add`, `done`.

Tiêu chí hoàn thành:
- Sau `node todo.js add A --han 2026-12-20` và `node todo.js add B`, `node todo.js list` in `#1 [ ] A (hạn 2026-12-20)` rồi `#2 [ ] B`.
- Sau `node todo.js add A --han 2026-12-20` và `node todo.js done 1`, `node todo.js list` in `#1 [x] A (hạn 2026-12-20)`.
- Với `mau_du_lieu/todos_cu.json` được chép vào `todos.json`, `node todo.js list` in đúng ba dòng cũ, không sập và không thêm nhãn hạn.
- `node todo.js add "Việc thường"` vẫn in `Đã thêm #1: Việc thường`, và `node todo.js list` vẫn in `#1 [ ] Việc thường`.
```

## Bước 3

```text
Mục tiêu: ...
Bối cảnh: ...
Ràng buộc: ...
Tiêu chí hoàn thành:
- ...
```
