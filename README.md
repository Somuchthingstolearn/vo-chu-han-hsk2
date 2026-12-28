# Vở chữ Hán HSK 1–9

Web học và ôn tiếng Trung mỗi ngày, theo đại cương HSK 3.0 công bố tháng 11/2025: 11.076 từ và 380 bài ngữ pháp từ HSK 1 đến HSK 9.

Mở trên mạng: https://somuchthingstolearn.github.io/vo-chu-han-hsk2/

## Mở web

Bấm đúp vào `index.html` (nên dùng Chrome). Không cần cài gì.

Mạng chỉ cần cho phần nét chữ và phông chữ giao diện.

## Cách học mỗi ngày

1. Mở trang **Hôm nay**, bấm **Bắt đầu học**.
2. Với từ mới: nhìn chữ, đọc mẹo nhớ, đọc to câu ví dụ, rồi trả lời 3 kiểu câu hỏi.
3. Từ cũ tự quay lại sau 1, 2, 4, 8, 16, 35, 70 ngày. Trả lời sai thì gặp lại vào hôm sau.
4. Vào **Thư viện** để tra từ, học theo bài và xem ngữ pháp từng cấp. Đổi cấp học hằng ngày trong **Cài đặt**.
5. Còn thời gian thì vào **Luyện thêm** hoặc **Bài đọc**.

## Lưu ý

- Tiến độ lưu trong trình duyệt. Vào **Cài đặt** để lưu ra tệp hoặc chuyển sang máy khác.
- Mẹo nhớ giúp dễ nhớ mặt chữ, không phải lúc nào cũng là nguồn gốc thật của chữ.

## Sửa hoặc thêm nội dung

| Tệp | Nội dung |
| --- | --- |
| `js/data-hsk2.js` | 200 từ HSK 2: pinyin, Hán Việt, nghĩa, mẹo nhớ, câu ví dụ; chủ đề |
| `js/data-hsk1.js` | 300 từ HSK 1 |
| `js/data-hsk3.js` … `js/data-hsk7.js` | Từ HSK 3–9 (7 là cấp 7–9), do script tạo |
| `content/grammar-*.txt` | Bài ngữ pháp, sửa ở đây |
| `content/hanviet.txt` | Âm Hán Việt của từng chữ |
| `js/extra.js` | Chữ dễ nhầm, bài đọc, từ gần nghĩa |
| `js/app.js` | Bài học, lịch ôn, các trang |
| `js/library.js` | Thư viện từ vựng và ngữ pháp |

Sau khi sửa tệp trong `content/`, tạo lại dữ liệu bằng `python3 scripts/build-data.py <thư mục nguồn>`. Thư mục nguồn chứa `vi.txt` (tệp `Vietnamese.txt`) và `g1.json` … `g7-9.json` (ngữ pháp) lấy từ repo krmanik/HSK-3.0.

Sau khi sửa dữ liệu, kiểm tra bằng `node scripts/check-data.js`.

## Nguồn

- Danh sách từ: đại cương HSK 3.0, đối chiếu qua [StudyCLI HSK 1](https://studycli.org/chinese-tools/hsk-1-vocabulary/) và [HSK 2](https://studycli.org/chinese-tools/hsk-2-vocabulary/).
- Từ vựng HSK 3–9 và danh mục ngữ pháp gốc: [krmanik/HSK-3.0](https://github.com/krmanik/HSK-3.0), giấy phép [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Các tệp `js/data-hsk3.js` … `js/data-hsk7.js` đã được sửa đổi (gộp mục trùng, thêm âm Hán Việt) và giữ cùng giấy phép.
- Giải thích và ví dụ ngữ pháp được soạn riêng, không chép từ giáo trình.
- Nghĩa tiếng Việt của HSK 1–2, mẹo nhớ, câu ví dụ và bài đọc được soạn riêng cho web này.
- Nét chữ: [Hanzi Writer](https://hanziwriter.org).
