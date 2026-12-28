# 0.1% better

Web học và ôn tiếng Trung mỗi ngày, theo đại cương HSK 3.0 công bố tháng 11/2025: 11.076 từ và 383 bài ngữ pháp từ HSK 1 đến HSK 9.

Mở trên mạng: https://somuchthingstolearn.github.io/vo-chu-han-hsk2/

## Mở web

Bấm đúp vào `index.html` (nên dùng Chrome). Không cần cài gì.

Mạng chỉ cần cho nét chữ, hình minh họa, video và phông chữ giao diện. Không có mạng thì hình đổi thành emoji của máy.

## Cách học mỗi ngày

1. Mở trang **Hôm nay**, bấm **Bắt đầu học**.
2. Với từ mới: nhìn chữ, đọc mẹo nhớ, đọc to câu ví dụ, rồi trả lời 3 kiểu câu hỏi.
3. Từ cũ tự quay lại sau 1, 2, 4, 8, 16, 35, 70 ngày. Trả lời sai thì gặp lại vào hôm sau.
4. Vào **Thư viện** để tra từ, học theo bài và xem ngữ pháp từng cấp. Đổi cấp học hằng ngày trong **Cài đặt**.
5. Còn thời gian thì vào **Luyện tập** hoặc **Bài đọc**.
6. Mở **Nhật ký học** (trong Luyện tập) để xem lại từng ngày đã học gì và học tiếp bài đang dở.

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
| `content/hsk3-a.txt`, `content/hsk3-b.txt` | Mẹo nhớ và câu ví dụ HSK 3, sửa ở đây |
| `js/examples-hsk3.js` | Mẹo nhớ và câu ví dụ HSK 3 kèm pinyin, do script tạo |
| `content/hanviet.txt` | Âm Hán Việt của từng chữ |
| `js/extra.js` | Chữ dễ nhầm, bài đọc, từ gần nghĩa |
| `js/app.js` | Bài học, lịch ôn, các trang |
| `js/play.js` | Ghép hình, video, đoạn chat |
| `js/stories.js` | Truyện hoạt hình nhỏ tự viết, danh sách hoạt hình YouTube, sửa ở đây |
| `js/listen.js` | Nghe thụ động: xem truyện, nghe nền, phản xạ nhanh, hoạt hình |
| `js/pictures.js` | Hình (emoji) cho từ, danh sách video YouTube, chữ viết tắt |
| `js/scenes.js` | Cảnh minh họa ghép 1–4 hình cho từ HSK, sửa hình ở đây |
| `content/slang.txt`, `content/chats.txt` | Từ giới trẻ và đoạn chat, sửa ở đây |
| `js/data-slang.js` | Từ giới trẻ và đoạn chat kèm pinyin, do script tạo |
| `js/topics.js` | Từ vựng và ngữ pháp từng bài: HSK 1–3 theo giáo trình, HSK 4–9 xếp tự động |
| `js/grammar-vi.js` | Nghĩa tiếng Việt của câu đúng trong Dễ sai và ví dụ trong khung cấu trúc |
| `js/book-extra.js` | Từ có trong giáo trình nhưng ngoài danh sách từ của cấp |
| `js/flash.js` | Flashcard ghi nhớ và icon thử nhanh |
| `js/examples-hsk1.js` | Ví dụ HSK 1 và nghĩa ngắn dưới từng từ trong câu |
| `js/grammar-frames.js` | Khung công thức, từ hay đi kèm và lỗi dễ sai của ngữ pháp |
| `js/grammar-marks.js` | Pinyin và phần tô màu cấu trúc ngữ pháp |
| `js/ime.js` | Bộ gõ pinyin: dấu thanh, thanh chọn chữ |
| `js/resume.js` | Lưu phần đang học dở để học tiếp |
| `js/game.js` | Game chạy nhảy gõ chữ, 4 cấp |
| `js/library.js` | Thư viện từ vựng và ngữ pháp |

Sau khi sửa tệp trong `content/`, tạo lại dữ liệu bằng `python3 scripts/build-data.py <thư mục nguồn>`. Thư mục nguồn chứa `vi.txt` (tệp `Vietnamese.txt`) và `g1.json` … `g7-9.json` (ngữ pháp) lấy từ repo krmanik/HSK-3.0.

Sau khi sửa dữ liệu, kiểm tra bằng `node scripts/check-data.js`.

## Nguồn

- Danh sách từ: đại cương HSK 3.0, đối chiếu qua [StudyCLI HSK 1](https://studycli.org/chinese-tools/hsk-1-vocabulary/) và [HSK 2](https://studycli.org/chinese-tools/hsk-2-vocabulary/).
- Thứ tự bài từ vựng và ngữ pháp HSK 1–3: theo giáo trình 新HSK教程 1–3 (NXB Nghiên cứu và Giảng dạy Ngoại ngữ, 2026), đối chiếu từ mới từng bài qua [ChineseMockTest](https://chinesemocktest.com/course/hsk2/lesson-1). Tên bài do web tự đặt; web không liên kết với nhà xuất bản.
- Từ vựng HSK 3–9 và danh mục ngữ pháp gốc: [krmanik/HSK-3.0](https://github.com/krmanik/HSK-3.0), giấy phép [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Các tệp `js/data-hsk3.js` … `js/data-hsk7.js` đã được sửa đổi (gộp mục trùng, thêm âm Hán Việt) và giữ cùng giấy phép.
- Từ giới trẻ: tự soạn, tham khảo các danh sách từ thịnh hành trên mạng đến tháng 12/2026. Từ mạng đổi nghĩa nhanh nên cần xem lại hằng năm.
- Video là của các kênh YouTube được ghi tên, web chỉ nhúng trình phát.
- Giải thích và ví dụ ngữ pháp được soạn riêng, không chép từ giáo trình.
- Nghĩa tiếng Việt của HSK 1–2, mẹo nhớ, câu ví dụ và bài đọc được soạn riêng cho web này.
- Hình minh họa: [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) của Microsoft, giấy phép MIT, tải qua gói [@lobehub/fluent-emoji-3d](https://github.com/lobehub/fluent-emoji).
- Nét chữ: [Hanzi Writer](https://hanziwriter.org).

## Gõ pinyin như bàn phím máy Mac

Gõ số sau mỗi âm tiết: `xue2xi2` thành xuéxí. Số 1 đến 4 là bốn thanh, 5 là thanh nhẹ (có thể bỏ qua), `v` là ü. Sau đó chọn chữ bằng phím cách, phím mũi tên, Enter hoặc bấm vào chữ; gõ số khác là đổi dấu ngay, bấm vào một âm (hoặc nhấn Tab) để đổi dấu âm đó.
