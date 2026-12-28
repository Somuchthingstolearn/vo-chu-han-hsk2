// 300 từ HSK 1 (bản 3.0) để ôn nền. Mỗi mục: chữ|pinyin|Hán Việt|nghĩa
const HSK1_RAW = `
爱|ài|ái|yêu
八|bā|bát|số 8
爸爸|bàba|bá bá|bố
吧|ba|ba|nhé, đi (đề nghị)
白天|báitiān|bạch thiên|ban ngày
百|bǎi|bách|trăm
半|bàn|bán|một nửa
包子|bāozi|bao tử|bánh bao
杯子|bēizi|bôi tử|cái cốc
本|běn|bản|quyển (lượng từ)
边|biān|biên|bên, phía
病|bìng|bệnh|bệnh, ốm
不|bù|bất|không
不客气|búkèqi|bất khách khí|đừng khách sáo
不要|búyào|bất yếu|đừng; không cần
菜|cài|thái|món ăn; rau
茶|chá|trà|trà
唱|chàng|xướng|hát
超市|chāoshì|siêu thị|siêu thị
车|chē|xa|xe
吃|chī|ngật|ăn
出租车|chūzūchē|xuất tô xa|xe taxi
穿|chuān|xuyên|mặc
打电话|dǎdiànhuà|đả điện thoại|gọi điện thoại
大|dà|đại|to, lớn
大家|dàjiā|đại gia|mọi người
大学|dàxué|đại học|trường đại học
大学生|dàxuéshēng|đại học sinh|sinh viên
到|dào|đáo|đến, tới
的|de|đích|của (trợ từ)
第|dì|đệ|thứ (thứ nhất, thứ hai)
弟弟|dìdi|đệ đệ|em trai
点|diǎn|điểm|giờ (mấy giờ)
店|diàn|điếm|cửa hàng, tiệm
电话|diànhuà|điện thoại|điện thoại
电脑|diànnǎo|điện não|máy tính
电视|diànshì|điện thị|ti vi
电影|diànyǐng|điện ảnh|phim
电影院|diànyǐngyuàn|điện ảnh viện|rạp chiếu phim
东西|dōngxi|đông tây|đồ vật
都|dōu|đô|đều
读|dú|độc|đọc
读书|dúshū|độc thư|đọc sách; đi học
对|duì|đối|đúng
对不起|duìbuqǐ|đối bất khởi|xin lỗi
多|duō|đa|nhiều
多少|duōshao|đa thiểu|bao nhiêu
儿子|érzi|nhi tử|con trai (của bố mẹ)
二|èr|nhị|số 2
饭|fàn|phạn|cơm
饭店|fàndiàn|phạn điếm|nhà hàng
房间|fángjiān|phòng gian|căn phòng
非常|fēicháng|phi thường|vô cùng
飞机|fēijī|phi cơ|máy bay
分|fēn|phân|phút; điểm; xu
分钟|fēnzhōng|phân chung|phút (thời lượng)
高兴|gāoxìng|cao hứng|vui mừng
歌|gē|ca|bài hát
哥哥|gēge|ca ca|anh trai
个|gè|cá|cái, người (lượng từ)
给|gěi|cấp|cho, đưa cho
公司|gōngsī|công ty|công ty
工作|gōngzuò|công tác|công việc, làm việc
狗|gǒu|cẩu|con chó
贵|guì|quý|đắt
国|guó|quốc|quốc gia
还|hái|hoàn|vẫn, còn
孩子|háizi|hài tử|đứa trẻ, con cái
汉语|hànyǔ|Hán ngữ|tiếng Hán
汉字|hànzì|Hán tự|chữ Hán
好|hǎo|hảo|tốt
好吃|hǎochī|hảo ngật|ngon
好看|hǎokàn|hảo khán|đẹp, dễ nhìn
好听|hǎotīng|hảo thính|hay, êm tai
好玩儿|hǎowánr|hảo ngoạn nhi|vui, thú vị
号|hào|hiệu|số; ngày (trong tháng)
喝|hē|hát|uống
和|hé|hòa|và
很|hěn|ngận|rất
后|hòu|hậu|sau
回|huí|hồi|về, trở về
会|huì|hội|biết (làm gì); sẽ
火车|huǒchē|hỏa xa|tàu hỏa
鸡蛋|jīdàn|kê đản|trứng gà
几|jǐ|kỷ|mấy
家|jiā|gia|nhà
家人|jiārén|gia nhân|người nhà
见|jiàn|kiến|gặp
件|jiàn|kiện|chiếc, sự việc (lượng từ)
饺子|jiǎozi|giảo tử|sủi cảo
叫|jiào|khiếu|gọi, tên là
姐姐|jiějie|thư thư|chị gái
今年|jīnnián|kim niên|năm nay
今天|jīntiān|kim thiên|hôm nay
九|jiǔ|cửu|số 9
觉得|juéde|giác đắc|cảm thấy
开|kāi|khai|mở
开车|kāichē|khai xa|lái xe
看|kàn|khán|nhìn, xem
看病|kànbìng|khán bệnh|khám bệnh
看见|kànjiàn|khán kiến|nhìn thấy
可以|kěyǐ|khả dĩ|có thể, được phép
课|kè|khóa|bài học, tiết học
口|kǒu|khẩu|miệng; người (trong nhà)
块|kuài|khối|đồng (tiền); miếng
来|lái|lai|đến, lại
老师|lǎoshī|lão sư|giáo viên
了|le|liễu|rồi (trợ từ)
冷|lěng|lãnh|lạnh
里|lǐ|lý|trong
两|liǎng|lưỡng|hai (đi với lượng từ)
零|líng|linh|số 0
六|liù|lục|số 6
妈妈|māma|ma ma|mẹ
吗|ma|ma|không? (từ để hỏi)
买|mǎi|mãi|mua
卖|mài|mại|bán
忙|máng|mang|bận
猫|māo|miêu|con mèo
没关系|méiguānxi|một quan hệ|không sao đâu
没事|méishì|một sự|không có việc gì
没有|méiyǒu|một hữu|không có
妹妹|mèimei|muội muội|em gái
们|men|môn|(số nhiều chỉ người)
米饭|mǐfàn|mễ phạn|cơm trắng
面包|miànbāo|diện bao|bánh mì
面条儿|miàntiáor|diện điều nhi|sợi mì, mì
明年|míngnián|minh niên|sang năm
明天|míngtiān|minh thiên|ngày mai
名字|míngzi|danh tự|tên
哪|nǎ|ná|nào
哪个|nǎge|ná cá|cái nào
哪里|nǎlǐ|ná lý|ở đâu
哪儿|nǎr|ná nhi|chỗ nào, đâu
哪些|nǎxiē|ná ta|những cái nào
那|nà|na|kia, đó
那边|nàbiān|na biên|bên kia
那个|nàge|na cá|cái kia
那里|nàlǐ|na lý|ở kia
那儿|nàr|na nhi|chỗ kia
那些|nàxiē|na ta|những cái kia
男|nán|nam|nam
男朋友|nánpéngyou|nam bằng hữu|bạn trai
呢|ne|ni|thế còn...? (trợ từ)
能|néng|năng|có thể (có khả năng)
你|nǐ|nhĩ|bạn
你好|nǐhǎo|nhĩ hảo|xin chào
你们|nǐmen|nhĩ môn|các bạn
年|nián|niên|năm
您|nín|nâm|ngài, ông, bà (kính trọng)
牛奶|niúnǎi|ngưu nãi|sữa bò
女|nǚ|nữ|nữ
女儿|nǚ'ér|nữ nhi|con gái (của bố mẹ)
女朋友|nǚpéngyou|nữ bằng hữu|bạn gái
女士|nǚshì|nữ sĩ|quý bà, quý cô
朋友|péngyou|bằng hữu|bạn bè
便宜|piányi|tiện nghi|rẻ
漂亮|piàoliang|phiêu lượng|xinh đẹp
苹果|píngguǒ|bình quả|quả táo
七|qī|thất|số 7
起床|qǐchuáng|khởi sàng|ngủ dậy
千|qiān|thiên|nghìn
前|qián|tiền|trước
钱|qián|tiền|tiền
请|qǐng|thỉnh|mời, xin
请问|qǐngwèn|thỉnh vấn|xin hỏi
去|qù|khứ|đi (đến đâu)
去年|qùnián|khứ niên|năm ngoái
热|rè|nhiệt|nóng
人|rén|nhân|người
认识|rènshi|nhận thức|quen biết
日|rì|nhật|ngày; mặt trời
三|sān|tam|số 3
商店|shāngdiàn|thương điếm|cửa hàng
上|shàng|thượng|trên; lên
上班|shàngbān|thượng ban|đi làm
上课|shàngkè|thượng khóa|vào học, lên lớp
上午|shàngwǔ|thượng ngọ|buổi sáng (trước trưa)
上学|shàngxué|thượng học|đi học
少|shǎo|thiểu|ít
谁|shéi|thùy|ai
什么|shénme|thập ma|cái gì
生病|shēngbìng|sinh bệnh|bị ốm
十|shí|thập|số 10
时候|shíhou|thời hậu|lúc, khi
时间|shíjiān|thời gian|thời gian
事|shì|sự|việc
是|shì|thị|là
手机|shǒujī|thủ cơ|điện thoại di động
书|shū|thư|sách
书店|shūdiàn|thư điếm|hiệu sách
水|shuǐ|thủy|nước
水果|shuǐguǒ|thủy quả|hoa quả
睡|shuì|thụy|ngủ
睡觉|shuìjiào|thụy giác|đi ngủ
说|shuō|thuyết|nói
说话|shuōhuà|thuyết thoại|nói chuyện
四|sì|tứ|số 4
岁|suì|tuế|tuổi
他|tā|tha|anh ấy
它|tā|tha|nó (đồ vật, con vật)
她|tā|tha|cô ấy
他们|tāmen|tha môn|họ (có nam)
它们|tāmen|tha môn|chúng nó (vật)
她们|tāmen|tha môn|các cô ấy
太|tài|thái|quá, lắm
天|tiān|thiên|trời; ngày
天气|tiānqì|thiên khí|thời tiết
听|tīng|thính|nghe
听见|tīngjiàn|thính kiến|nghe thấy
同学|tóngxué|đồng học|bạn học
外|wài|ngoại|ngoài
外边|wàibian|ngoại biên|phía ngoài
玩|wán|ngoạn|chơi
晚|wǎn|vãn|muộn
晚饭|wǎnfàn|vãn phạn|bữa tối
晚上|wǎnshang|vãn thượng|buổi tối
喂|wèi|uy|a lô
问|wèn|vấn|hỏi
问题|wèntí|vấn đề|câu hỏi, vấn đề
我|wǒ|ngã|tôi
我们|wǒmen|ngã môn|chúng tôi
五|wǔ|ngũ|số 5
午饭|wǔfàn|ngọ phạn|bữa trưa
喜欢|xǐhuan|hỉ hoan|thích
下|xià|hạ|dưới; xuống
下雨|xiàyǔ|hạ vũ|mưa rơi, trời mưa
下班|xiàbān|hạ ban|tan làm
下课|xiàkè|hạ khóa|tan học
下午|xiàwǔ|hạ ngọ|buổi chiều
先生|xiānsheng|tiên sinh|ông, anh (lịch sự)
现在|xiànzài|hiện tại|bây giờ
想|xiǎng|tưởng|muốn; nghĩ
小|xiǎo|tiểu|nhỏ
小朋友|xiǎopéngyou|tiểu bằng hữu|bạn nhỏ
小时|xiǎoshí|tiểu thời|tiếng đồng hồ
小学|xiǎoxué|tiểu học|trường tiểu học
小学生|xiǎoxuéshēng|tiểu học sinh|học sinh tiểu học
些|xiē|ta|vài, những
写|xiě|tả|viết
谢谢|xièxie|tạ tạ|cảm ơn
新|xīn|tân|mới
星期|xīngqī|tinh kỳ|tuần lễ, thứ
星期日|xīngqīrì|tinh kỳ nhật|Chủ nhật (văn viết)
星期天|xīngqītiān|tinh kỳ thiên|Chủ nhật (văn nói)
休息|xiūxi|hưu tức|nghỉ ngơi
学|xué|học|học
学生|xuésheng|học sinh|học sinh
学习|xuéxí|học tập|học tập
学校|xuéxiào|học hiệu|trường học
雪|xuě|tuyết|tuyết
要|yào|yếu|muốn, cần
也|yě|dã|cũng
一|yī|nhất|số 1
衣服|yīfu|y phục|quần áo
医生|yīshēng|y sinh|bác sĩ
医院|yīyuàn|y viện|bệnh viện
一半|yíbàn|nhất bán|một nửa, phân nửa
一下|yíxià|nhất hạ|một chút (làm thử)
椅子|yǐzi|ỷ tử|cái ghế
一点儿|yìdiǎnr|nhất điểm nhi|một ít
一些|yìxiē|nhất ta|một vài
有|yǒu|hữu|có
有的|yǒude|hữu đích|có cái, có người
有点儿|yǒudiǎnr|hữu điểm nhi|hơi, có chút
有些|yǒuxiē|hữu ta|một số
雨|yǔ|vũ|mưa
元|yuán|nguyên|tệ (nhân dân tệ)
月|yuè|nguyệt|tháng; mặt trăng
再|zài|tái|lại, lần nữa
在|zài|tại|ở; đang
再见|zàijiàn|tái kiến|tạm biệt
早|zǎo|tảo|sớm
早饭|zǎofàn|tảo phạn|bữa sáng
早上|zǎoshang|tảo thượng|sáng sớm
怎么|zěnme|chẩm ma|làm thế nào
怎么样|zěnmeyàng|chẩm ma dạng|như thế nào
找|zhǎo|trảo|tìm
这|zhè|giá|này, đây
这边|zhèbiān|giá biên|bên này
这个|zhège|giá cá|cái này
这里|zhèlǐ|giá lý|ở đây
这儿|zhèr|giá nhi|chỗ này
这些|zhèxiē|giá ta|những cái này
真|zhēn|chân|thật là
正在|zhèngzài|chính tại|đang (làm gì)
只|zhī|chích|con (lượng từ con vật)
知道|zhīdào|tri đạo|biết (thông tin)
中国|zhōngguó|Trung Quốc|Trung Quốc
中文|zhōngwén|Trung văn|tiếng Trung
中午|zhōngwǔ|trung ngọ|buổi trưa
中学|zhōngxué|trung học|trường trung học
中学生|zhōngxuéshēng|trung học sinh|học sinh trung học
住|zhù|trú|ở, sống
桌子|zhuōzi|trác tử|cái bàn
字|zì|tự|chữ
昨天|zuótiān|tạc thiên|hôm qua
坐|zuò|tọa|ngồi; đi (xe)
做|zuò|tố|làm
做饭|zuòfàn|tố phạn|nấu cơm
`;
