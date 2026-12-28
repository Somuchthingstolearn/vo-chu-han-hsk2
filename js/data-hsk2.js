// 200 từ mới của HSK 2 (bản 3.0), số 301–500.
// Mỗi dòng: số|chữ|pinyin|Hán Việt|nghĩa|mẹo nhớ|câu (tách từ bằng dấu cách)|pinyin câu (cùng số từ)|dịch
const HSK2_RAW = `
301|啊|a|a|à, a (từ cảm thán cuối câu)|Có bộ 口 (miệng): há miệng kêu "a!".|今天 真 热 啊！|jīntiān zhēn rè a|Hôm nay nóng thật đấy!
302|爱好|àihào|ái hiếu|sở thích|爱 (yêu) + 好 (thích): điều mình yêu thích. Ở đây 好 đọc hào.|我 的 爱好 是 听 歌。|wǒ de àihào shì tīng gē|Sở thích của tôi là nghe nhạc.
303|白色|báisè|bạch sắc|màu trắng|白 (bạch) giống mặt trời 日 có một tia sáng ở trên: sáng trắng.|我 喜欢 白色 的 衣服。|wǒ xǐhuan báisè de yīfu|Tôi thích quần áo màu trắng.
304|班|bān|ban|lớp học; ca làm|Hai chữ 王 đứng hai bên, vạch ở giữa chia đôi: chia thành từng lớp.|我们 班 有 二十 个 学生。|wǒmen bān yǒu èrshí gè xuésheng|Lớp chúng tôi có 20 học sinh.
305|帮|bāng|bang|giúp|Phía dưới là 巾 (cái khăn): đưa khăn giúp người khác.|你 能 帮 我 吗？|nǐ néng bāng wǒ ma|Bạn giúp tôi được không?
306|帮忙|bāngmáng|bang mang|giúp đỡ, giúp một tay|帮 (giúp) + 忙 (bận): giúp khi người ta bận. Không nói 帮忙我.|他 常常 来 帮忙。|tā chángcháng lái bāngmáng|Anh ấy thường đến giúp.
307|包|bāo|bao|túi; gói, bọc|勹 giống tay ôm vòng, bọc lấy thứ bên trong. Giống "bao" tiếng Việt.|这个 包 很 贵。|zhège bāo hěn guì|Cái túi này rất đắt.
308|本子|běnzi|bản tử|quyển vở|本 cũng là lượng từ của sách, thêm 子 thành quyển vở.|我 想 买 一 个 本子。|wǒ xiǎng mǎi yí gè běnzi|Tôi muốn mua một quyển vở.
309|比|bǐ|tỉ|so với, hơn|Hai người đứng cạnh nhau để so chiều cao.|哥哥 比 我 高。|gēge bǐ wǒ gāo|Anh trai cao hơn tôi.
310|笔|bǐ|bút|cây bút|竹 (tre) ở trên + 毛 (lông) ở dưới: bút lông cán tre.|这 是 谁 的 笔？|zhè shì shéi de bǐ|Đây là bút của ai?
311|别|bié|biệt|đừng|Bên phải là 刂 (con dao): thấy dao thì "đừng!".|别 说话！|bié shuōhuà|Đừng nói chuyện!
312|不错|búcuò|bất thác|không tệ, khá tốt|不 (không) + 错 (sai): không sai, tức là khá tốt.|这个 饭馆 很 不错。|zhège fànguǎn hěn búcuò|Quán ăn này khá ngon.
313|不好意思|bùhǎoyìsi|bất hảo ý tứ|ngại quá, xin lỗi (nhẹ)|不好 (không hay) + 意思 (ý): thấy ngại nên xin lỗi.|不好意思， 我 来 晚 了。|bùhǎoyìsi wǒ lái wǎn le|Ngại quá, tôi đến muộn.
314|长|cháng|trường|dài|Hình người tóc dài. "Trường" trong "trường kỳ" là dài.|这 条 路 很 长。|zhè tiáo lù hěn cháng|Con đường này rất dài.
315|车站|chēzhàn|xa trạm|bến xe, nhà ga|车 (xe) + 站 (trạm): trạm xe.|车站 在 哪儿？|chēzhàn zài nǎr|Bến xe ở đâu?
316|出|chū|xuất|ra|Giống hai ngọn núi 山 chồng lên nhau: chồi nhô ra khỏi đất.|他 出 了 门。|tā chū le mén|Anh ấy đã ra khỏi cửa.
317|出国|chūguó|xuất quốc|ra nước ngoài|出 (ra) + 国 (nước): ra khỏi nước mình.|我 明年 想 出国 学习。|wǒ míngnián xiǎng chūguó xuéxí|Sang năm tôi muốn ra nước ngoài học.
318|出来|chūlái|xuất lai|ra đây|来 (đến) cho biết: đi về phía người nói.|你 快 出来 看 雪！|nǐ kuài chūlái kàn xuě|Bạn mau ra đây xem tuyết!
319|出门|chūmén|xuất môn|ra khỏi nhà|出 (ra) + 门 (cửa): bước ra cửa.|妈妈 早上 七 点 出门。|māma zǎoshang qī diǎn chūmén|Mẹ ra khỏi nhà lúc 7 giờ sáng.
320|出去|chūqù|xuất khứ|đi ra ngoài|去 (đi) cho biết: đi xa khỏi người nói.|我们 出去 玩儿 吧。|wǒmen chūqù wánr ba|Chúng ta ra ngoài chơi đi.
321|床|chuáng|sàng|cái giường|广 (mái nhà) + 木 (gỗ): đồ gỗ trong nhà để ngủ.|猫 在 床 上 睡觉。|māo zài chuáng shang shuìjiào|Con mèo ngủ trên giường.
322|词|cí|từ|từ (ngôn ngữ)|讠 là bộ lời nói: từ dùng để nói.|这个 词 是 什么 意思？|zhège cí shì shénme yìsi|Từ này nghĩa là gì?
323|次|cì|thứ|lần, lượt|欠 là người há miệng: ngáp hết lần này đến lần khác.|我 去 过 三 次 北京。|wǒ qù guo sān cì běijīng|Tôi đã đi Bắc Kinh ba lần.
324|从|cóng|tòng|từ (nơi, lúc)|Hai người 人 đi theo nhau, bắt đầu từ người đi trước.|我 从 越南 来。|wǒ cóng yuènán lái|Tôi đến từ Việt Nam.
325|从小|cóngxiǎo|tòng tiểu|từ nhỏ|从 (từ) + 小 (nhỏ): đúng như tiếng Việt "từ nhỏ".|她 从小 喜欢 唱歌。|tā cóngxiǎo xǐhuan chànggē|Cô ấy từ nhỏ đã thích hát.
326|错|cuò|thác|sai, nhầm|Bên trái là 钅 (kim loại). Nhớ cặp 对 (đúng) và 错 (sai).|这个 字 你 写 错 了。|zhège zì nǐ xiě cuò le|Chữ này bạn viết sai rồi.
327|打|dǎ|đả|đánh; chơi (bóng); gọi (điện)|扌 (tay) + 丁 (cây đinh): tay đóng đinh, tức là đánh.|他们 在 打 篮球。|tāmen zài dǎ lánqiú|Họ đang chơi bóng rổ.
328|打车|dǎchē|đả xa|bắt taxi|打 (vẫy tay) + 车 (xe): vẫy một chiếc xe.|太 晚 了， 我们 打车 吧。|tài wǎn le wǒmen dǎchē ba|Muộn quá rồi, mình bắt taxi đi.
329|打开|dǎkāi|đả khai|mở ra|打 (dùng tay) + 开 (mở): dùng tay mở ra.|请 打开 书。|qǐng dǎkāi shū|Mời mở sách ra.
330|但|dàn|đãn|nhưng|亻 (người) + 旦 (bình minh): người dậy sớm, nhưng còn buồn ngủ.|他 很 累， 但 很 高兴。|tā hěn lèi dàn hěn gāoxìng|Anh ấy rất mệt nhưng rất vui.
331|但是|dànshì|đãn thị|nhưng mà|Là 但 thêm 是. Hay đi cặp: 虽然……但是…… (tuy... nhưng...).|我 想 去， 但是 没 有 时间。|wǒ xiǎng qù dànshì méi yǒu shíjiān|Tôi muốn đi nhưng không có thời gian.
332|得|de|đắc|đặt sau hành động để nói làm thế nào|Đứng sau động từ để nói làm thế nào: 跑得快 = chạy nhanh.|他 跑 得 很 快。|tā pǎo de hěn kuài|Anh ấy chạy rất nhanh.
333|地|de|địa|một cách (đặt trước hành động)|Đứng trước động từ: 高兴地说 = nói một cách vui vẻ. Có bộ 土 (đất).|她 高兴 地 笑 了。|tā gāoxìng de xiào le|Cô ấy cười vui vẻ.
334|等|děng|đẳng|đợi|竹 (tre) + 寺 (chùa): đứng dưới bụi tre trước chùa để đợi.|请 等 我 一下。|qǐng děng wǒ yíxià|Xin đợi tôi một chút.
335|地铁|dìtiě|địa thiết|tàu điện ngầm|地 (đất) + 铁 (sắt): đường sắt dưới đất.|我 坐 地铁 上班。|wǒ zuò dìtiě shàngbān|Tôi đi làm bằng tàu điện ngầm.
336|点|diǎn|điểm|gọi (món); giờ; chấm|Bốn chấm 灬 ở dưới: chấm chấm lên thực đơn để gọi món.|你 想 点 什么 菜？|nǐ xiǎng diǎn shénme cài|Bạn muốn gọi món gì?
337|懂|dǒng|đổng|hiểu|忄 (tim) ở bên trái: để vào lòng thì mới hiểu.|老师 说 的 我 都 懂。|lǎoshī shuō de wǒ dōu dǒng|Thầy nói gì tôi đều hiểu.
338|动|dòng|động|động đậy, di chuyển|云 (mây) + 力 (sức): có sức thì mây cũng chuyển động.|别 动， 那儿 有 一 只 鸟。|bié dòng nàr yǒu yì zhī niǎo|Đừng động đậy, ở đó có một con chim.
339|饭馆|fànguǎn|phạn quán|quán ăn|饭 (cơm) + 馆 (quán): quán cơm. Cả hai đều có bộ 饣 (ăn).|学校 旁边 有 一 家 饭馆。|xuéxiào pángbiān yǒu yì jiā fànguǎn|Cạnh trường có một quán ăn.
340|飞|fēi|phi|bay|Hình đôi cánh đang vỗ. "Phi" trong "phi cơ".|小 鸟 飞 走 了。|xiǎo niǎo fēi zǒu le|Chú chim nhỏ bay đi rồi.
341|高|gāo|cao|cao|Hình ngôi nhà nhiều tầng có mái: cao. Đọc gần giống tiếng Việt.|那个 楼 很 高。|nàge lóu hěn gāo|Tòa nhà kia rất cao.
342|高中|gāozhōng|cao trung|trường cấp ba|高 (cao) + 中 (trong 中学): bậc trung học cao.|我 弟弟 在 上 高中。|wǒ dìdi zài shàng gāozhōng|Em trai tôi đang học cấp ba.
343|告诉|gàosu|cáo tố|nói cho biết, bảo|告 có 口 (miệng), 诉 có 讠 (lời): dùng lời báo cho biết.|请 告诉 我 你 的 名字。|qǐng gàosu wǒ nǐ de míngzi|Hãy cho tôi biết tên của bạn.
344|个子|gèzi|cá tử|vóc dáng, chiều cao|个 giống người đứng thẳng dưới mái: đo chiều cao.|他 个子 很 高。|tā gèzi hěn gāo|Anh ấy dáng rất cao.
345|跟|gēn|cân|với, cùng; đi theo|足 (bàn chân) ở bên trái: chân bước theo ai đó.|我 跟 朋友 去 看 电影。|wǒ gēn péngyou qù kàn diànyǐng|Tôi đi xem phim với bạn.
346|公交车|gōngjiāochē|công giao xa|xe buýt|公 (công cộng) + 交 (giao thông) + 车 (xe).|公交车 来 了！|gōngjiāochē lái le|Xe buýt đến rồi!
347|过|guò|quá|đi qua; trải qua|辶 (bước đi) + 寸 (tấc): bước từng tấc để đi qua.|过 马路 的 时候 别 看 手机。|guò mǎlù de shíhou bié kàn shǒujī|Khi qua đường đừng xem điện thoại.
348|过来|guòlái|quá lai|lại đây|过 (qua) + 来 (đến): đi qua phía mình.|你 过来 看看。|nǐ guòlái kànkan|Bạn lại đây xem này.
349|过年|guònián|quá niên|ăn Tết|过 (trải qua) + 年 (năm): qua năm mới.|我 回 家 过年。|wǒ huí jiā guònián|Tôi về nhà ăn Tết.
350|过去|guòqù|quá khứ|đi qua đó; quá khứ|Đúng là "quá khứ". Khi chỉ hướng: đi qua phía kia.|他 在 那边， 我们 过去 吧。|tā zài nàbiān wǒmen guòqù ba|Anh ấy ở đằng kia, mình qua đó đi.
351|过|guo|quá|đã từng (sau động từ)|Động từ + 过: việc đã trải qua. 吃过 = từng ăn.|你 吃 过 中国 菜 吗？|nǐ chī guo zhōngguó cài ma|Bạn đã từng ăn món Trung Quốc chưa?
352|还是|háishi|hoàn thị|hay là (câu hỏi chọn)|Dùng để hỏi chọn A 还是 B?|你 喝 茶 还是 喝 咖啡？|nǐ hē chá háishi hē kāfēi|Bạn uống trà hay uống cà phê?
353|黑色|hēisè|hắc sắc|màu đen|黑 có bốn chấm lửa 灬 ở dưới: lửa hun khói thành đen.|他 有 一 只 黑色 的 狗。|tā yǒu yì zhī hēisè de gǒu|Anh ấy có một con chó đen.
354|红茶|hóngchá|hồng trà|hồng trà, trà đen|Đọc Hán Việt là hiểu ngay: hồng trà.|我 要 一 杯 红茶。|wǒ yào yì bēi hóngchá|Cho tôi một cốc hồng trà.
355|红色|hóngsè|hồng sắc|màu đỏ|红 có 纟 (sợi tơ): sợi tơ nhuộm đỏ.|红色 的 苹果 很 好吃。|hóngsè de píngguǒ hěn hǎochī|Táo đỏ rất ngon.
356|后面|hòumiàn|hậu diện|phía sau|后 (hậu = sau) + 面 (mặt).|医院 在 学校 后面。|yīyuàn zài xuéxiào hòumiàn|Bệnh viện ở phía sau trường học.
357|花|huā|hoa|bông hoa|艹 (cỏ) ở trên + 化 (hóa): cỏ hóa thành hoa.|这些 花 真 漂亮！|zhèxiē huā zhēn piàoliang|Những bông hoa này đẹp thật!
358|花|huā|hoa|tiêu (tiền), tốn (thời gian)|Cùng chữ với bông hoa: tiền tiêu đi nhanh như hoa rụng.|今天 我 花 了 很 多 钱。|jīntiān wǒ huā le hěn duō qián|Hôm nay tôi tiêu rất nhiều tiền.
359|画|huà|họa|vẽ; bức tranh|Khung 凵 bao quanh 田: bức tranh nằm trong khung.|她 画 了 一 只 猫。|tā huà le yì zhī māo|Cô ấy vẽ một con mèo.
360|坏|huài|hoại|hỏng; xấu|土 (đất) + 不 (không): đất không tốt là hỏng.|我 的 手机 坏 了。|wǒ de shǒujī huài le|Điện thoại của tôi hỏng rồi.
361|回来|huílái|hồi lai|quay về đây|回 là ô vuông trong ô vuông: đi vòng rồi quay lại.|爸爸 几 点 回来？|bàba jǐ diǎn huílái|Mấy giờ bố về?
362|回去|huíqù|hồi khứ|quay về đó|回 (về) + 去 (đi): rời đây để về.|太 晚 了， 我 要 回去 了。|tài wǎn le wǒ yào huíqù le|Muộn quá rồi, tôi phải về đây.
363|机场|jīchǎng|cơ trường|sân bay|机 (máy bay 飞机) + 场 (bãi, sân).|我 去 机场 见 朋友。|wǒ qù jīchǎng jiàn péngyou|Tôi ra sân bay gặp bạn.
364|机票|jīpiào|cơ phiếu|vé máy bay|机 (máy bay) + 票 (phiếu, vé).|去 北京 的 机票 很 贵。|qù běijīng de jīpiào hěn guì|Vé máy bay đi Bắc Kinh rất đắt.
365|记得|jìde|ký đắc|nhớ, còn nhớ|记 có 讠 (lời) + 己 (mình): nói cho mình để ghi nhớ.|你 还 记得 我 吗？|nǐ hái jìde wǒ ma|Bạn còn nhớ tôi không?
366|间|jiān|gian|(lượng từ) gian, căn phòng|门 (cửa) + 日 (mặt trời): nắng lọt qua khe cửa vào gian phòng.|这 间 房间 很 大。|zhè jiān fángjiān hěn dà|Căn phòng này rất to.
367|教|jiāo|giáo|dạy|孝 (hiếu) + 攵 (tay cầm roi): thầy dạy trò.|王 老师 教 我们 汉语。|wáng lǎoshī jiāo wǒmen hànyǔ|Thầy Vương dạy chúng tôi tiếng Trung.
368|教室|jiàoshì|giáo thất|phòng học|教 (dạy) + 室 (phòng): phòng để dạy. Ở đây đọc jiào.|学生 都 在 教室 里。|xuésheng dōu zài jiàoshì li|Học sinh đều ở trong lớp.
369|介绍|jièshào|giới thiệu|giới thiệu|Hán Việt là "giới thiệu". 介 giống mũi tên chỉ vào một người.|我 来 介绍 一下。|wǒ lái jièshào yíxià|Để tôi giới thiệu một chút.
370|进|jìn|tiến|vào|辶 (bước đi) + 井 (giếng): bước vào giếng. "Tiến" vào.|请 进！|qǐng jìn|Mời vào!
371|近|jìn|cận|gần|辶 (bước đi) + 斤 (cân): đi vài bước, gần thôi. "Lân cận".|我 家 离 公司 很 近。|wǒ jiā lí gōngsī hěn jìn|Nhà tôi rất gần công ty.
372|进来|jìnlái|tiến lai|vào đây|进 (vào) + 来 (đến): vào chỗ người nói.|外面 冷， 快 进来 吧。|wàimiàn lěng kuài jìnlái ba|Bên ngoài lạnh, mau vào đây đi.
373|进去|jìnqù|tiến khứ|vào trong đó|进 (vào) + 去 (đi): vào chỗ xa người nói.|老师 在 里面， 你 进去 吧。|lǎoshī zài lǐmiàn nǐ jìnqù ba|Thầy ở trong đó, bạn vào đi.
374|经常|jīngcháng|kinh thường|thường xuyên|常 là "thường" trong "bình thường". 经 có 纟 (sợi tơ) kéo dài đều.|我 经常 去 那 家 书店。|wǒ jīngcháng qù nà jiā shūdiàn|Tôi thường đến hiệu sách đó.
375|酒店|jiǔdiàn|tửu điếm|khách sạn|酒 (rượu) + 店 (tiệm), nhưng nghĩa là khách sạn.|我们 住 在 这 家 酒店。|wǒmen zhù zài zhè jiā jiǔdiàn|Chúng tôi ở khách sạn này.
376|就|jiù|tựu|thì, liền, chính là|京 (kinh đô) + 尤: đến kinh đô thì làm liền.|我 吃 了 饭 就 去。|wǒ chī le fàn jiù qù|Tôi ăn cơm xong là đi ngay.
377|咖啡|kāfēi|ca phê|cà phê|Hai chữ đều có 口 (miệng): đồ uống. Đọc gần giống "cà phê".|我 每 天 喝 一 杯 咖啡。|wǒ měi tiān hē yì bēi kāfēi|Mỗi ngày tôi uống một cốc cà phê.
378|开始|kāishǐ|khai thủy|bắt đầu|开 (mở) + 始 (khởi đầu): mở đầu.|电影 八 点 开始。|diànyǐng bā diǎn kāishǐ|Phim bắt đầu lúc 8 giờ.
379|开学|kāixué|khai học|khai giảng, vào học|开 (mở) + 学 (học): trường mở cửa học.|我们 学校 九 月 开学。|wǒmen xuéxiào jiǔ yuè kāixué|Trường chúng tôi tháng 9 khai giảng.
380|考|kǎo|khảo|thi, kiểm tra|"Khảo" trong "khảo sát". Phần trên là 耂, giống chữ 老 (già).|你 考 得 怎么样？|nǐ kǎo de zěnmeyàng|Bạn thi thế nào?
381|考试|kǎoshì|khảo thí|kỳ thi; thi|Hán Việt "khảo thí" chính là thi cử.|明天 有 汉语 考试。|míngtiān yǒu hànyǔ kǎoshì|Ngày mai có bài thi tiếng Trung.
382|可能|kěnéng|khả năng|có thể, có lẽ|Hán Việt "khả năng": có khả năng xảy ra.|明天 可能 下雨。|míngtiān kěnéng xiàyǔ|Ngày mai có thể mưa.
383|裤子|kùzi|khố tử|cái quần|衤 là bộ áo quần. "Khố" chính là cái khố.|这 条 裤子 太 长 了。|zhè tiáo kùzi tài cháng le|Cái quần này dài quá.
384|快|kuài|khoái|nhanh; sắp|忄 (tim) ở bên trái: tim đập nhanh.|你 走 得 太 快 了。|nǐ zǒu de tài kuài le|Bạn đi nhanh quá.
385|快乐|kuàilè|khoái lạc|vui vẻ|Hán Việt "khoái lạc" là vui sướng.|祝 你 生日 快乐！|zhù nǐ shēngrì kuàilè|Chúc bạn sinh nhật vui vẻ!
386|快要|kuàiyào|khoái yếu|sắp, sắp sửa|快 (sắp) + 要 (sẽ). Thường kết câu bằng 了.|快要 下雨 了。|kuàiyào xiàyǔ le|Sắp mưa rồi.
387|篮球|lánqiú|lam cầu|bóng rổ|篮 có ⺮ (tre) ở trên: cái rổ đan bằng tre + 球 (bóng).|他 篮球 打 得 很 好。|tā lánqiú dǎ de hěn hǎo|Anh ấy chơi bóng rổ rất giỏi.
388|累|lèi|lụy|mệt|田 (ruộng) + 糸 (sợi tơ): làm ruộng rồi dệt vải, mệt.|今天 太 累 了。|jīntiān tài lèi le|Hôm nay mệt quá.
389|离|lí|ly|cách (khoảng cách)|"Ly" trong "chia ly": xa cách. Dùng: A 离 B 远/近.|学校 离 我 家 不 远。|xuéxiào lí wǒ jiā bù yuǎn|Trường cách nhà tôi không xa.
390|里面|lǐmiàn|lý diện|bên trong|里 (trong) + 面 (mặt, phía).|包 里面 有 什么？|bāo lǐmiàn yǒu shénme|Trong túi có gì?
391|楼|lóu|lâu|tòa nhà; tầng|木 (gỗ) + 娄: "lâu" trong "lâu đài".|我 住 在 三 楼。|wǒ zhù zài sān lóu|Tôi sống ở tầng ba.
392|路|lù|lộ|con đường|足 (chân) + 各 (mỗi): mỗi bàn chân đi một đường.|这 条 路 怎么 走？|zhè tiáo lù zěnme zǒu|Đường này đi thế nào?
393|路上|lùshang|lộ thượng|trên đường|路 (đường) + 上 (trên).|我 在 路上， 等 我 一下。|wǒ zài lùshang děng wǒ yíxià|Tôi đang trên đường, đợi tôi chút.
394|旅游|lǚyóu|lữ du|du lịch|旅 (lữ khách) + 游 (du ngoạn), hai chữ có phần phải khá giống nhau.|我 想 去 中国 旅游。|wǒ xiǎng qù zhōngguó lǚyóu|Tôi muốn đi du lịch Trung Quốc.
395|绿茶|lǜchá|lục trà|trà xanh|绿 (lục = xanh lá) + 茶 (trà).|爷爷 喜欢 喝 绿茶。|yéye xǐhuan hē lǜchá|Ông thích uống trà xanh.
396|绿色|lǜsè|lục sắc|màu xanh lá|绿 có 纟 (sợi tơ), giống 红: các màu nhuộm hay có bộ này.|我 买 了 一 个 绿色 的 杯子。|wǒ mǎi le yí gè lǜsè de bēizi|Tôi mua một cái cốc màu xanh lá.
397|慢|màn|mạn|chậm|忄 (tim) ở bên trái, giống 快: 快 là nhanh, 慢 là chậm.|请 说 慢 一点儿。|qǐng shuō màn yìdiǎnr|Xin nói chậm một chút.
398|没意思|méiyìsi|một ý tứ|chán, không thú vị|没 (không có) + 意思 (ý vị): nhạt nhẽo.|这 本 书 没意思。|zhè běn shū méiyìsi|Quyển sách này chán.
399|每|měi|mỗi|mỗi|Chứa 母 (mẹ): mỗi người đều có một mẹ. Đọc gần giống "mỗi".|他 每 天 都 学习 汉语。|tā měi tiān dōu xuéxí hànyǔ|Ngày nào anh ấy cũng học tiếng Trung.
400|门|mén|môn|cái cửa|Hình khung cửa. "Môn" trong "Ngọ Môn".|请 开 一下 门。|qǐng kāi yíxià mén|Làm ơn mở cửa giúp.
401|门口|ménkǒu|môn khẩu|cổng, cửa ra vào|门 (cửa) + 口 (miệng): miệng của cái cửa.|我 在 学校 门口 等 你。|wǒ zài xuéxiào ménkǒu děng nǐ|Tôi đợi bạn ở cổng trường.
402|门票|ménpiào|môn phiếu|vé vào cửa|门 (cửa) + 票 (phiếu, vé).|门票 多少 钱？|ménpiào duōshao qián|Vé vào cửa bao nhiêu tiền?
403|面|miàn|diện, miến|mì; mặt|Giống khuôn mặt có con mắt 目 ở giữa. "Miến" cũng là một loại mì.|中午 我 吃 了 一 碗 面。|zhōngwǔ wǒ chī le yì wǎn miàn|Buổi trưa tôi ăn một bát mì.
404|名|míng|danh|(lượng từ) người; tên|夕 (tối) + 口 (miệng): trời tối phải gọi tên nhau.|我 是 一 名 学生。|wǒ shì yì míng xuésheng|Tôi là một học sinh.
405|拿|ná|nã|cầm, lấy|合 (khép) + 手 (tay): khép tay lại để cầm.|你 手 里 拿 的 是 什么？|nǐ shǒu li ná de shì shénme|Bạn cầm gì trong tay thế?
406|那么|nàme|na ma|như thế, đến thế; vậy thì|那 (kia) + 么: như kia. So với 这么 (như này).|他 没 有 你 那么 高。|tā méi yǒu nǐ nàme gāo|Anh ấy không cao bằng bạn.
407|那样|nàyàng|na dạng|như vậy, kiểu đó|那 (kia) + 样 (dạng): dạng như kia.|别 那样 说。|bié nàyàng shuō|Đừng nói như vậy.
408|奶茶|nǎichá|nãi trà|trà sữa|奶 (sữa) có bộ 女 + 茶 (trà).|她 每 天 都 想 喝 奶茶。|tā měi tiān dōu xiǎng hē nǎichá|Ngày nào cô ấy cũng muốn uống trà sữa.
409|奶奶|nǎinai|nãi nãi|bà nội|女 (nữ) ở bên trái, lặp hai lần giống 妈妈, 姐姐.|奶奶 做 的 饭 很 好吃。|nǎinai zuò de fàn hěn hǎochī|Cơm bà nấu rất ngon.
410|男孩儿|nánháir|nam hài nhi|con trai, bé trai|男 = 田 (ruộng) + 力 (sức): người có sức làm ruộng.|那个 男孩儿 是 我 弟弟。|nàge nánháir shì wǒ dìdi|Cậu bé kia là em trai tôi.
411|鸟|niǎo|điểu|con chim|Hình con chim có mắt là dấu chấm. "Đà điểu".|树 上 有 一 只 小 鸟。|shù shang yǒu yì zhī xiǎo niǎo|Trên cây có một chú chim nhỏ.
412|女孩儿|nǚháir|nữ hài nhi|con gái, bé gái|女 (nữ) + 孩 (có bộ 子 là con).|那个 女孩儿 在 唱歌。|nàge nǚháir zài chànggē|Cô bé kia đang hát.
413|旁边|pángbiān|bàng biên|bên cạnh|旁 ("bàng" trong "bàng quan") + 边 (bên).|他 坐 在 我 旁边。|tā zuò zài wǒ pángbiān|Anh ấy ngồi cạnh tôi.
414|跑|pǎo|bào|chạy|足 (chân) + 包 (bao): chân mang bao mà chạy.|别 跑， 慢 点儿 走。|bié pǎo màn diǎnr zǒu|Đừng chạy, đi chậm thôi.
415|跑步|pǎobù|bào bộ|chạy bộ|跑 (chạy) + 步 (bước): đúng là "chạy bộ".|我 每 天 早上 跑步。|wǒ měi tiān zǎoshang pǎobù|Sáng nào tôi cũng chạy bộ.
416|票|piào|phiếu|vé|Hán Việt "phiếu": 机票, 门票 đều là vé.|我 买 了 两 张 票。|wǒ mǎi le liǎng zhāng piào|Tôi mua hai tấm vé.
417|妻子|qīzi|thê tử|vợ|Dưới có 女 (nữ). "Thê" trong "phu thê".|他 的 妻子 是 医生。|tā de qīzi shì yīshēng|Vợ anh ấy là bác sĩ.
418|起来|qǐlái|khởi lai|đứng dậy, thức dậy|起 có 走 (đi): dậy để bắt đầu đi.|快 起来， 上课 了！|kuài qǐlái shàngkè le|Mau dậy đi, vào học rồi!
419|前面|qiánmiàn|tiền diện|phía trước|前 (tiền = trước) + 面 (phía).|前面 有 一 个 超市。|qiánmiàn yǒu yí gè chāoshì|Phía trước có một siêu thị.
420|晴|qíng|tình|(trời) nắng, quang|日 (mặt trời) + 青 (xanh): trời xanh có nắng.|明天 是 晴 天。|míngtiān shì qíng tiān|Ngày mai trời nắng.
421|球|qiú|cầu|quả bóng|Bên trái là 王 (ngọc): viên ngọc tròn như bóng. "Cầu" trong "địa cầu".|孩子们 在 玩儿 球。|háizimen zài wánr qiú|Bọn trẻ đang chơi bóng.
422|让|ràng|nhượng|bảo, để cho; nhường|讠 (lời) + 上 (trên): người trên dùng lời bảo làm.|妈妈 让 我 去 买 菜。|māma ràng wǒ qù mǎi cài|Mẹ bảo tôi đi mua rau.
423|肉|ròu|nhục|thịt|Hình miếng thịt có vân bên trong.|我 不 喜欢 吃 肉。|wǒ bù xǐhuan chī ròu|Tôi không thích ăn thịt.
424|商场|shāngchǎng|thương trường|trung tâm thương mại|商 (thương mại) + 场 (bãi, nơi).|她 在 商场 买 衣服。|tā zài shāngchǎng mǎi yīfu|Cô ấy mua quần áo ở trung tâm thương mại.
425|上来|shànglái|thượng lai|lên đây|上 (lên) + 来 (đến): lên phía người nói.|我 在 三 楼， 你 上来 吧。|wǒ zài sān lóu nǐ shànglái ba|Tôi ở tầng ba, bạn lên đây đi.
426|上面|shàngmiàn|thượng diện|bên trên|上 (trên) + 面 (phía).|书 在 桌子 上面。|shū zài zhuōzi shàngmiàn|Sách ở trên bàn.
427|上去|shàngqù|thượng khứ|đi lên đó|上 (lên) + 去 (đi): lên chỗ xa người nói.|他 在 楼上， 我们 上去 找 他。|tā zài lóushàng wǒmen shàngqù zhǎo tā|Anh ấy ở tầng trên, mình lên tìm anh ấy.
428|上网|shàngwǎng|thượng võng|lên mạng|网 là hình cái lưới: mạng lưới, mạng internet.|晚上 我 喜欢 上网。|wǎnshang wǒ xǐhuan shàngwǎng|Buổi tối tôi thích lên mạng.
429|身体|shēntǐ|thân thể|cơ thể, sức khỏe|体 = 亻 (người) + 本 (gốc): cái gốc của con người.|爷爷 的 身体 很 好。|yéye de shēntǐ hěn hǎo|Sức khỏe của ông rất tốt.
430|生日|shēngrì|sinh nhật|sinh nhật|Hán Việt là "sinh nhật": 生 (sinh) + 日 (ngày).|今天 是 我 的 生日。|jīntiān shì wǒ de shēngrì|Hôm nay là sinh nhật tôi.
431|时|shí|thời|lúc, khi|日 (mặt trời) + 寸 (tấc): đo bóng nắng để biết giờ.|上课 时 别 说话。|shàngkè shí bié shuōhuà|Khi học đừng nói chuyện.
432|事情|shìqing|sự tình|việc, chuyện|事 (sự việc) + 情 (có bộ tim 忄).|我 有 一 件 事情 告诉 你。|wǒ yǒu yí jiàn shìqing gàosu nǐ|Tôi có một chuyện muốn nói với bạn.
433|手|shǒu|thủ|bàn tay|Hình bàn tay xòe các ngón. Khi làm bộ viết là 扌.|吃 饭 前 要 洗 手。|chī fàn qián yào xǐ shǒu|Trước khi ăn phải rửa tay.
434|手表|shǒubiǎo|thủ biểu|đồng hồ đeo tay|手 (tay) + 表 (đồng hồ): đồng hồ trên tay.|这 块 手表 是 爸爸 送 的。|zhè kuài shǒubiǎo shì bàba sòng de|Chiếc đồng hồ này là bố tặng.
435|书包|shūbāo|thư bao|cặp sách|书 (sách) + 包 (túi): túi đựng sách.|我 的 书包 里 有 三 本 书。|wǒ de shūbāo li yǒu sān běn shū|Trong cặp tôi có ba quyển sách.
436|舒服|shūfu|thư phục|thoải mái, dễ chịu|舒 ("thư" trong "thư giãn") + 服 (quần áo).|我 今天 有点儿 不 舒服。|wǒ jīntiān yǒudiǎnr bù shūfu|Hôm nay tôi hơi khó chịu trong người.
437|送|sòng|tống|tặng; tiễn, đưa|辶 (bước đi) + 关: đi tới tận cửa để tiễn. "Tống tiễn".|我 送 你 去 机场。|wǒ sòng nǐ qù jīchǎng|Tôi đưa bạn ra sân bay.
438|虽然|suīrán|tuy nhiên|tuy, mặc dù|Hán Việt "tuy nhiên", nhưng nghĩa là "tuy". Đi cặp với 但是.|虽然 很 累， 但是 我 很 高兴。|suīrán hěn lèi dànshì wǒ hěn gāoxìng|Tuy rất mệt nhưng tôi rất vui.
439|所以|suǒyǐ|sở dĩ|cho nên|Đi cặp: 因为…… 所以…… (vì... nên...).|他 病 了， 所以 没 来。|tā bìng le suǒyǐ méi lái|Anh ấy ốm nên không đến.
440|疼|téng|đông|đau|疒 (bệnh) bao ngoài 冬 (mùa đông): trời lạnh đau người.|我 头 很 疼。|wǒ tóu hěn téng|Tôi đau đầu lắm.
441|踢|tī|thích|đá|足 (chân) ở bên trái: dùng chân để đá.|弟弟 喜欢 踢 足球。|dìdi xǐhuan tī zúqiú|Em trai thích đá bóng.
442|题|tí|đề|câu hỏi, đề bài|是 + 页: "đề" trong "đề thi". Cũng có trong 问题.|这 道 题 太 难 了。|zhè dào tí tài nán le|Câu này khó quá.
443|条|tiáo|điều|(lượng từ) vật dài: đường, quần, cá|Dưới giống 木 (cây): cành cây dài. Dùng đếm đồ dài.|河 里 有 两 条 鱼。|hé li yǒu liǎng tiáo yú|Dưới sông có hai con cá.
444|跳舞|tiàowǔ|khiêu vũ|nhảy múa|Hán Việt "khiêu vũ". 跳 có 足 (chân).|姐姐 会 跳舞。|jiějie huì tiàowǔ|Chị gái biết nhảy.
445|头|tóu|đầu|cái đầu|大 (người to) có hai chấm ở phía trên: phần đầu.|他 头 上 有 一 只 鸟。|tā tóu shang yǒu yì zhī niǎo|Trên đầu anh ấy có một con chim.
446|外国|wàiguó|ngoại quốc|nước ngoài|Hán Việt "ngoại quốc": 外 (ngoài) + 国 (nước).|他 有 很 多 外国 朋友。|tā yǒu hěn duō wàiguó péngyou|Anh ấy có nhiều bạn nước ngoài.
447|外面|wàimiàn|ngoại diện|bên ngoài|外 (ngoài) + 面 (phía). Trái với 里面.|外面 在 下雨。|wàimiàn zài xiàyǔ|Bên ngoài đang mưa.
448|完|wán|hoàn|xong, hết|宀 (mái nhà) + 元: xây xong mái là hoàn thành.|作业 我 写 完 了。|zuòyè wǒ xiě wán le|Tôi viết xong bài tập rồi.
449|万|wàn|vạn|mười nghìn (vạn)|Hán Việt "vạn" = 10.000. Người Trung đếm theo vạn: 两万 = 20.000.|这个 电脑 一 万 块 钱。|zhège diànnǎo yí wàn kuài qián|Máy tính này giá mười nghìn tệ.
450|往|wǎng|vãng|về phía, hướng về|彳 (bước đi) + 主 (chủ): bước về phía chủ nhà. Khác 住 (ở) có 亻.|往 前 走 就 到 了。|wǎng qián zǒu jiù dào le|Đi về phía trước là tới.
451|网上|wǎngshang|võng thượng|trên mạng|网 (mạng) + 上 (trên). 上网 là lên mạng, 网上 là trên mạng.|我 在 网上 买 了 一 本 书。|wǒ zài wǎngshang mǎi le yì běn shū|Tôi mua một quyển sách trên mạng.
452|忘|wàng|vong|quên|亡 (mất) + 心 (tim): mất khỏi tâm trí là quên.|别 忘 了 明天 有 考试。|bié wàng le míngtiān yǒu kǎoshì|Đừng quên mai có bài thi.
453|位|wèi|vị|(lượng từ lịch sự) vị|亻 (người) + 立 (đứng): người đứng ở vị trí của mình.|那 位 先生 是 谁？|nà wèi xiānsheng shì shéi|Vị tiên sinh kia là ai?
454|为什么|wèishénme|vị thập ma|tại sao|为 (vì) + 什么 (cái gì): vì cái gì.|你 为什么 学 汉语？|nǐ wèishénme xué hànyǔ|Tại sao bạn học tiếng Trung?
455|希望|xīwàng|hy vọng|hy vọng, mong|Hán Việt là "hy vọng".|我 希望 你 能 来。|wǒ xīwàng nǐ néng lái|Tôi hy vọng bạn đến được.
456|洗|xǐ|tẩy|rửa, giặt|氵 (nước) + 先 (trước): dùng nước rửa trước đã.|我 在 洗 衣服。|wǒ zài xǐ yīfu|Tôi đang giặt quần áo.
457|洗手间|xǐshǒujiān|tẩy thủ gian|nhà vệ sinh|洗 (rửa) + 手 (tay) + 间 (gian): gian để rửa tay.|请问， 洗手间 在 哪儿？|qǐngwèn xǐshǒujiān zài nǎr|Xin hỏi nhà vệ sinh ở đâu?
458|下来|xiàlái|hạ lai|xuống đây|下 (xuống) + 来 (đến): xuống phía người nói.|我 在 楼下， 你 下来 吧。|wǒ zài lóuxià nǐ xiàlái ba|Tôi ở dưới nhà, bạn xuống đây đi.
459|下面|xiàmiàn|hạ diện|bên dưới|下 (dưới) + 面 (phía).|猫 在 椅子 下面。|māo zài yǐzi xiàmiàn|Con mèo ở dưới ghế.
460|下去|xiàqù|hạ khứ|đi xuống đó|下 (xuống) + 去 (đi): xuống chỗ xa người nói.|他们 在 楼下， 我们 下去 吧。|tāmen zài lóuxià wǒmen xiàqù ba|Họ ở dưới nhà, mình xuống đi.
461|小孩儿|xiǎoháir|tiểu hài nhi|trẻ con|小 (nhỏ) + 孩 (đứa trẻ).|这个 小孩儿 真 好玩儿。|zhège xiǎoháir zhēn hǎowánr|Đứa bé này thật ngộ nghĩnh.
462|小时候|xiǎoshíhou|tiểu thời hậu|hồi nhỏ|小 (nhỏ) + 时候 (lúc): lúc còn nhỏ. Khác 小时 (tiếng đồng hồ).|小时候 我 住 在 奶奶 家。|xiǎoshíhou wǒ zhù zài nǎinai jiā|Hồi nhỏ tôi sống ở nhà bà.
463|笑|xiào|tiếu|cười|⺮ ở trên giống đôi mắt cười híp lại. "Tiếu" trong "tiếu lâm".|她 笑 得 很 好看。|tā xiào de hěn hǎokàn|Cô ấy cười rất đẹp.
464|姓|xìng|tính|họ (tên họ)|女 (nữ) + 生 (sinh): xưa con mang họ mẹ sinh ra.|请问， 您 姓 什么？|qǐngwèn nín xìng shénme|Xin hỏi ngài họ gì?
465|姓名|xìngmíng|tính danh|họ và tên|姓 (họ) + 名 (tên).|请 在 这儿 写 你 的 姓名。|qǐng zài zhèr xiě nǐ de xìngmíng|Hãy viết họ tên của bạn ở đây.
466|颜色|yánsè|nhan sắc|màu sắc|Hán Việt "nhan sắc", nhưng nghĩa là màu sắc.|你 喜欢 什么 颜色？|nǐ xǐhuan shénme yánsè|Bạn thích màu gì?
467|眼睛|yǎnjing|nhãn tình|đôi mắt|Cả hai chữ đều có 目 (con mắt) ở bên trái.|她 的 眼睛 很 大。|tā de yǎnjing hěn dà|Mắt cô ấy rất to.
468|药|yào|dược|thuốc|艹 (cỏ) ở trên: thuốc làm từ cây cỏ.|这个 药 一 天 吃 三 次。|zhège yào yì tiān chī sān cì|Thuốc này ngày uống ba lần.
469|药店|yàodiàn|dược điếm|hiệu thuốc|药 (thuốc) + 店 (cửa hàng).|药店 就 在 医院 旁边。|yàodiàn jiù zài yīyuàn pángbiān|Hiệu thuốc ở ngay cạnh bệnh viện.
470|爷爷|yéye|gia gia|ông nội|父 (cha) ở trên: cha của cha.|爷爷 今年 八十 岁 了。|yéye jīnnián bāshí suì le|Ông năm nay 80 tuổi rồi.
471|一会儿|yíhuìr|nhất hội nhi|một lát|一 (một) + 会儿 (chốc lát).|我们 休息 一会儿 吧。|wǒmen xiūxi yíhuìr ba|Chúng ta nghỉ một lát đi.
472|已经|yǐjīng|dĩ kinh|đã ... rồi|已 hở một nửa, khác 己 (hở hẳn). Thường đi với 了.|他 已经 回 家 了。|tā yǐjīng huí jiā le|Anh ấy đã về nhà rồi.
473|一起|yìqǐ|nhất khởi|cùng nhau|一 (một) + 起 (dậy): cùng dậy một lúc.|我们 一起 去 吃 饭 吧。|wǒmen yìqǐ qù chī fàn ba|Chúng ta cùng đi ăn đi.
474|意思|yìsi|ý tứ|ý nghĩa|Hai chữ đều có 心 (tim) ở dưới: ý trong lòng.|我 不 懂 你 的 意思。|wǒ bù dǒng nǐ de yìsi|Tôi không hiểu ý bạn.
475|阴|yīn|âm|(trời) âm u|阝 + 月 (mặt trăng): không có mặt trời. "Âm u".|今天 是 阴 天。|jīntiān shì yīn tiān|Hôm nay trời âm u.
476|因为|yīnwèi|nhân vị|bởi vì|因 ("nhân" trong "nguyên nhân"). Đi cặp với 所以.|因为 下雨， 所以 我 没 去。|yīnwèi xiàyǔ suǒyǐ wǒ méi qù|Vì trời mưa nên tôi không đi.
477|游|yóu|du|bơi; đi chơi|氵 (nước) ở bên trái: ở dưới nước là bơi.|他 游 得 很 快。|tā yóu de hěn kuài|Anh ấy bơi rất nhanh.
478|游泳|yóuyǒng|du vịnh|bơi lội|Hai chữ đều có 氵 (nước).|我 不 会 游泳。|wǒ bú huì yóuyǒng|Tôi không biết bơi.
479|有意思|yǒuyìsi|hữu ý tứ|thú vị, hay|有 (có) + 意思 (ý vị): có ý vị là hay. Trái với 没意思.|这个 电影 很 有意思。|zhège diànyǐng hěn yǒuyìsi|Bộ phim này rất thú vị.
480|有时|yǒushí|hữu thời|có lúc, đôi khi|有 (có) + 时 (lúc): có lúc.|我 有时 坐 地铁， 有时 走路。|wǒ yǒushí zuò dìtiě yǒushí zǒulù|Tôi có lúc đi tàu điện ngầm, có lúc đi bộ.
481|右|yòu|hữu|bên phải|Có 口 (miệng): tay phải cầm đũa đưa vào miệng.|往 右 走， 就 是 银行。|wǎng yòu zǒu jiù shì yínháng|Đi về bên phải là ngân hàng.
482|右边|yòubian|hữu biên|phía bên phải|右 (phải, có 口) + 边 (bên).|右边 的 那个 人 是 我 哥哥。|yòubian de nàge rén shì wǒ gēge|Người bên phải kia là anh trai tôi.
483|鱼|yú|ngư|con cá|Đầu cá ở trên, thân 田 có vảy, nét ngang là đuôi.|猫 喜欢 吃 鱼。|māo xǐhuan chī yú|Mèo thích ăn cá.
484|远|yuǎn|viễn|xa|辶 (bước đi) + 元: đi mãi mới tới. "Viễn" trong "viễn thông".|你 家 离 这儿 远 吗？|nǐ jiā lí zhèr yuǎn ma|Nhà bạn cách đây có xa không?
485|运动|yùndòng|vận động|thể thao; vận động|Hán Việt "vận động". Hai chữ đều chứa 云 (mây).|你 喜欢 什么 运动？|nǐ xǐhuan shénme yùndòng|Bạn thích môn thể thao nào?
486|站|zhàn|trạm|đứng; trạm, bến|立 (đứng) ở bên trái: đứng ở trạm chờ xe.|老师 站 在 门口。|lǎoshī zhàn zài ménkǒu|Thầy giáo đứng ở cửa.
487|丈夫|zhàngfu|trượng phu|chồng|Hán Việt "trượng phu". 夫 là người đàn ông.|她 丈夫 在 北京 工作。|tā zhàngfu zài běijīng gōngzuò|Chồng cô ấy làm việc ở Bắc Kinh.
488|这么|zhème|giá ma|như thế này, thế này|这 (này) + 么: như này. So với 那么 (như kia).|今天 怎么 这么 冷？|jīntiān zěnme zhème lěng|Sao hôm nay lạnh thế này?
489|这样|zhèyàng|giá dạng|như thế này, kiểu này|这 (này) + 样 (dạng): dạng này.|这个 字 要 这样 写。|zhège zì yào zhèyàng xiě|Chữ này phải viết như thế này.
490|着|zhe|trước|đang (giữ nguyên như thế)|Dưới có 目 (mắt), giống 看. Động từ + 着: đang giữ nguyên trạng thái.|门 开 着 呢。|mén kāi zhe ne|Cửa đang mở mà.
491|正|zhèng|chính|đang; đúng lúc|一 (vạch đích) + 止 (dừng): dừng đúng vạch.|我 正 想 给 你 打 电话。|wǒ zhèng xiǎng gěi nǐ dǎ diànhuà|Tôi đang định gọi cho bạn.
492|周|zhōu|chu|tuần|"Chu" trong "chu kỳ": một vòng bảy ngày.|下 周 我们 有 考试。|xià zhōu wǒmen yǒu kǎoshì|Tuần sau chúng tôi có bài thi.
493|准备|zhǔnbèi|chuẩn bị|chuẩn bị|Hán Việt là "chuẩn bị", đọc cũng gần giống.|你 准备 好 了 吗？|nǐ zhǔnbèi hǎo le ma|Bạn chuẩn bị xong chưa?
494|自己|zìjǐ|tự kỷ|bản thân, tự mình|自 (tự) + 己 (mình). 己 hở hẳn, khác 已.|这 是 我 自己 做 的。|zhè shì wǒ zìjǐ zuò de|Cái này tôi tự làm.
495|走|zǒu|tẩu|đi, đi bộ; rời đi|土 ở trên, phía dưới giống bàn chân bước trên đất.|我们 走 吧！|wǒmen zǒu ba|Chúng ta đi thôi!
496|走路|zǒulù|tẩu lộ|đi bộ|走 (đi) + 路 (đường): đi trên đường.|我 走路 去 学校。|wǒ zǒulù qù xuéxiào|Tôi đi bộ đến trường.
497|足球|zúqiú|túc cầu|bóng đá|足 (chân) + 球 (bóng): bóng chơi bằng chân.|我们 去 看 足球 吧。|wǒmen qù kàn zúqiú ba|Mình đi xem bóng đá đi.
498|最|zuì|tối|nhất|日 ở trên cao nhất. "Tối" trong "tối đa" là nhất.|我 最 喜欢 吃 苹果。|wǒ zuì xǐhuan chī píngguǒ|Tôi thích ăn táo nhất.
499|左|zuǒ|tả|bên trái|Có 工 (công việc): tay trái giữ thước. Bên phải 右 có 口.|从 这儿 往 左 走。|cóng zhèr wǎng zuǒ zǒu|Từ đây đi về bên trái.
500|左边|zuǒbian|tả biên|phía bên trái|左 (trái, có 工) + 边 (bên).|商店 在 酒店 左边。|shāngdiàn zài jiǔdiàn zuǒbian|Cửa hàng ở bên trái khách sạn.
`;

// Học theo chủ đề thay vì theo thứ tự ABC (đỡ nhầm 进 / 近 / 进来 ...). Chữ trùng thì ghi thêm @số.
const TOPICS = [
  ["Gia đình và con người", "爷爷 奶奶 丈夫 妻子 男孩儿 女孩儿 小孩儿 生日 姓 姓名 名 位 自己 个子 高 从小 小时候"],
  ["Ăn uống", "饭馆 肉 鱼 面 咖啡 奶茶 红茶 绿茶 点"],
  ["Màu sắc và đồ vật", "颜色 白色 黑色 红色 绿色 包 书包 本子 笔 床 裤子 手表 花@357 画 鸟 条"],
  ["Cơ thể và sức khỏe", "身体 头 手 眼睛 疼 累 药 药店 舒服 洗 洗手间 笑"],
  ["Trường lớp", "班 教 教室 高中 开学 考 考试 题 词 懂 准备 开始 完 错 记得 忘"],
  ["Đi lại", "路 路上 走 走路 站 车站 地铁 公交车 打车 飞 机场 机票 远 近 离 从 往"],
  ["Vị trí", "前面 后面 里面 外面 上面 下面 旁边 左 左边 右 右边 楼 门 门口 间"],
  ["Thời gian và số", "时 周 有时 经常 已经 正 快要 一会儿 次 每 万"],
  ["Vui chơi", "爱好 球 篮球 足球 踢 跑 跑步 游 游泳 运动 跳舞 旅游 外国 出国 酒店 票 门票 商场 上网 网上 过年"],
  ["Tính chất và cảm nhận", "长 快 慢 坏 晴 阴 快乐 意思 有意思 没意思 不错 可能 最"],
  ["Hành động hằng ngày", "帮 帮忙 打 打开 等 动 拿 送 让 告诉 介绍 希望 花@358 事情 一起"],
  ["Ra vào, lên xuống", "出 进 过@347 出来 出去 出门 进来 进去 回来 回去 过来 过去 上来 上去 下来 下去 起来"],
  ["Từ nối câu và ngữ pháp", "因为 所以 虽然 但是 但 为什么 还是 比 跟 就 别 得 地 着 过@351 啊 这么 那么 这样 那样 不好意思"],
];
