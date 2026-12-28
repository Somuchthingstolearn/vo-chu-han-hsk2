// Từ có trong giáo trình 新HSK教程 1–3 nhưng nằm ngoài danh sách từ của cấp đó.
// cấp-bài|chữ|pinyin|Hán Việt|nghĩa|câu (tách từ bằng dấu cách)|pinyin câu (cùng số từ)|dịch|hình
// Từ đã có ở cấp cao hơn thì chỉ cần cấp-bài|chữ, thêm câu nếu từ đó chưa có câu ví dụ
const BOOK_EXTRA = `
1-3|法国|Fǎguó|Pháp quốc|nước Pháp|他 是 法国 人。|tā shì fǎguó rén|Anh ấy là người Pháp.|🇫🇷
1-3|泰国|Tàiguó|Thái quốc|Thái Lan|我 想 去 泰国。|wǒ xiǎng qù tàiguó|Tôi muốn đi Thái Lan.|🇹🇭
1-8|没|méi|một|không, chưa (đứng trước động từ)|我 昨天 没 去 学校。|wǒ zuótiān méi qù xuéxiào|Hôm qua tôi không đến trường.|
1-8|病人
1-9|前边|qiánbian|tiền biên|phía trước|商店 在 学校 前边。|shāngdiàn zài xuéxiào qiánbian|Cửa hàng ở phía trước trường học.|
1-10|售货员|shòuhuòyuán|thụ hóa viên|người bán hàng|售货员 说 苹果 很 便宜。|shòuhuòyuán shuō píngguǒ hěn piányi|Người bán hàng nói táo rất rẻ.|🧑‍💼
1-10|斤
1-11|医|yī|y|y khoa (学医: học ngành y)|她 在 大学 学 医。|tā zài dàxué xué yī|Cô ấy học y ở đại học.|🩺
1-12|药
1-13|服务员|fúwùyuán|phục vụ viên|nhân viên phục vụ|服务员， 请 给 我 一 杯 茶。|fúwùyuán qǐng gěi wǒ yì bēi chá|Phục vụ ơi, cho tôi một cốc trà.|💁
1-13|杯|bēi|bôi|cốc, ly (lượng từ)|我 想 喝 一 杯 水。|wǒ xiǎng hē yì bēi shuǐ|Tôi muốn uống một cốc nước.|🥛
1-15|西安|Xī'ān|Tây An|thành phố Tây An|我 明年 去 西安。|wǒ míngnián qù xī'ān|Sang năm tôi đi Tây An.|
1-15|北京|Běijīng|Bắc Kinh|thủ đô Bắc Kinh|我 朋友 在 北京 工作。|wǒ péngyou zài běijīng gōngzuò|Bạn tôi làm việc ở Bắc Kinh.|
1-15|机场
1-15|接
1-15|大兴机场|Dàxīng Jīchǎng|Đại Hưng cơ trường|sân bay Đại Hưng ở Bắc Kinh|我们 在 大兴机场 见。|wǒmen zài dàxīngjīchǎng jiàn|Chúng ta gặp nhau ở sân bay Đại Hưng nhé.|🛫
2-1|接
2-1|北京烤鸭|Běijīng kǎoyā|Bắc Kinh khảo áp|vịt quay Bắc Kinh|我 很 喜欢 吃 北京烤鸭。|wǒ hěn xǐhuan chī běijīngkǎoyā|Tôi rất thích ăn vịt quay Bắc Kinh.|🦆
2-2|北京大学|Běijīng Dàxué|Bắc Kinh đại học|Đại học Bắc Kinh, gọi tắt là 北大|他 在 北京大学 学习。|tā zài běijīngdàxué xuéxí|Anh ấy học ở Đại học Bắc Kinh.|🏫
2-4|试
2-4|更
2-5|礼物
2-6|画笔|huàbǐ|họa bút|bút vẽ|妹妹 有 很 多 画笔。|mèimei yǒu hěn duō huàbǐ|Em gái có rất nhiều bút vẽ.|🖌️
2-6|蛋糕
2-8|爱情片|àiqíngpiàn|ái tình phiến|phim tình cảm|她 喜欢 看 爱情片。|tā xǐhuan kàn àiqíngpiàn|Cô ấy thích xem phim tình cảm.|💕
2-13|新年
2-14|房子
2-15|颐和园|Yíhéyuán|Di Hòa Viên|Di Hòa Viên, khu vườn cung điện ở Bắc Kinh|我 想 去 颐和园 玩儿。|wǒ xiǎng qù yíhéyuán wánr|Tôi muốn đi chơi Di Hòa Viên.|
2-15|好像
3-1|服务台|fúwùtái|phục vụ đài|quầy thông tin, quầy phục vụ|你 去 服务台 问 一下。|nǐ qù fúwùtái wèn yíxià|Bạn ra quầy thông tin hỏi thử xem.|🛎️
3-2|客气||||你 太 客气 了。|nǐ tài kèqi le|Bạn khách sáo quá.|
3-4|草原||||草原 上 有 很 多 羊。|cǎoyuán shàng yǒu hěn duō yáng|Trên thảo nguyên có rất nhiều cừu.|
3-4|主意||||这个 主意 不错。|zhège zhǔyi búcuò|Ý này hay đấy.|
3-5|哈哈|hāhā|ha ha|ha ha (tiếng cười)|哈哈， 这个 电影 太 有意思 了！|hāhā zhège diànyǐng tài yǒuyìsi le|Ha ha, phim này thú vị quá!|😆
3-6|充电宝|chōngdiànbǎo|sung điện bảo|sạc dự phòng|我 忘 了 带 充电宝。|wǒ wàng le dài chōngdiànbǎo|Tôi quên mang sạc dự phòng.|🔋
3-6|北京南站|Běijīng Nánzhàn|Bắc Kinh Nam trạm|ga Nam Bắc Kinh|我们 在 北京南站 坐 高铁。|wǒmen zài běijīngnánzhàn zuò gāotiě|Chúng tôi đi tàu cao tốc ở ga Nam Bắc Kinh.|🚄
3-8|低||||这个 椅子 太 低 了。|zhège yǐzi tài dī le|Cái ghế này thấp quá.|
3-9|紧张||||考试 的 时候 我 很 紧张。|kǎoshì de shíhou wǒ hěn jǐnzhāng|Lúc thi tôi rất hồi hộp.|
3-9|奥运会|Àoyùnhuì|Áo vận hội|Thế vận hội, Olympic|很 多 人 喜欢 看 奥运会。|hěn duō rén xǐhuan kàn àoyùnhuì|Rất nhiều người thích xem Thế vận hội.|🏅
3-11|笔记本电脑|bǐjìběn diànnǎo|bút ký bản điện não|máy tính xách tay|他 买 了 一 个 笔记本电脑。|tā mǎi le yí gè bǐjìběndiànnǎo|Anh ấy đã mua một chiếc máy tính xách tay.|💻
3-12|叶子||||树 上 的 叶子 变成 了 黄色。|shù shàng de yèzi biànchéng le huángsè|Lá trên cây đã chuyển sang màu vàng.|
3-13|做法||||这个 菜 的 做法 很 简单。|zhège cài de zuòfǎ hěn jiǎndān|Cách làm món này rất đơn giản.|
3-13|英国|Yīngguó|Anh quốc|nước Anh|我 的 邻居 是 英国 人。|wǒ de línjū shì yīngguó rén|Hàng xóm của tôi là người Anh.|🇬🇧
3-14|视频||||我 常常 在 网上 看 视频。|wǒ chángcháng zài wǎngshang kàn shìpín|Tôi thường xem video trên mạng.|
3-15|景点||||这个 城市 有 很 多 景点。|zhège chéngshì yǒu hěn duō jǐngdiǎn|Thành phố này có rất nhiều điểm tham quan.|
3-15|南京|Nánjīng|Nam Kinh|thành phố Nam Kinh|我 有 一 个 朋友 在 南京。|wǒ yǒu yí gè péngyou zài nánjīng|Tôi có một người bạn ở Nam Kinh.|
3-15|黄河|Huáng Hé|Hoàng Hà|sông Hoàng Hà|黄河 是 一 条 很 长 的 河。|huánghé shì yì tiáo hěn cháng de hé|Hoàng Hà là một con sông rất dài.|🏞️
3-16|竹子||||大熊猫 最 喜欢 吃 竹子。|dàxióngmāo zuì xǐhuan chī zhúzi|Gấu trúc thích ăn tre nhất.|
3-16|国宝||||大熊猫 是 中国 的 国宝。|dàxióngmāo shì zhōngguó de guóbǎo|Gấu trúc là quốc bảo của Trung Quốc.|
3-16|全||||我 全 家 都 喜欢 小 动物。|wǒ quán jiā dōu xǐhuan xiǎo dòngwù|Cả nhà tôi đều thích động vật nhỏ.|
3-16|野生||||山 里 有 很 多 野生 动物。|shān li yǒu hěn duō yěshēng dòngwù|Trong núi có rất nhiều động vật hoang dã.|
3-17|继续||||我们 休息 一下 再 继续。|wǒmen xiūxi yíxià zài jìxù|Chúng ta nghỉ một chút rồi tiếp tục.|
3-17|真正||||他 是 我 真正 的 朋友。|tā shì wǒ zhēnzhèng de péngyou|Anh ấy là người bạn thật sự của tôi.|
3-18|联欢||||新年 我们 在 学校 联欢。|xīnnián wǒmen zài xuéxiào liánhuān|Năm mới chúng tôi liên hoan ở trường.|
3-18|春节|Chūnjié|xuân tiết|Tết Nguyên Đán|春节 你 回 家 吗？|chūnjié nǐ huí jiā ma|Tết bạn có về nhà không?|🧧
3-18|毕业||||我 明年 大学 毕业。|wǒ míngnián dàxué bìyè|Sang năm tôi tốt nghiệp đại học.|
3-18|目标||||我 的 目标 是 学 好 汉语。|wǒ de mùbiāo shì xué hǎo hànyǔ|Mục tiêu của tôi là học giỏi tiếng Trung.|
`;
