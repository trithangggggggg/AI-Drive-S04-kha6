# Thiết kế: thêm "hạn của việc" cho app Todo

Họ tên: Chưa cung cấp
Lớp: Chưa cung cấp

Đọc `HOP_DONG_V2.md` trước. Điền cả bốn mục. Mục 1 và 2 viết **trước khi giao bất cứ việc gì** cho agent.

## 1. Khung tổng cho cả tính năng

Khung này nói về tính năng nhìn từ xa (chưa tách bước). Tiêu chí hoàn thành 6 đến 10 gạch, mỗi gạch là một lệnh cộng kết quả mong đợi, phải có cả dữ liệu cũ và các trường hợp lỗi.

```text
Mục tiêu: Thêm hạn cho việc trong app Todo: hỗ trợ `add <tên> --han <YYYY-MM-DD>`, hiện hạn trong `list`, và truy vấn các việc đến hạn bằng `due [<ngày>]`.

Bối cảnh: App chạy bằng Node 22 qua `node todo.js <lệnh>`, tệp chính là `todo.js`, dữ liệu nằm trong `todos.json`. Các lệnh cũ `add`, `list`, `done` và dữ liệu cũ không có trường `due` đang hoạt động theo `HOP_DONG.md`; yêu cầu mới nằm trong `HOP_DONG_V2.md`.

Ràng buộc: Chỉ sửa `todo.js`; không cài gói npm hoặc đổi cách lưu dữ liệu. Giữ nguyên hành vi cũ khi thêm việc không hạn, liệt kê dữ liệu cũ, và chạy `done`. Ngày phải đúng định dạng và có thật. `due` chỉ đọc dữ liệu.

Tiêu chí hoàn thành:
- Với dữ liệu cũ từ `mau_du_lieu/todos_cu.json`, `node todo.js list` vẫn in đúng ba dòng cũ theo số thứ tự, không thêm `(hạn ...)`.
- `node todo.js add Đặt phòng họp --han 2026-12-20` in `Đã thêm #1: Đặt phòng họp (hạn 2026-12-20)` và lưu trường `due` dạng chuỗi.
- `node todo.js add Gửi lịch demo --han 2026-12-21` in đúng toàn bộ tên nhiều từ; `node todo.js add Việc thường` vẫn in `Đã thêm #<số>: Việc thường` và không lưu trường `due`.
- `node todo.js add A --han 20-12-2026`, `node todo.js add A --han 2026-02-30`, và `node todo.js add A --han` mỗi lệnh in một dòng lý do, thoát mã 1 và giữ nguyên dữ liệu.
- Với việc có hạn và việc không hạn, `node todo.js list` chỉ thêm `(hạn <ngày>)` vào việc có hạn; sau `node todo.js done 1`, dòng việc đã xong vẫn giữ phần hạn.
- Với nhiều việc có hạn, `node todo.js due 2026-12-20` chỉ in việc chưa xong có hạn không muộn hơn ngày đó, xếp theo hạn rồi số, và đánh dấu `, quá hạn` cho hạn trước ngày truy vấn.
- `node todo.js due` dùng ngày hôm nay; nếu không có việc phù hợp, `node todo.js due 2026-12-01` in `Không có việc đến hạn.` và thoát mã 0.
- `node todo.js due abc` và `node todo.js due 2026-13-40` mỗi lệnh in một dòng lý do, thoát mã 1; `todos.json` không đổi sau `node todo.js due 2026-12-31`.
- `node todo.js add "A"`, `node todo.js done 1`, và `node todo.js list` vẫn cho đầu ra cũ khi không có hạn.
```

## 2. Chia thành ba bước

Mỗi bước phải: (a) làm xong thì app **vẫn chạy được** và kiểm được ngay, (b) nhỏ đủ để đọc hết diff trong vài phút, (c) có lệnh kiểm riêng. Bước sau dựa trên bước trước.

| Bước | Việc làm | Lệnh kiểm (nêu kết quả mong đợi) | Vì sao đặt ở thứ tự này |
|---|---|---|---|
| 1 | Thêm tùy chọn `--han` cho `add`, kiểm định dạng và ngày có thật, lưu `due`; không sửa `list` ở bước này. | `node kiem_tra.js 1` đạt 10/10 tình huống tích lũy; lệnh thêm có hạn in đúng và JSON có `due`. | Thêm dữ liệu trước để bước hiển thị và truy vấn có dữ liệu mà dùng; app và lệnh cũ vẫn chạy được. |
| 2 | Sửa `list` để chỉ việc có `due` hiện `(hạn <ngày>)`; giữ nguyên định dạng việc cũ và việc không hạn. | `node kiem_tra.js 2` đạt 14/14; dữ liệu mẫu cũ vẫn hiện đúng ba dòng. | Khi dữ liệu đã lưu hạn, hoàn thiện cách xem trước khi thêm truy vấn. |
| 3 | Thêm `due [<ngày>]`: xác thực ngày, lọc việc chưa xong có hạn đến ngày, sắp xếp và đánh dấu quá hạn; chỉ đọc. | `node kiem_tra.js 3` đạt 20/20; chạy truy vấn không làm đổi JSON. | Đây là logic nhiều nhánh nhất, dựa trên trường `due` và cách hiển thị đã hoàn tất. |

## 3. Cách giao cho Antigravity cho từng bước

Với mỗi bước chọn **chế độ** (Fast hay Planning) và **mức hỏi trước** (xin duyệt từng lệnh, duyệt từng thay đổi tệp), kèm lý do ngắn. Bước nào dễ lệch hơn thì cần duyệt kỹ hơn.

| Bước | Chế độ | Mức hỏi trước | Lý do |
|---|---|---|---|
| 1 | Fast | Hỏi trước từng lệnh terminal và từng thay đổi tệp | Phạm vi nhỏ một tệp; vẫn cần duyệt phần tách tên, `--han` và xác thực ngày để tránh ảnh hưởng lệnh `add` cũ. |
| 2 | Fast | Hỏi trước từng lệnh terminal và từng thay đổi tệp | Chỉ thay đổi định dạng hiển thị; duyệt diff để đảm bảo việc không hạn không đổi. |
| 3 | Planning | Hỏi trước từng lệnh terminal và từng thay đổi tệp | Có lọc, so sánh ngày, sắp xếp, đánh dấu quá hạn và nhánh ngày mặc định; cần đọc kỹ kế hoạch lẫn thay đổi. |

## 4. Rủi ro đoán trước

Ghi **ít nhất 4 chỗ** bạn đoán agent dễ làm sai hoặc làm thừa trong tính năng này, và cách bạn sẽ phát hiện từng chỗ (lệnh nào, thấy gì). Cuối bài, bạn so với thực tế ở `TONG_KET.md`.

| Chỗ dễ sai | Vì sao tôi đoán vậy | Cách phát hiện (lệnh và kết quả) |
|---|---|---|
| Ngày có dạng đúng nhưng không tồn tại | Bộ phân tích ngày có thể tự chuẩn hóa `2026-02-30` sang tháng 3. | `node todo.js add A --han 2026-02-30` phải báo một dòng, mã 1; JSON không đổi. |
| `--han` làm hỏng lệnh `add` cũ hoặc tên nhiều từ | Agent có thể lấy nhầm phần tên hoặc gắn `due` cho việc thường. | Chạy `node kiem_tra.js 1`; lệnh cũ vẫn có đầu ra cũ và việc thường không có trường `due`. |
| Dữ liệu cũ không có trường `due` làm `list` hoặc `due` sập | Các đối tượng hiện tại có thể truy cập `due` như trường bắt buộc. | Chép fixture cũ rồi chạy `node kiem_tra.js 2`; `list` phải hiện đúng ba dòng, không lỗi. |
| `due` đưa việc đã xong/không hạn vào kết quả hoặc sắp sai | Lọc và sắp xếp theo hạn, số có nhiều điều kiện. | Chạy `node kiem_tra.js 3`; chỉ việc chưa xong, có hạn xuất hiện đúng thứ tự và hạn cũ có nhãn quá hạn. |
| `due` ghi ngược vào JSON hoặc tính sai ngày hôm nay | Lệnh truy vấn có thể mutate dữ liệu hoặc dùng UTC thay ngày máy. | So JSON trước/sau `node todo.js due 2026-12-31`; chạy `node todo.js due` với việc hạn hôm nay và xem chỉ việc đó được chọn. |
