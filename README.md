# Vở chữ Hán HSK 2

Web học và ôn tiếng Trung mỗi ngày, theo từ vựng HSK 2 bản 3.0 (200 từ mới) và 300 từ HSK 1 để ôn nền.

## Mở web

Bấm đúp vào `index.html` (nên dùng Chrome). Không cần cài gì.

Mạng chỉ cần cho phần nét chữ và phông chữ giao diện.

## Cách học mỗi ngày

1. Mở trang **Hôm nay**, bấm **Bắt đầu học**.
2. Với từ mới: nhìn chữ, đọc mẹo nhớ, đọc to câu ví dụ, rồi trả lời 3 kiểu câu hỏi.
3. Từ cũ tự quay lại sau 1, 2, 4, 8, 16, 35, 70 ngày. Trả lời sai thì gặp lại vào hôm sau.
4. Còn thời gian thì vào **Luyện thêm** hoặc **Bài đọc**.

## Lưu ý

- Tiến độ lưu trong trình duyệt. Vào **Cài đặt** để lưu ra tệp hoặc chuyển sang máy khác.
- Mẹo nhớ giúp dễ nhớ mặt chữ, không phải lúc nào cũng là nguồn gốc thật của chữ.

## Sửa hoặc thêm nội dung

| Tệp | Nội dung |
| --- | --- |
| `js/data-hsk2.js` | 200 từ HSK 2: pinyin, Hán Việt, nghĩa, mẹo nhớ, câu ví dụ; chủ đề |
| `js/data-hsk1.js` | 300 từ HSK 1 |
| `js/extra.js` | Chữ dễ nhầm, bài đọc, từ gần nghĩa |
| `js/app.js` | Bài học, lịch ôn, các trang |

Sau khi sửa dữ liệu, kiểm tra bằng `node scripts/check-data.js`.

## Nguồn

- Danh sách từ: đại cương HSK 3.0, đối chiếu qua [StudyCLI HSK 1](https://studycli.org/chinese-tools/hsk-1-vocabulary/) và [HSK 2](https://studycli.org/chinese-tools/hsk-2-vocabulary/).
- Nghĩa tiếng Việt, mẹo nhớ, câu ví dụ và bài đọc được soạn riêng cho web này.
- Nét chữ: [Hanzi Writer](https://hanziwriter.org).
