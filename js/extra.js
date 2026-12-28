// Từ vựng HSK 3–9 được các tệp data-hsk3.js … data-hsk7.js nạp vào đây (7 là cấp 7–9)
const HSK_RAW = {}, HSK_EX = {}; // HSK_EX: mẹo nhớ và câu ví dụ

// Các nhóm chữ dễ nhầm: chữ|pinyin|nghĩa|dấu hiệu nhận ra
const CONFUSE = [
  ["远|yuǎn|xa|trong có 元", "近|jìn|gần|trong có 斤", "进|jìn|vào|trong có 井", "过|guò|qua|trong có 寸", "还|hái|còn, vẫn|trong có 不", "这|zhè|này|trong có 文", "送|sòng|tặng, tiễn|trong có 关"],
  ["左|zuǒ|trái|dưới là 工", "右|yòu|phải|dưới là 口", "在|zài|ở|dưới là 土", "有|yǒu|có|dưới là 月"],
  ["往|wǎng|hướng về|trái là 彳 (hai nét phẩy)", "住|zhù|ở, sống|trái là 亻 (một nét phẩy)", "位|wèi|vị|phải là 立"],
  ["快|kuài|nhanh|trái là 忄 (tim)", "块|kuài|miếng, đồng|trái là 土 (đất)", "慢|màn|chậm|phải là 曼"],
  ["门|mén|cửa|khung cửa trống", "问|wèn|hỏi|trong cửa có 口 (miệng)", "间|jiān|gian phòng|trong cửa có 日", "们|men|số nhiều|thêm 亻 (người)"],
  ["晴|qíng|trời nắng|trái là 日 (mặt trời)", "睛|jīng|mắt|trái là 目 (con mắt)", "请|qǐng|mời|trái là 讠 (lời)", "情|qíng|tình|trái là 忄 (tim)"],
  ["己|jǐ|mình|hở hẳn", "已|yǐ|đã|hở một nửa"],
  ["买|mǎi|mua|không có 十 ở trên", "卖|mài|bán|có 十 ở trên"],
  ["大|dà|to|ba nét", "太|tài|quá|to thêm một chấm", "天|tiān|trời|to thêm nét ngang trên", "头|tóu|đầu|có hai chấm ở trên"],
  ["白|bái|trắng|日 thêm một phẩy", "百|bǎi|trăm|白 thêm nét ngang trên", "自|zì|tự|bên trong có hai ngang"],
  ["跑|pǎo|chạy|phải là 包", "踢|tī|đá|phải là 易", "跟|gēn|với|phải là 艮", "跳|tiào|nhảy|phải là 兆", "路|lù|đường|phải là 各"],
  ["那|nà|kia|không có 口", "哪|nǎ|nào|có 口 để hỏi"],
  ["洗|xǐ|rửa|trái là 氵 (nước)", "先|xiān|trước|không có nước"],
  ["累|lèi|mệt|dưới là 糸", "男|nán|nam|dưới là 力"],
  ["红|hóng|đỏ|phải là 工", "绿|lǜ|xanh lá|phải là 录", "经|jīng|trải qua|phải là 巠 giản thể"],
  ["忘|wàng|quên|trên là 亡, dưới là 心", "忙|máng|bận|trái là 忄, phải là 亡"],
  ["班|bān|lớp|có hai chữ 王", "球|qiú|bóng|phải là 求"],
  ["着|zhe|đang|trên có hai chấm", "看|kàn|nhìn|trên là bàn tay"],
];

// Bài đọc ngắn: mỗi câu là [chữ, pinyin, dịch]; ask: [câu hỏi, đáp án đúng, sai, sai, giải thích]
const READINGS = [
  { t: "我的一天", vi: "Một ngày của tôi", lines: [
    ["我 每 天 早上 六 点 起床。", "wǒ měi tiān zǎoshang liù diǎn qǐchuáng", "Mỗi sáng tôi dậy lúc 6 giờ."],
    ["起床 后， 我 去 外面 跑步。", "qǐchuáng hòu wǒ qù wàimiàn pǎobù", "Dậy xong, tôi ra ngoài chạy bộ."],
    ["我 家 离 公司 很 近， 所以 我 走路 上班。", "wǒ jiā lí gōngsī hěn jìn suǒyǐ wǒ zǒulù shàngbān", "Nhà tôi rất gần công ty nên tôi đi bộ đi làm."],
    ["晚上 我 学习 汉语， 有时 也 上网。", "wǎnshang wǒ xuéxí hànyǔ yǒushí yě shàngwǎng", "Buổi tối tôi học tiếng Trung, đôi khi cũng lên mạng."]],
    ask: ["Người này đi làm bằng gì?", "Đi bộ", "Tàu điện ngầm", "Xe buýt"] },
  { t: "奶奶的生日", vi: "Sinh nhật bà", lines: [
    ["今天 是 奶奶 的 生日。", "jīntiān shì nǎinai de shēngrì", "Hôm nay là sinh nhật bà."],
    ["爸爸 买 了 很 多 花， 妈妈 做 了 鱼 和 肉。", "bàba mǎi le hěn duō huā māma zuò le yú hé ròu", "Bố mua rất nhiều hoa, mẹ nấu cá và thịt."],
    ["我 送 奶奶 一 块 红色 的 手表。", "wǒ sòng nǎinai yí kuài hóngsè de shǒubiǎo", "Tôi tặng bà một chiếc đồng hồ màu đỏ."],
    ["奶奶 笑 着 说： “谢谢 你们！”", "nǎinai xiào zhe shuō xièxie nǐmen", "Bà cười nói: \"Cảm ơn các con!\""]],
    ask: ["Người kể tặng bà cái gì?", "Đồng hồ", "Hoa", "Cái túi"] },
  { t: "去车站", vi: "Đi đến bến xe", lines: [
    ["“请问， 地铁 站 怎么 走？”", "qǐngwèn dìtiě zhàn zěnme zǒu", "\"Xin hỏi, ga tàu điện ngầm đi thế nào?\""],
    ["“从 这儿 往 前 走， 到 商场 往 左 走。”", "cóng zhèr wǎng qián zǒu dào shāngchǎng wǎng zuǒ zǒu", "\"Từ đây đi thẳng, đến trung tâm thương mại thì rẽ trái.\""],
    ["“离 这儿 远 吗？”", "lí zhèr yuǎn ma", "\"Cách đây có xa không?\""],
    ["“不 远， 就 在 药店 旁边。”", "bù yuǎn jiù zài yàodiàn pángbiān", "\"Không xa, ở ngay cạnh hiệu thuốc.\""]],
    ask: ["Ga tàu điện ngầm ở cạnh đâu?", "Hiệu thuốc", "Quán ăn", "Trường học"] },
  { t: "我病了", vi: "Tôi bị ốm", lines: [
    ["昨天 我 身体 不 舒服， 头 很 疼。", "zuótiān wǒ shēntǐ bù shūfu tóu hěn téng", "Hôm qua người tôi khó chịu, đầu rất đau."],
    ["因为 生病， 所以 我 没 去 上课。", "yīnwèi shēngbìng suǒyǐ wǒ méi qù shàngkè", "Vì ốm nên tôi không đi học."],
    ["医生 让 我 吃 药， 每 天 三 次。", "yīshēng ràng wǒ chī yào měi tiān sān cì", "Bác sĩ bảo tôi uống thuốc, mỗi ngày ba lần."],
    ["今天 我 已经 好 了， 可以 去 学校 了。", "jīntiān wǒ yǐjīng hǎo le kěyǐ qù xuéxiào le", "Hôm nay tôi đã khỏi, có thể đến trường rồi."]],
    ask: ["Mỗi ngày phải uống thuốc mấy lần?", "Ba lần", "Một lần", "Hai lần"] },
  { t: "明天的考试", vi: "Bài thi ngày mai", lines: [
    ["明天 有 汉语 考试， 我 正 在 准备。", "míngtiān yǒu hànyǔ kǎoshì wǒ zhèng zài zhǔnbèi", "Ngày mai có bài thi tiếng Trung, tôi đang chuẩn bị."],
    ["虽然 我 每 天 都 学， 但是 经常 忘 字。", "suīrán wǒ měi tiān dōu xué dànshì jīngcháng wàng zì", "Tuy ngày nào tôi cũng học nhưng hay quên chữ."],
    ["朋友 告诉 我： “别 看 得 太 快， 慢 一点儿。”", "péngyou gàosu wǒ bié kàn de tài kuài màn yìdiǎnr", "Bạn tôi bảo: \"Đừng đọc nhanh quá, chậm một chút.\""],
    ["我 希望 明天 考 得 不错。", "wǒ xīwàng míngtiān kǎo de búcuò", "Tôi hy vọng mai thi tốt."]],
    ask: ["Người này hay gặp vấn đề gì?", "Quên chữ", "Đi học muộn", "Không có thời gian"] },
  { t: "去中国旅游", vi: "Du lịch Trung Quốc", lines: [
    ["我 从小 就 想 去 中国 旅游。", "wǒ cóngxiǎo jiù xiǎng qù zhōngguó lǚyóu", "Từ nhỏ tôi đã muốn đi du lịch Trung Quốc."],
    ["下 周 我 跟 妻子 一起 去， 机票 已经 买 了。", "xià zhōu wǒ gēn qīzi yìqǐ qù jīpiào yǐjīng mǎi le", "Tuần sau tôi đi cùng vợ, vé máy bay đã mua rồi."],
    ["我们 住 的 酒店 不 大， 但 离 机场 很 近。", "wǒmen zhù de jiǔdiàn bú dà dàn lí jīchǎng hěn jìn", "Khách sạn chúng tôi ở không to nhưng rất gần sân bay."],
    ["妻子 问 我： “先 去 吃 饭 还是 先 去 玩儿？”", "qīzi wèn wǒ xiān qù chī fàn háishi xiān qù wánr", "Vợ hỏi tôi: \"Đi ăn trước hay đi chơi trước?\""]],
    ask: ["Người này đi cùng ai?", "Vợ", "Bạn", "Bố mẹ"] },
];

// Các từ gần nghĩa: không bao giờ đặt chung làm đáp án của nhau
const SYNONYMS = "但 但是|帮 帮忙|跑 跑步|游 游泳|走 走路 去|考 考试|外边 外面 外|后 后面|前 前面|里 里面|上 上面|下 下面|左 左边|右 右边|边 旁边|店 商店|饭店 饭馆 酒店|出租车 打车|会 能 可以 可能|时 时候 时间|点 时 小时|周 星期|睡 睡觉|说 说话 告诉|学 学习 读书 上学|读 读书|见 看见|看 看见|听 听见|懂 知道|有的 有些 一些 些|一点儿 有点儿 一些 一下 一会儿|半 一半|元 块|号 日 天|早 早上 上午|晚 晚上|好 不错|名 名字 姓名|姓 姓名|孩子 小孩儿 小朋友|儿子 男孩儿|女儿 女孩儿|病 生病|高兴 快乐|有意思 好玩儿|面 面条儿|事 事情|汉语 中文|经常 有时|哪里 哪儿|这里 这儿 这边|那里 那儿 那边|这么 这样|那么 那样|正 正在 在|开 打开|米饭 饭|要 想|别 不要|不好意思 对不起|没意思 没事|二 两|位 个 名|笔 本子|出 出去 出来 出门|进 进去 进来|过 过去 过来|回 回去 回来|上 上来 上去|下 下来 下去|大家 他们|太 很 非常 真|几 多少|车站 站|题 问题|打车 出租车|还 还是|他 她 它|他们 她们 它们|网上 上网|商场 商店 超市|哪 哪个|这 这个|那 那个|菜 饭|从 从小|男 男孩儿|女 女孩儿"
  .split("|").map(g => g.split(" "));
