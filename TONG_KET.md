# Tổng kết

Họ tên: Chưa cung cấp
Lớp: Chưa cung cấp

## 1. Số liệu

| Bước | Số lượt gửi cho agent | Số lần quay lui | Bộ kiểm tra lúc agent báo xong | Bộ kiểm tra sau xử lý | Tệp bị đổi ngoài `todo.js` |
|---|---|---|---|---|---|
| 1: add có hạn | 0 (không truy cập được Antigravity) | 0 | Không áp dụng | 10/10 | Không có agent; `NHAT_KY.md` được điền theo yêu cầu. |
| 2: list hiện hạn | 0 (không truy cập được Antigravity) | 0 | Không áp dụng | 14/14 | Không có agent; `NHAT_KY.md` được điền theo yêu cầu. |
| 3: lệnh due | 0 (không truy cập được Antigravity) | 0 | Không áp dụng | 20/20 | Không có agent; `NHAT_KY.md` được điền theo yêu cầu. |

## 2. Thử phá bản cuối

Ít nhất 2 tình huống ngoài bộ kiểm tra. Mỗi tình huống: lệnh, kết quả, và quyết định.

| Tình huống | Lệnh đã chạy | Kết quả | Quyết định (Giữ, Sửa, Loại bỏ) và vì sao |
|---|---|---|---|
| Ngày nhuận hợp lệ | `node todo.js add "Ngày nhuận" --han 2024-02-29` | In `Đã thêm #9: Ngày nhuận (hạn 2024-02-29)`; lưu `due` đúng. | Giữ; ngày có thật được chấp nhận. |
| Tên rỗng khi có hạn | `node todo.js add "" --han 2026-12-25` | In `Tên việc không được rỗng.`, mã 1; so sánh xác nhận `todos.json` không đổi. | Giữ; quy tắc tên rỗng của hợp đồng cũ vẫn được giữ. |

## 3. Dự đoán so với thực tế

Quay lại mục 4 của `THIET_KE.md`. Với mỗi rủi ro bạn đoán: nó có xảy ra không, bạn thấy bằng lệnh nào. Rồi nêu **một rủi ro thực tế xảy ra mà bạn không đoán**.

| Rủi ro đã đoán | Có xảy ra không | Bằng chứng |
|---|---|---|
| Ngày có dạng đúng nhưng không có thật bị bộ phân tích tự chuẩn hóa | Không | `node kiem_tra.js 1` đạt; chạy `add ... --han 2026-02-30` báo lỗi mã 1 và giữ nguyên JSON. |
| Tách `--han` làm hỏng `add` cũ hoặc tên nhiều từ | Không | `node kiem_tra.js 1` đạt 10/10; nhánh add cũ giữ nguyên và tên nhiều từ được giữ đủ. |
| Dữ liệu cũ không có `due` làm `list`/`due` sập | Không | `node kiem_tra.js 2` đạt 14/14; các bản lưu từ fixture cũ giống hệt trước/sau từng bước. |
| `due` đưa việc đã xong/không hạn vào kết quả hoặc sắp sai | Không | `node kiem_tra.js 3` đạt 20/20; chạy thật xếp hạn 2026-12-09 trước 2026-12-10, chỉ hạn trước ngày truy vấn có nhãn quá hạn. |
| `due` ghi ngược JSON hoặc dùng sai ngày hôm nay | Không | Test chỉ đọc đạt; `node todo.js due` với ngày máy 2026-12-10 lấy việc hôm nay và giữ nguyên dữ liệu. |

Rủi ro không đoán trước: không thể truy cập giao diện Antigravity trong phiên này, nên không thể giao/duyệt thay đổi như thiết kế; cả ba bước phải tự triển khai và ghi rõ lượt agent là không áp dụng.

## 4. Một lần "đã xong" nhưng chưa đúng

Kể một lần agent báo xong (hoặc bạn tưởng đã xong) mà kiểm ra chưa đúng hoặc làm thừa: bạn thấy qua nguồn nào (bộ kiểm tra, diff hay chạy thật), và nếu chỉ đọc lời agent thì có phát hiện không.

Trong ví dụ bàn giao ở Bài 4, báo cáo agent nói `Chạy thử, các test đều qua.` nhưng `ket_qua_lenh.txt` ghi `TypeError: Cannot read properties of undefined (reading 'id')`; lần tự chạy cho kết quả `NEXT_EMPTY_EXIT=1`. Nếu chỉ đọc lời báo hoàn thành thì không phát hiện lỗi trạng thái rỗng, cần đối chiếu đầu ra chạy thật.

## 5. Nếu làm lại

Viết 3 điều bạn sẽ đổi (ở khung, ở cách chia bước, hoặc ở cách kiểm), mỗi điều một câu và nêu lý do dựa trên điều bạn thấy khi làm.

1. Nếu làm lại, mình sẽ xác nhận khả năng truy cập Antigravity trước khi bắt đầu; việc không có giao diện khiến không thể thực hiện phần agent và phải tự triển khai cả ba bước.
2. Mình sẽ đưa kiểm tra tên rỗng khi thêm hạn vào bộ kiểm tra chính; lần này phải tự nghĩ thêm ca đó dù ứng xử đúng.
3. Mình sẽ giữ các bản lưu và kiểm tra dữ liệu cũ sau từng bước; so sánh trước/sau giúp bắt thay đổi ngoài ý muốn mà test tính năng mới có thể bỏ sót.

## 6. Kết quả cuối

Dán vào đây: kết quả `git log --oneline` và dòng cuối của `node kiem_tra.js` (phải `20/20`).

```
Kết quả `git log --oneline` và `node kiem_tra.js` được ghi nhận sau commit Tổng kết; bộ kiểm tra cuối: 20/20 tình huống đạt.
```
