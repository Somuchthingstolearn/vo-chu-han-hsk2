// Câu ví dụ HSK 1 cho những từ chưa có trong bài ngữ pháp và bài đọc: chữ|câu|pinyin|dịch
const HSK1_EX = `
白天|他 白天 工作 ， 晚上 学习 。|tā báitiān gōngzuò , wǎnshang xuéxí .|Ban ngày anh ấy đi làm, buổi tối học.
百|这 件 衣服 三 百 块 。|zhè jiàn yīfu sān bǎi kuài .|Bộ quần áo này ba trăm tệ.
包子|我 早上 吃 两 个 包子 。|wǒ zǎoshang chī liǎng ge bāozi .|Buổi sáng tôi ăn hai cái bánh bao.
不客气|不客气 ， 我们 是 朋友 。|búkèqi , wǒmen shì péngyou .|Đừng khách sáo, chúng ta là bạn mà.
出租车|我们 坐 出租车 去 吧 。|wǒmen zuò chūzūchē qù ba .|Chúng ta đi taxi nhé.
大学生|我 哥哥 是 大学生 。|wǒ gēge shì dàxuéshēng .|Anh trai tôi là sinh viên.
电影院|电影院 在 商店 后边 。|diànyǐngyuàn zài shāngdiàn hòubian .|Rạp chiếu phim ở phía sau cửa hàng.
读书|她 很 喜欢 读书 。|tā hěn xǐhuan dúshū .|Cô ấy rất thích đọc sách.
儿子|他 儿子 今年 五 岁 。|tā érzi jīnnián wǔ suì .|Con trai anh ấy năm nay năm tuổi.
好听|这 个 歌 真 好听 。|zhè ge gē zhēn hǎotīng .|Bài hát này hay thật.
号|今天 几 号 ？|jīntiān jǐ hào ?|Hôm nay ngày mấy?
家人|我 很 想 家人 。|wǒ hěn xiǎng jiārén .|Tôi rất nhớ người nhà.
饺子|妈妈 做 的 饺子 很 好吃 。|māma zuò de jiǎozi hěn hǎochī .|Sủi cảo mẹ làm rất ngon.
看见|你 看见 我 的 手机 了 吗 ？|nǐ kànjiàn wǒ de shǒujī le ma ?|Bạn có thấy điện thoại của tôi không?
卖|这 个 店 卖 水果 。|zhè ge diàn mài shuǐguǒ .|Cửa hàng này bán hoa quả.
没关系|没关系 ， 我 不 忙 。|méiguānxi , wǒ bù máng .|Không sao, tôi không bận.
面包|我 想 买 一 个 面包 。|wǒ xiǎng mǎi yí ge miànbāo .|Tôi muốn mua một cái bánh mì.
哪里|你 住 在 哪里 ？|nǐ zhù zài nǎlǐ ?|Bạn sống ở đâu?
哪些|你 喜欢 吃 哪些 水果 ？|nǐ xǐhuan chī nǎxiē shuǐguǒ ?|Bạn thích ăn những loại quả nào?
那里|那里 有 一 个 书店 。|nàlǐ yǒu yí ge shūdiàn .|Ở đó có một hiệu sách.
那些|那些 书 是 谁 的 ？|nàxiē shū shì shéi de ?|Những quyển sách kia là của ai?
男朋友|她 男朋友 是 医生 。|tā nánpéngyou shì yīshēng .|Bạn trai cô ấy là bác sĩ.
你好|你好 ， 你 叫 什么 名字 ？|nǐhǎo , nǐ jiào shénme míngzi ?|Xin chào, bạn tên là gì?
女儿|我 女儿 在 睡觉 。|wǒ nǚ'ér zài shuìjiào .|Con gái tôi đang ngủ.
女朋友|他 没有 女朋友 。|tā méiyǒu nǚpéngyou .|Anh ấy không có bạn gái.
女士|那 个 女士 是 我 老师 。|nà ge nǚshì shì wǒ lǎoshī .|Người phụ nữ kia là cô giáo của tôi.
千|这 个 手机 三 千 块 。|zhè ge shǒujī sān qiān kuài .|Chiếc điện thoại này ba nghìn tệ.
上午|我 明天 上午 有 课 。|wǒ míngtiān shàngwǔ yǒu kè .|Sáng mai tôi có tiết học.
它|这 是 我 的 狗 ， 它 很 小 。|zhè shì wǒ de gǒu , tā hěn xiǎo .|Đây là con chó của tôi, nó rất nhỏ.
它们|它们 是 我 家 的 猫 。|tāmen shì wǒ jiā de māo .|Chúng là mèo nhà tôi.
听见|你 听见 了 吗 ？|nǐ tīngjiàn le ma ?|Bạn nghe thấy chưa?
外|门 外 有 一 个 人 。|mén wài yǒu yí ge rén .|Ngoài cửa có một người.
外边|外边 很 冷 ， 多 穿 衣服 。|wàibian hěn lěng , duō chuān yīfu .|Bên ngoài rất lạnh, mặc thêm áo vào.
晚饭|晚饭 我们 吃 面条儿 。|wǎnfàn wǒmen chī miàntiáor .|Bữa tối chúng tôi ăn mì.
喂|喂 ， 你 是 谁 ？|wèi , nǐ shì shéi ?|A lô, bạn là ai?
午饭|你 吃 午饭 了 吗 ？|nǐ chī wǔfàn le ma ?|Bạn ăn trưa chưa?
小朋友|小朋友 ， 你 几 岁 了 ？|xiǎopéngyou , nǐ jǐ suì le ?|Cháu bé, cháu mấy tuổi rồi?
小学|我 弟弟 在 小学 读书 。|wǒ dìdi zài xiǎoxué dúshū .|Em trai tôi học ở trường tiểu học.
小学生|这些 小学生 很 高兴 。|zhèxiē xiǎoxuéshēng hěn gāoxìng .|Các em học sinh tiểu học này rất vui.
些|我 买 了 些 苹果 。|wǒ mǎi le xiē píngguǒ .|Tôi đã mua ít táo.
星期天|星期天 我 在 家 休息 。|xīngqītiān wǒ zài jiā xiūxi .|Chủ nhật tôi nghỉ ở nhà.
一半|苹果 你 吃 一半 吧 。|píngguǒ nǐ chī yíbàn ba .|Bạn ăn một nửa quả táo đi.
元|这 本 书 二十 元 。|zhè běn shū èrshí yuán .|Quyển sách này hai mươi tệ.
再见|老师 再见 ！|lǎoshī zàijiàn !|Chào thầy cô ạ!
早饭|你 早饭 吃 什么 ？|nǐ zǎofàn chī shénme ?|Bữa sáng bạn ăn gì?
这边|请 坐 这边 。|qǐng zuò zhèbiān .|Mời ngồi bên này.
中文|他 会 说 中文 。|tā huì shuō zhōngwén .|Anh ấy biết nói tiếng Trung.
中学|姐姐 在 中学 工作 。|jiějie zài zhōngxué gōngzuò .|Chị gái làm việc ở trường trung học.
中学生|我 妹妹 是 中学生 。|wǒ mèimei shì zhōngxuéshēng .|Em gái tôi là học sinh trung học.
鸡蛋|我 早上 吃 一 个 鸡蛋 。|wǒ zǎoshang chī yí ge jīdàn .|Buổi sáng tôi ăn một quả trứng gà.
男|我们 的 老师 是 男 的 。|wǒmen de lǎoshī shì nán de .|Thầy giáo của chúng tôi là nam.
女|那 个 女 学生 很 漂亮 。|nà ge nǚ xuésheng hěn piàoliang .|Bạn nữ sinh kia rất xinh.
爱|我 爱 我 的 家 。|wǒ ài wǒ de jiā .|Tôi yêu gia đình tôi.
唱|她 唱 歌 很 好听 。|tā chàng gē hěn hǎotīng .|Cô ấy hát rất hay.
什么|你 想 吃 什么 ？|nǐ xiǎng chī shénme ?|Bạn muốn ăn gì?
在|我 在 家 看 书 。|wǒ zài jiā kàn shū .|Tôi đọc sách ở nhà.
睡|他 睡 了 八 个 小时 。|tā shuì le bā ge xiǎoshí .|Anh ấy ngủ tám tiếng.
做|妈妈 做 的 菜 很 好吃 。|māma zuò de cài hěn hǎochī .|Món mẹ nấu rất ngon.
少|今天 人 很 少 。|jīntiān rén hěn shǎo .|Hôm nay rất ít người.
给|妈妈 给 我 买 了 一 本 书 。|māma gěi wǒ mǎi le yì běn shū .|Mẹ mua cho tôi một quyển sách.
国|你 是 哪 国 人 ？|nǐ shì nǎ guó rén ?|Bạn là người nước nào?
下课|我们 四 点 下课 。|wǒmen sì diǎn xiàkè .|Chúng tôi tan học lúc bốn giờ.
下班|爸爸 六 点 下班 。|bàba liù diǎn xiàbān .|Bố tan làm lúc sáu giờ.
电脑|这 是 我 的 新 电脑 。|zhè shì wǒ de xīn diànnǎo .|Đây là máy tính mới của tôi.
医院|妈妈 在 医院 工作 。|māma zài yīyuàn gōngzuò .|Mẹ làm việc ở bệnh viện.
后|三 天 后 我 去 北京 。|sān tiān hòu wǒ qù Běijīng .|Ba ngày sau tôi đi Bắc Kinh.
年|我 学 了 一 年 汉语 。|wǒ xué le yì nián hànyǔ .|Tôi đã học tiếng Trung một năm.
`;
// Nghĩa ngắn hiện dưới từng từ trong câu, cho hư từ và những cụm không nằm trong danh sách từ. "chữ:pinyin" khi một chữ có nhiều âm
const GLOSS = Object.fromEntries(`多了=hơn nhiều|不比=không hơn|一九九零=1990|科技界=giới khoa học công nghệ|疑=nghi ngờ|七上八下=thấp thỏm|看头儿=cái đáng xem|致以=gửi tới|的=của|地:de=một cách|得:de=(mức độ)|了=rồi|着=đang|过:guo=đã từng|吗=phải không|呢=nhỉ, thì|吧=nhé, đi|啊=à|个=cái|们=(số nhiều)|把=đem|被=bị|是=là|在=ở, đang|有=có|就=thì, liền|才=mới|会:huì=biết, sẽ|要=muốn, cần|想=muốn, nhớ|点=giờ|几=mấy|本=quyển|件=chiếc|条=(dài)|张=tờ, chiếc|只:zhī=con|只:zhǐ=chỉ|块=tệ|口=miệng, người|位=vị|名=người|次=lần|些=một ít|第=thứ|和=và|跟=với|给=cho|对=đúng, với|从=từ|到=đến|比=so với|让=để, bảo|打=đánh, gọi|为=vì|向=hướng tới|还:hái=còn|所=nơi|家=nhà|好:hǎo=tốt|开=mở, lái|上=trên, lên|下=dưới, xuống|里=trong|来=đến|去=đi|没=không, chưa|话=lời nói|每天=mỗi ngày|北京=Bắc Kinh|上海=Thượng Hải|河内=Hà Nội|越南=Việt Nam|云南=Vân Nam|玩儿=chơi|杯=cốc|瓶=chai|箱=thùng|点儿=một chút|唱歌=hát|孩子们=bọn trẻ|看看=xem thử|早点儿=sớm hơn|慢慢=từ từ|二十=20|三十=30|五十=50|六十=60|八十=80|一百=100|十二=12|第一=thứ nhất|楼下=dưới lầu|楼上=trên lầu|回家=về nhà|早起=dậy sớm|英语=tiếng Anh|家里=trong nhà|看到=nhìn thấy|听到=nghe thấy|找到=tìm thấy|天天=ngày ngày|越来越=ngày càng|来说=mà nói|王=họ Vương|小王=Tiểu Vương|雨伞=ô, dù|羊肉=thịt dê|打球=chơi bóng|付钱=trả tiền|下山=xuống núi|小狗=chó con|小猫=mèo con|让座=nhường chỗ|张开=mở ra|钱包=ví tiền|写完=viết xong|走走=đi dạo|生词=từ mới|春节=Tết|火车站=ga tàu|服务员=phục vụ|没事儿=không sao|叫错=gọi nhầm|教教=dạy giúp|去去=đi thử|星期四=thứ Năm|什么的=vân vân|个个=ai cũng|谢=cảm ơn|极了=cực kỳ|刷牙=đánh răng|看起来=trông có vẻ|两三=hai ba|有的是=có đầy|再也=không… nữa|喝酒=uống rượu|就是了=là được|说什么=dù thế nào|班长=lớp trưởng|一方面=một mặt|另一方面=mặt khác|百分之=phần trăm|沿着=dọc theo|睡着=ngủ thiếp|用不着=không cần|来看=mà xét|为的是=là để|多功能=đa chức năng|重要性=tầm quan trọng|好不容易=mãi mới|小事=chuyện nhỏ|犯不着=không đáng|有所=có phần|高薪=lương cao|下雪=tuyết rơi|说说=nói thử|换句话说=nói cách khác|可不=đúng thế|真是的=thật là|这样一来=như vậy thì|也罢=cũng được|别提=khỏi nói|谈何容易=đâu có dễ|之余=ngoài lúc|画画=vẽ tranh|一来=một là|二来=hai là|起见=để cho|完了=xong rồi|相=lẫn nhau|视=nhìn|言=lời|语=lời nói|枚=chiếc|忽=chợt|觉=giấc|知=biết|小李=Tiểu Lý|星期一=thứ Hai|星期二=thứ Ba|星期五=thứ Sáu|二零二六=2026|听听=nghe thử|想一想=nghĩ thử|红红的=đỏ hồng|高高兴兴=vui vẻ|房=phòng|就要=sắp|过:guò=qua|大大=rất to|后边=phía sau|前边=phía trước`.split("|").map(x => { const i = x.indexOf("="); return [x.slice(0, i), x.slice(i + 1)]; }));
