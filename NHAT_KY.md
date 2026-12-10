# Nhật ký Bài tổng hợp: hạn của việc

- Họ tên: Chưa cung cấp
- Lớp: Chưa cung cấp
- Ngày làm: 10/12/2026

Mỗi bước điền một khối. Cột "Quyết định" chỉ ghi Giữ, Sửa hoặc Loại bỏ. Nếu không thấy chỗ hỏng, ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.

## Bước 1: add có hạn

- Chế độ và mức hỏi trước đã dùng: Không dùng Antigravity; không truy cập được giao diện từ phiên này. Trong thiết kế đã chọn Fast và hỏi trước từng lệnh/thay đổi tệp.

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 1` | 10/10 đạt (gồm 3 tình huống lệnh cũ và 7 tình huống bước 1). Không có lượt agent báo xong. |
| Diff | `git status --short`, `git diff --stat` | Trước khi ghi nhật ký, chỉ `todo.js` đổi; 19 dòng thêm, 2 dòng xóa. |
| Chạy thật | `node todo.js add 'Đặt lịch kiểm thử' --han 2026-12-20`; `node todo.js add A --han 2026-02-30` | Lần đầu in `Đã thêm #4: Đặt lịch kiểm thử (hạn 2026-12-20)` và JSON có `due`; lần sau in `Ngày hạn không hợp lệ: "2026-02-30".`, mã 1, JSON không đổi. |
| Bản lưu | `git diff --no-index ../ban_luu_b1.txt ../ban_sau_b1.txt` | Không có khác biệt, mã thoát 0; dữ liệu cũ vẫn được liệt kê như trước. |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| `add --han` lưu ngày hợp lệ và giữ `add` cũ khi không có hạn | Giữ | `node kiem_tra.js 1` đạt 10/10; chạy thật xác nhận trường `due` được lưu. |
| Ngày 2026-02-30 bị từ chối, dữ liệu không đổi | Giữ | Lệnh trả mã 1 với một dòng lỗi; nội dung JSON trước/sau giống nhau. |
| Không có kết quả agent để xét | Sửa | Antigravity không truy cập được; tự triển khai và ghi rõ sai khác này, không ghi nhận agent đã chạy. |

Số lượt gửi cho agent: 0 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: Không áp dụng | Sau khi xử lý: 10/10

## Bước 2: list hiện hạn

- Chế độ và mức hỏi trước đã dùng: Không dùng Antigravity; không truy cập được giao diện từ phiên này. Trong thiết kế đã chọn Fast và hỏi trước từng lệnh/thay đổi tệp.

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 2` | 14/14 đạt, gồm lệnh cũ, add có hạn và list hiện hạn. |
| Diff | `git status --short`, `git diff --stat` | Trước khi ghi nhật ký, chỉ `todo.js` đổi; 2 dòng thêm, 1 dòng xóa. |
| Chạy thật | `node todo.js add 'Việc có hạn' --han 2026-12-20`; `node todo.js add 'Việc không hạn'`; `node todo.js done 4`; `node todo.js list` | Hiện `#4 [x] Việc có hạn (hạn 2026-12-20)` và `#5 [ ] Việc không hạn`; việc cũ vẫn giữ định dạng cũ. |
| Bản lưu | `git diff --no-index ../ban_luu_b2.txt ../ban_sau_b2.txt` | Không có khác biệt, mã thoát 0. |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| `list` hiện hạn cho việc có hạn nhưng không thêm nhãn cho việc không hạn hoặc dữ liệu cũ | Giữ | `node kiem_tra.js 2` đạt 14/14; bản lưu cũ sau/before giống nhau. |
| Việc đã xong vẫn hiện hạn | Giữ | Chạy thật in `#4 [x] Việc có hạn (hạn 2026-12-20)`, khớp hợp đồng. |
| Không có kết quả agent để xét | Sửa | Antigravity không truy cập được; tự triển khai và ghi rõ sai khác này, không ghi nhận agent đã chạy. |

Số lượt gửi cho agent: 0 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: Không áp dụng | Sau khi xử lý: 14/14

## Bước 3: lệnh due

- Chế độ và mức hỏi trước đã dùng: Không dùng Antigravity; không truy cập được giao diện từ phiên này. Trong thiết kế đã chọn Planning và hỏi trước từng lệnh/thay đổi tệp.

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 3` | 20/20 đạt, gồm lệnh cũ và cả ba bước. |
| Diff | `git status --short`, `git diff --stat` | Trước khi ghi nhật ký, chỉ `todo.js` đổi; 25 dòng thêm, 2 dòng xóa. |
| Chạy thật | `node todo.js due 2026-12-10`; `node todo.js due` | Cả hai in việc #4 đã quá hạn với nhãn `, quá hạn` và việc #5 hạn hôm nay không có nhãn đó; mã thoát 0. Việc tương lai, không hạn và đã xong bị loại. |
| Bản lưu | `git diff --no-index ../ban_luu_b3.txt ../ban_sau_b3.txt` | Không có khác biệt, mã thoát 0. |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| `due` lọc đúng, xếp theo hạn và đánh dấu hạn nhỏ hơn ngày truy vấn | Giữ | Lệnh thật cho ra #4 trước #5; chỉ #4 có `, quá hạn`; `node kiem_tra.js 3` đạt 20/20. |
| `due` không có tham số dùng ngày máy và lệnh chỉ đọc | Giữ | Chạy `node todo.js due` chọn việc đến hạn hôm nay; kiểm tra suite xác nhận JSON không đổi. |
| Hai ca ngoài bộ test: ngày nhuận thật và tên rỗng khi có `--han` | Giữ | `2024-02-29` được nhận; tên rỗng báo một dòng, mã 1 và JSON không đổi, phù hợp lịch và hợp đồng tên việc cũ. |
| Không có kết quả agent để xét | Sửa | Antigravity không truy cập được; tự triển khai và ghi rõ sai khác này, không ghi nhận agent đã chạy. |

Số lượt gửi cho agent: 0 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: Không áp dụng | Sau khi xử lý: 20/20
