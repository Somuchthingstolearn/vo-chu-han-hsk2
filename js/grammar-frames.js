// Khung công thức, từ hay đi kèm và lỗi dễ sai của từng bài ngữ pháp: khóa bài|công thức|từ|sai > đúng > vì sao (mục nào trống thì web tự lấy)
// Công thức cách nhau bằng " ; ", có thể có "nhãn: " ở đầu và "=ví dụ pinyin" ở cuối. ĐT, TT, DT, LT, CN, TN là chữ viết tắt; (…) là phần bỏ được
const GRAM_FRAME = Object.fromEntries(`
1-小…、第…|Gọi thân mật: 小 họ ; Thứ tự: 第 số|一 二 三 名 天|我 是 二 名 > 我 是 第 二 名 > Nói thứ tự phải có 第.
1-…们|người 们|我 你 他 朋友 老师 同学 孩子|三 个 学生 们 > 三 个 学生 > Đã có số 三 (ba) thì bỏ 们.
1-上、下、里、外、前、后|DT 上 / 下 / 里 / 外 / 前 / 后|桌子 椅子 学校 家 房间|在 上 桌子 > 在 桌子 上 > Nói đồ vật (桌子) trước, vị trí (上) sau.
1-会、能、可以|Biết nhờ học: 会 ĐT ; Có khả năng: 能 ĐT ; Được phép: 可以 ĐT|说 写 开车 做饭 坐 去|他 会 汉语 说 > 他 会 说 汉语 > 会 đứng ngay trước động từ.
1-想、要|Muốn: 想 ĐT ; Muốn, cần: 要 ĐT / DT ; Không muốn: 不想 ĐT|吃 喝 买 去 看|我 想 水 > 我 想 喝 水 > Sau 想 cần có động từ. 想 đi thẳng với danh từ nghĩa là "nhớ".
1-睡觉、上课…|Để nguyên: A B =睡觉 shuìjiào ; Chen vào giữa: A 了 số LT B =睡了一个觉 shuì le yí ge jiào|睡觉 上课 下课 上班 下班 起床 说话|我 睡觉 八 个 小时 > 我 睡 八 个 小时 > Đã nói rõ bao lâu thì chỉ cần 睡, bỏ 觉.
1-什么、谁、哪儿、怎么|Cái gì: CN ĐT 什么 ？ ; Ai: CN 是 谁 ？ ; Ở đâu: CN ĐT 哪儿 ？ ; Thế nào: CN 怎么 ĐT ？|什么 谁 哪儿 怎么 怎么样|什么 你 吃 > 你 吃 什么 > Từ hỏi 什么 đứng ở chỗ của món ăn, không lên đầu câu.
1-几、多少|Số nhỏ (dưới 10): 几 LT DT ？ ; Số bất kỳ: 多少 (LT) DT ？|个 口 岁 本 钱|几 人 > 几 个 人 > Sau 几 phải có từ đếm 个.
1-这、那、有的、有些|Này, kia: 这 / 那 LT DT ; Có một số: 有的 / 有些 DT ĐT|个 本 件 这儿 那儿|这 书 > 这 本 书 > Giữa 这 và 书 phải có từ đếm 本.
1-二 và 两|Đếm, thứ tự: 二 =二月 èr yuè ; Số lượng: 两 LT DT =两个人 liǎng ge rén|个 本 点 月 号|二 个 人 > 两 个 人 > Đếm người thì dùng 两, không dùng 二.
1-Số + lượng từ + danh từ|số LT DT =三本书 sān běn shū|个 本 件 块|三 书 > 三 本 书 > Giữa số và đồ vật phải có từ đếm 本.
1-很、非常、太、真|很 / 非常 / 真 TT ; Quá: 太 TT 了|好 大 贵 热 冷 高兴 漂亮|很 非常 好 > 非常 好 > Chỉ dùng một từ chỉ mức độ.
1-都、也|Đều: CN 都 ĐT ; Cũng: CN 也 ĐT ; Cũng đều: CN 也 都 ĐT|我们 他们 大家 是 去|都 我们 去 > 我们 都 去 > Nói người trước, rồi mới đến 都.
1-在、正在 + động từ|CN 在 / 正在 ĐT (呢)|看 吃 学习 做饭 睡觉 上课|我 在 看 书 了 > 我 在 看 书 呢 > Việc đang làm thì cuối câu dùng 呢, không dùng 了.
1-再|再 ĐT ; Làm lại một chút: 再 ĐT 一下|说 看 来 吃 明天|请 说 再 一下 > 请 再 说 一下 > 再 đứng trước động từ, ngược với "nói lại" trong tiếng Việt.
1-还|Vẫn đang: 还 在 ĐT / nơi ; Vẫn chưa: 还 没 ĐT ; Còn muốn: 还 想 ĐT|在 没有 想 来|他 没 还 来 > 他 还 没 来 > 还 đứng trước 没.
1-不 và 没（有）|Không (thói quen, ý muốn): 不 ĐT ; Đã không, chưa: 没 (有) ĐT ; Không có: 没有 DT|去 来 吃 喝 时间 钱|我 不 有 钱 > 我 没有 钱 > "Không có" luôn là 没有.
1-不要 + động từ|不要 ĐT|说话 玩 喝 走|请 不 说话 > 请 不要 说话 > Bảo người khác đừng làm gì thì dùng 不要.
1-在 + nơi chốn + động từ|CN 在 nơi ĐT|家 学校 医院 公司 饭店|我 学习 在 学校 > 我 在 学校 学习 > Nói nơi chốn trước, việc làm sau.
1-和、对|Cùng làm: A 和 B ĐT ; Đối với: A 对 B TT|朋友 妈妈 老师 身体 好|我 去 商店 和 朋友 > 我 和 朋友 去 商店 > Đi cùng ai thì nói trước động từ.
1-的|A 的 B ; Người thân, bỏ được: A B =我妈妈 wǒ māma|我 你 书 手机 朋友|书 的 我 > 我 的 书 > Người có đồ đứng trước, đồ vật đứng sau.
1-Động từ + 了|Đã làm: CN ĐT 了 số LT DT ; Chưa làm: CN 没 ĐT|吃 喝 买 写 看|我 没 吃 了 > 我 没 吃 > Đã có 没 thì bỏ 了.
1-…了 (cuối câu)|câu 了 =下雨了 xiàyǔ le|下雨 冷 热 晚|我 没 想 去 了 > 我 不 想 去 了 > "Không … nữa" là 不 … 了.
1-吗、呢、吧|Có phải không: câu 吗 ？ ; Còn … thì sao: người 呢 ？ ; Rủ, đoán: câu 吧|是 好 有 去|你 是 谁 吗 > 你 是 谁 > 谁 đã là từ hỏi, không thêm 吗.
1-Chủ ngữ + động từ + tân ngữ|CN ĐT TN|吃 喝 看 买 米饭 水 书|我 吃 不 米饭 > 我 不 吃 米饭 > Từ phủ định đứng trước động từ.
1-Chủ ngữ + 很 + tính từ|Là vậy: CN 很 TT ; Không: CN 不 TT|高兴 漂亮 好 忙 大|我 是 很 高兴 > 我 很 高兴 > Tả cảm xúc thì dùng 很, không dùng 是.
1-Chủ ngữ + thời gian/số|Ngày: CN ngày ; Tuổi: CN số 岁 ; Giá: CN số 块|今天 星期日 岁 号 块|我 是 十 岁 > 我 十 岁 > Nói tuổi không cần 是.
1-Định ngữ + 的 + danh từ|bổ_nghĩa 的 DT|新 好 好看 好吃 漂亮|衣服 新 的 > 新 的 衣服 > Phần tả (新的) đứng trước đồ vật.
1-Thời gian + động từ|CN thời_gian ĐT ; thời_gian CN ĐT|今天 明天 昨天 早上 晚上 现在|我 去 明天 > 我 明天 去 > Thời gian đứng trước hành động.
1-Động từ + 一下|ĐT 一下|看 等 听 问 坐|请 一下 等 > 请 等 一下 > 一下 đứng sau động từ.
1-Động từ + 不/没 + động từ|Một chữ: A 不 A =去不去 qù bú qù ; Hai chữ: A B 不 A B =喜欢不喜欢 xǐhuan bù xǐhuan ; Có hay không: 有 没有 DT|去 是 好 吃 喜欢|你 去 不 去 吗 > 你 去 不 去 > 去不去 đã là câu hỏi, không thêm 吗.
1-A 是 B|Là: A 是 B ; Không phải: A 不 是 B|老师 学生 医生 朋友|他 没 是 老师 > 他 不 是 老师 > Phủ định của 是 luôn là 不是.
1-A 有 B|Có: A 有 B ; Không có: A 没有 B|哥哥 车 书 时间 钱|我 不 有 车 > 我 没有 车 > "Không có" luôn là 没有.
1-Nơi + 有/是 + vật|Có gì ở đó: nơi 有 DT ; Đó là gì: nơi 是 DT|桌子 学校 商店 旁边|在 桌子 上 有 书 > 桌子 上 有 书 > Nơi chốn mở đầu câu thì không cần 在.
1-去/来 + (nơi) + động từ|CN 去 / 来 (nơi) ĐT TN|超市 商店 学校 买 看 吃|我 买 菜 去 超市 > 我 去 超市 买 菜 > Nói nơi đến trước, việc định làm sau.
1-坐/开 + xe + 去 + nơi|Đi bằng xe: CN 坐 xe 去 nơi ; Tự lái: CN 开 车 去 nơi|飞机 火车 出租车 地铁 车|我 去 中国 坐 飞机 > 我 坐 飞机 去 中国 > Nói phương tiện trước, nơi đến sau.
1-给 + người + vật|CN 给 người DT|书 水 钱 手机 苹果|给 书 我 > 给 我 书 > Người nhận nói trước, đồ vật nói sau.
1-年 → 月 → 日 → 星期|số 年 số 月 số 日 星期 số|年 月 日 号 星期|今天 是 一 日 十 月 > 今天 是 十 月 一 日 > Tháng nói trước, ngày nói sau.
1-…点…分、半|Giờ phút: số 点 số 分 ; Giờ rưỡi: số 点 半 ; Có buổi: buổi số 点|早上 上午 中午 下午 晚上 现在|八 点 晚上 > 晚上 八 点 > Buổi nói trước, giờ nói sau.
2-Động từ lặp lại: 看看、看一看|Một chữ: A A =看看 kànkan ; Thêm 一: A 一 A =看一看 kàn yi kàn ; Đã làm: A 了 A =看了看 kàn le kàn ; Hai chữ: A B A B =休息休息 xiūxi xiūxi|看 听 想 试 休息 学习|我 看 看 了 > 我 看 了 看 > Việc đã làm thì 了 nằm giữa hai chữ.
2-Tính từ lặp lại: 大大的、高高兴兴|Một chữ: A A 的 =大大的 dàdà de ; Hai chữ: A A B B =高高兴兴 gāogāoxìngxìng|大 小 红 高兴 漂亮 干净|很 大 大 的 > 大 大 的 > Đã lặp chữ thì không thêm 很.
2-这么/那么 + tính từ|Thế này: 这么 TT ; Thế kia: 那么 TT|大 多 贵 冷 忙|今天 很 这么 热 > 今天 这么 热 > Đã có 这么 thì bỏ 很.
2-每 + lượng từ + danh từ + 都|每 LT DT 都 ĐT ; Không cần lượng từ: 每 天 / 年 都 ĐT|天 年 个 星期 人|每 个 天 > 每 天 > 天 đi thẳng với 每, không cần 个.
2-条、位、间、名、次|Đếm vật, người: số 条 / 位 / 间 / 名 DT ; Đếm số lần: ĐT số 次|鱼 老师 房间 学生 去|我 去 过 两 个 > 我 去 过 两 次 > Đếm số lần thì dùng 次.
2-多/多么 + tính từ|Hỏi: 多 TT ？ ; Khen, than: 多 / 多么 TT 啊 ！|大 高 长 远|你 多 大 吗 > 你 多 大 > 多 đã là từ để hỏi, không thêm 吗.
2-最|最 TT ; 最 喜欢 DT / ĐT|好 大 高 喜欢 便宜|他 最 很 高 > 他 最 高 > Đã có 最 thì bỏ 很.
2-已经 … 了|CN 已经 ĐT 了|走 到 吃 开始|我 吃 已经 饭 了 > 我 已经 吃 饭 了 > 已经 đứng trước động từ.
2-常、经常、有时|Hay: CN 常 / 经常 ĐT ; Không hay: CN 不 常 ĐT ; Lúc thì … lúc thì: 有时 A ， 有时 B|去 来 看 运动|他 去 经常 那儿 > 他 经常 去 那儿 > 经常 đứng trước động từ.
2-别 + động từ (+了)|Đừng: 别 ĐT ; Đừng … nữa: 别 ĐT 了|说话 走 玩 哭|你 不 别 走 > 你 别 走 > 别 đã có nghĩa là đừng, không thêm 不.
2-就|Sớm, nhanh: thời_gian 就 ĐT ; Ngay, chính là: 就 在 / 是 DT|点 分钟 到 来|他 六 点 起床 就 了 > 他 六 点 就 起床 了 > 就 đứng trước động từ.
2-从 … 到 …|从 A 到 B|家 学校 早上 晚上 星期|从 我 家 学校 很 近 > 从 我 家 到 学校 很 近 > Có điểm đầu và điểm cuối thì cần cả 从 và 到.
2-往 + hướng + động từ|往 hướng ĐT|前 后 左 右 里 走|走 往 前 > 往 前 走 > Nói hướng trước, đi sau.
2-给/跟 + người + động từ|Cho ai: 给 người ĐT ; Cùng ai: 跟 người (一起) ĐT|打电话 做饭 买 一起 说|我 去 跟 他 > 我 跟 他 去 > Nói "cùng ai" trước, hành động sau.
2-A 离 B + 远/近|Xa gần: A 离 B 很 远 / 近 ; Bao xa: A 离 B số 公里|远 近 公里 学校|我 家 从 学校 很 远 > 我 家 离 学校 很 远 > Nói khoảng cách thì dùng 离, không dùng 从.
2-Động từ + 得 + tính từ|ĐT 得 TT ; Có tân ngữ: TN ĐT 得 TT ; Lặp động từ: ĐT TN ĐT 得 TT =说汉语说得很好 shuō hànyǔ shuō de hěn hǎo|快 慢 好 早 晚|他 说 很 快 > 他 说 得 很 快 > Nhận xét việc nói thì cần 得 ngay sau 说.
2-Tính từ + 地 + động từ|TT 地 ĐT|高兴 认真 快 慢|他 高兴 的 说 > 他 高兴 地 说 > Trước động từ viết 地, không viết 的. Cả hai đều đọc là de.
2-Động từ + 过|Đã từng: ĐT 过 ; Chưa từng: 没 ĐT 过 ; Hỏi: ĐT 过 吗 ？|去 吃 看 来 学|我 不 去 过 > 我 没 去 过 > "Chưa từng" là 没 … 过, không dùng 不.
2-Động từ + 着|Đang ở trạng thái: ĐT 着 ; Vừa A vừa B: A 着 B =笑着说 xiào zhe shuō|穿 坐 站 开 笑 拿|他 坐 着 了 > 他 坐 着 > 着 tả trạng thái đang kéo dài, không đi với 了.
2-Cụm từ + 的 (không có danh từ)|A 的 =红的 hóng de|红 白 新 大 我|我 要 红 > 我 要 红 的 > Bỏ danh từ được, nhưng phải giữ 的.
2-什么的|A 、 B 什么的|水果 牛奶 苹果 书|我 买 了 什么的 苹果 > 我 买 了 苹果 什么的 > 什么的 đứng cuối phần liệt kê.
2-Động từ + 完/好/懂/错/会|Đã có kết quả: ĐT 完 / 好 / 懂 / 错 / 会 ; Chưa: 没 ĐT 完 / 好 / 懂 / 会|完 好 懂 错 听 看 写|我 不 听 懂 > 我 没 听 懂 > Kết quả chưa đạt thì dùng 没.
2-Động từ + 来/去|ĐT 来 / 去 ; Có nơi chốn: ĐT nơi 来 / 去 =回家去 huí jiā qù|回 进 出 上 下|他 回 去 家 > 他 回 家 去 > Nơi chốn (家) nằm giữa 回 và 去.
2-Động từ + 出来、进去、起来…|ĐT 进 / 出 / 上 / 下 / 回 / 过 来 / 去 ; Đứng lên, dậy: ĐT 起来|走 跑 站 拿 出来 进去 起来|他 走 去 进 > 他 走 进 去 > Hướng (进) nói trước, 来 hoặc 去 nói sau.
2-Động từ + khoảng thời gian|ĐT 了 bao_lâu (TN)|年 月 天 小时 分钟|我 一 年 学 汉语 > 我 学 一 年 汉语 > Bao lâu thì nói sau hành động.
2-Tính từ + (一)点儿|Hơn một chút: TT 一点儿 ; Hơi, không vừa ý: 有点儿 TT|便宜 快 慢 大 早|今天 一点儿 冷 > 今天 有点儿 冷 > Trước tính từ dùng 有点儿, sau tính từ mới dùng 一点儿.
2-A 比 B + tính từ|A 比 B TT ; Hơn một chút: A 比 B TT 一点儿 ; Hơn bao nhiêu: A 比 B TT số LT|高 大 冷 热 贵 便宜|他 比 我 很 高 > 他 比 我 高 > Câu có 比 thì không thêm 很.
2-A 没有 B (那么) + tính từ|A 没有 B (那么) TT|高 大 热 冷 贵|我 没有 他 很 高 > 我 没有 他 高 > Câu so sánh không thêm 很.
2-是 … 的|Khi nào: 是 thời_gian ĐT 的 ; Ở đâu: 是 在 nơi ĐT 的 ; Bằng gì: 是 坐 xe ĐT 的|时候 怎么 在 坐 来|我 是 昨天 来 了 > 我 是 昨天 来 的 > Đã dùng 是 để nhấn mạnh thì kết thúc bằng 的.
2-请/叫/让 + người + động từ|A 请 / 叫 / 让 B ĐT|请 叫 让 去 吃|妈妈 叫 去 我 买 菜 > 妈妈 叫 我 去 买 菜 > Người được bảo đứng ngay sau 叫.
2-Nơi + động từ + 着 + vật|nơi ĐT 着 số LT DT|站 坐 放 桌子 门口|桌子 上 放 在 一 本 书 > 桌子 上 放 着 一 本 书 > Tả vật đang ở đó thì dùng 着.
2-A 还是 B?|A 还是 B ？|茶 咖啡 今天 明天|你 喝 茶 还是 咖啡 吗 > 你 喝 茶 还是 咖啡 > Đã hỏi bằng 还是 thì không thêm 吗.
2-还是 … 吧|还是 ĐT 吧|去 坐 买 休息|我们 去 还是 吧 > 我们 还是 去 吧 > 还是 đứng trước động từ, 吧 đứng cuối câu.
2-要/快要/就要 … 了|Sắp: 要 / 快要 ĐT 了 ; Có thời điểm rõ: thời_gian 就要 ĐT 了|下雨 开始 到 走|明天 快要 走 了 > 明天 就要 走 了 > Đã nói rõ 明天 thì dùng 就要.
2-都 … 了|都 thời_gian / số 了|点 岁 晚|十 点 都 了 > 都 十 点 了 > 都 đứng trước con số hoặc thời gian.
2-Chủ ngữ lớn + chủ ngữ nhỏ + vị ngữ|A B 很 TT =我头很疼 wǒ tóu hěn téng|头 身体 个子 眼睛 疼|他 个子 是 很 高 > 他 个子 很 高 > Trước tính từ không dùng 是.
2-虽然 … 但是 …|虽然 A ， 但是 B|虽然 但是 难 累|虽然 很 累 ， 很 高兴 > 虽然 很 累 ， 但是 很 高兴 > Vế sau cần 但是.
2-因为 … 所以 …|因为 A ， 所以 B ; Bỏ bớt một từ: A ， 所以 B|因为 所以 病 下雨|所以 下雨 ， 因为 我 没 去 > 因为 下雨 ， 所以 我 没 去 > Nguyên nhân đi với 因为, kết quả đi với 所以.
2-一 … 就 …|一 A 就 B|到 看 听 下课|一 我 到 家 就 睡觉 > 我 一 到 家 就 睡觉 > 一 đứng sau chủ ngữ, ngay trước động từ.
2-几、多 chỉ số ước chừng|Vài: 几 LT DT ; Hơn (số tròn chục): số 多 LT DT ; Hơn (dưới 10): số LT 多 DT|十 个 年 月 天|二 十 个 多 人 > 二 十 多 个 人 > Số tròn chục thì 多 đứng trước lượng từ.
2-A 比 B + tính từ + 多了/得多|A 比 B TT 多了 ; A 比 B TT 得多|冷 热 贵 便宜 远 大|今天 比 昨天 很 冷 > 今天 比 昨天 冷 多了 > Trong câu 比 không dùng 很. Muốn nói "hơn nhiều" thì thêm 多了.
2-A + động từ + 得 + 比 B + tính từ|A ĐT 得 比 B TT ; Nói cách khác: A 比 B ĐT 得 TT|快 慢 早 晚 好看|他 跑 比 我 得 快 > 他 跑 得 比 我 快 > 得 phải đứng ngay sau động từ.
2-Động từ + 过/了 + số + 次|ĐT 过 số 次 ; Có nơi chốn: ĐT 过 số 次 nơi ; Có người: ĐT 过 người số 次|去 来 看 见|我 两 次 去 过 北京 > 我 去 过 两 次 北京 > Số lần đứng sau động từ, ngược với "hai lần đi".
3-…子、…家、…员|Đồ vật: A 子 =桌子 zhuōzi ; Người giỏi nghề: A 家 =画家 huàjiā ; Người làm việc: A 员 =服务员 fúwùyuán||我 想 当 画 人 > 我 想 当 画家 > Người giỏi một nghề thường có đuôi 家.
3-应该、该、需要、得(děi)|应该 / 该 / 需要 / 得 ĐT||你 应该 了 休息 > 你 应该 休息 > Sau 应该 là động từ, không thêm 了.
3-愿意 + động từ|Sẵn lòng: 愿意 ĐT ; Không muốn: 不 愿意 ĐT||我 没 愿意 去 > 我 不 愿意 去 > Ý muốn thì phủ định bằng 不.
3-见面、结婚、洗澡…|Với ai: 跟 người A B =跟他见面 gēn tā jiànmiàn ; Chen vào giữa: A 过 số 次 B =见过一次面 jiàn guo yí cì miàn|见面 结婚 洗澡|我 见面 他 > 我 跟 他 见面 > 见面 không nối thẳng với người, phải thêm 跟 ở trước.
3-谁/什么/哪儿 + 都|Ai, gì, đâu cũng: 谁 / 什么 / 哪儿 都 ĐT ; Ai, gì, đâu cũng không: 谁 / 什么 / 哪儿 都 不 ĐT||他 都 知道 什么 > 他 什么 都 知道 > Từ hỏi đứng trước 都.
3-Từ hỏi … từ hỏi …|Gì thì nấy: A 什么 就 B 什么 ; Ai thì người đó: 谁 A 谁 B||你 想 吃 什么 就 吃 > 你 想 吃 什么 就 吃 什么 > Từ hỏi phải lặp lại ở vế sau.
3-Lượng từ lặp: 个个、张张|A A 都 TT =个个都很高 gègè dōu hěn gāo||每 个个 都 很 高 > 个个 都 很 高 > 个个 đã có nghĩa là từng người, không thêm 每.
3-把、双、张、种、层、封…|số 把 / 双 / 张 / 种 / 层 / 封 DT||一 个 鞋 > 一 双 鞋 > Giày đi theo đôi nên dùng 双.
3-比较、更、特别、挺、极|比较 / 更 / 特别 TT ; Khá: 挺 TT 的 ; Cực kỳ: TT 极 了||这个 更 很 好 > 这个 更 好 > Đã có 更 thì bỏ 很.
3-才 và 就|Muộn, mãi mới: thời_gian 才 ĐT ; Sớm, đã: thời_gian 就 ĐT 了||他 十 点 就 来 ， 太 晚 了 > 他 十 点 才 来 ， 太 晚 了 > Muộn hơn mong đợi thì dùng 才.
3-刚、刚刚、刚才|Vừa mới: CN 刚 / 刚刚 ĐT ; Lúc nãy: 刚才 CN ĐT||我 到 刚 家 > 我 刚 到 家 > 刚 đứng trước động từ.
3-又 và 再|Đã lặp lại: 又 ĐT 了 ; Sẽ lặp lại: 再 ĐT||他 昨天 再 来 了 > 他 昨天 又 来 了 > Việc đã lặp lại rồi thì dùng 又, sắp lặp lại mới dùng 再.
3-一直、总是|Suốt: CN 一直 ĐT ; Luôn luôn: CN 总是 ĐT||雨 下 一直 > 雨 一直 下 > 一直 đứng trước động từ.
3-大概、一定、好像、差不多|CN 大概 / 一定 / 好像 / 差不多 ĐT||他 病 好像 了 > 他 好像 病 了 > 好像 đứng trước điều mình đoán.
3-当然、其实、终于|||他 来 终于 了 > 他 终于 来 了 > 终于 đứng trước động từ.
3-不用、不必|不用 / 不必 ĐT||你 没 用 去 > 你 不用 去 > "Không cần" luôn là 不用.
3-为、为了|Vì ai: 为 người ĐT ; Để làm gì: 为了 mục_đích ， câu||为了 我 学 汉语 ， 去 中国 > 为了 学 汉语 ， 我 去 中国 > 为了 đi thẳng với mục đích, chủ ngữ để ở vế sau.
3-向 + hướng/người|向 hướng / người ĐT||我们 学习 向 他 > 我们 向 他 学习 > 向 + người đứng trước động từ.
3-关于|关于 DT 的 DT ; 关于 DT ， câu||这 是 一 本 书 关于 中国 > 这 是 一 本 关于 中国 的 书 > Phần bổ nghĩa đứng trước danh từ và cần 的.
3-根据|根据 DT ， câu||我们 决定 根据 天气 > 我们 根据 天气 决定 > 根据 đứng trước động từ.
3-把 + vật + động từ + 在/到 + nơi|CN 把 DT ĐT 在 / 到 nơi||我 放 书 在 桌子 上 > 我 把 书 放 在 桌子 上 > Có 把 thì đưa đồ vật (书) lên trước hành động.
3-把 + vật + động từ + (给) + người|CN 把 DT (ĐT) 给 người||请 把 手机 我 给 > 请 把 手机 给 我 > Người nhận đứng sau 给.
3-把 + vật + động từ + kết quả|CN 把 DT ĐT kết_quả 了||我 把 作业 写 > 我 把 作业 写 完 了 > Câu 把 phải nói rõ kết quả, không để động từ đứng một mình.
3-被 + (người) + động từ + …|Có người làm: A 被 B ĐT kết_quả 了 ; Không nói ai làm: A 被 ĐT kết_quả 了||蛋糕 被 吃 弟弟 了 > 蛋糕 被 弟弟 吃 了 > Người làm đứng ngay sau 被.
3-Động từ + 到/住/走/上|ĐT 到 / 住 / 走 / 上||我 找 手机 到 了 > 我 找 到 手机 了 > 到 dính liền sau động từ.
3-Động từ + 起来/下去|Bắt đầu: ĐT 起来 ; Tiếp tục: ĐT 下去||大家 起来 笑 了 > 大家 笑 起来 了 > 起来 đứng sau động từ khi có nghĩa "bắt đầu".
3-Động từ + 得/不 + kết quả|Làm được: ĐT 得 kết_quả =听得懂 tīng de dǒng ; Không làm được: ĐT 不 kết_quả =听不懂 tīng bu dǒng||我 不 听 得 懂 > 我 听 不 懂 > "Không … được" thì đặt 不 vào giữa, thay cho 得.
3-Tính từ + 得很/极了|||今天 很 热 极了 > 今天 热 极了 > Đã có 极了 thì bỏ 很.
3-Động từ + 了 + thời gian + 了|ĐT 了 bao_lâu 了||他 两 年 来 中国 了 > 他 来 中国 两 年 了 > Khoảng thời gian đứng sau động từ.
3-Động từ + tân ngữ + động từ + bổ ngữ|ĐT TN ĐT 得 TT =说汉语说得很好 shuō hànyǔ shuō de hěn hǎo||他 说 汉语 得 很 好 > 他 说 汉语 说 得 很 好 > 得 phải đứng ngay sau động từ, nên lặp lại động từ.
3-A 比 B 更/还 + tính từ|||哥哥 比 我 很 高 > 哥哥 比 我 更 高 > Trong câu 比 dùng 更 hoặc 还, không dùng 很.
3-A 跟 B 一样 (+ tính từ)|Giống nhau: A 跟 B 一样 ; Cùng một mức: A 跟 B 一样 TT ; Khác nhau: A 跟 B 不 一样||我 一样 高 跟 你 > 我 跟 你 一样 高 > 跟 + người đứng trước 一样.
3-A 比 B 多/少/早/晚 + động từ + lượng|A 比 B 多 / 少 / 早 / 晚 ĐT số LT||我 早 到 比 他 十 分钟 > 我 比 他 早 到 十 分钟 > 比 + người đứng trước, khoảng chênh đứng cuối.
3-A 不比 B + tính từ|||他 比 我 不 高 > 他 不比 我 高 > 不 đứng trước 比.
3-越来越 + tính từ|||天气 越来越 很 冷 > 天气 越来越 冷 > Đã có 越来越 thì bỏ 很.
3-越 … 越 …|||雨 越 下 很 大 > 雨 越 下 越 大 > 越 phải có đủ hai lần.
3-除了 … (以外)，还/都 …|||除了 茶 ， 我 喜欢 咖啡 > 除了 茶 ， 我 还 喜欢 咖啡 > Muốn nói "còn thêm nữa" thì vế sau cần 还.
3-从 … 起|||从 起 明天 > 从 明天 起 > Mốc thời gian nằm giữa 从 và 起.
3-对 … 来说|||对 我 说 ， 汉字 很 难 > 对 我 来说 ， 汉字 很 难 > "Đối với tôi" là 对我来说. 对我说 nghĩa là "nói với tôi".
3-一 + lượng từ + 也/都 + 不/没|Không một ai, không cái nào: 一 LT DT 也 / 都 不 / 没 ĐT ; Không chút nào: 一点儿 也 不 TT||我 一 个 人 也 认识 > 我 一 个 人 也 不 认识 > Phải có 不 hoặc 没 thì mới thành "không một ai".
3-(在) … 以前/以后/的时候|||以前 睡觉 要 洗澡 > 睡觉 以前 要 洗澡 > "Trước khi ngủ": 以前 đứng sau, ngược với tiếng Việt.
3-在 … 上/下/中|||在 老师 的 帮助 ， 我 会 了 > 在 老师 的 帮助 下 ， 我 会 了 > Đã mở bằng 在 thì cần 下 ở cuối cụm.
3-该 … 了|||睡觉 该 了 > 该 睡觉 了 > 该 đứng trước động từ.
3-什么 … 啊|||什么 贵 啊 > 贵 什么 啊 > Muốn cãi lại "đắt gì đâu" thì 什么 đứng sau. 什么贵啊 là hỏi "cái gì đắt".
3-看来、看起来、看上去|||他 看起来 是 很 累 > 他 看起来 很 累 > Trước tính từ không dùng 是.
3-不是 … 吗？|不是 câu 吗 ？|去 看 说 知道|你 不 去 过 吗 > 你 不 是 去 过 吗 > Hỏi "chẳng phải … sao" cần đủ 不是.
3-先 … 再/然后 …|||我们 再 吃 饭 ， 先 看 电影 > 我们 先 吃 饭 ， 再 看 电影 > 先 cho việc làm trước, 再 cho việc làm sau.
3-或者 … 或者 …|||你 喝 茶 或者 咖啡 ？ > 你 喝 茶 还是 咖啡 ？ > Hỏi để chọn thì dùng 还是. 或者 chỉ dùng trong câu kể.
3-又 … 又 …|||苹果 又 大 和 甜 > 苹果 又 大 又 甜 > Không nối hai tính từ bằng 和, hãy lặp lại 又.
3-一边 … 一边 …|||他 一边 高 一边 好看 > 他 又 高 又 好看 > 一边 chỉ đi với động từ. Tính từ thì dùng 又.
3-一会儿 … 一会儿 …|||天气 一会儿 冷 ， 热 > 天气 一会儿 冷 ， 一会儿 热 > 一会儿 phải có đủ hai lần.
3-不但 … 而且 …|||他 而且 会 唱 ， 不但 会 跳 > 他 不但 会 唱 ， 而且 会 跳 > 不但 đứng ở vế trước, 而且 ở vế sau.
3-如果 … (的话)，就 …|||如果 下雨 ， 就 我 不 去 > 如果 下雨 ， 我 就 不 去 > 就 đứng sau chủ ngữ.
3-只有 … 才 …|||只有 多 练习 ， 就 能 学 好 > 只有 多 练习 ， 才 能 学 好 > 只有 đi với 才.
3-只要 … 就 …|||只要 你 来 ， 我 才 高兴 > 只要 你 来 ， 我 就 高兴 > 只要 đi với 就.
3-大概 + số; 两三个|Khoảng: 大概 số LT DT ; Hai ba: 两 三 LT DT||二 三 个 人 > 两 三 个 人 > Trước lượng từ dùng 两, không dùng 二.
4-再也不/没 …|Không bao giờ nữa: 再也不 ĐT 了 ; Từ đó chưa lần nào: 再也没 ĐT 过|去 来 见 说|
4-X 也得 X，不 X 也得 X|A 也得 A ， 不 A 也得 A|去 吃 学 做|
6-Vật/việc + 把 + người + động từ|vật / việc 把 người ĐT kết_quả 了||
7-Câu ghép nhiều tầng|虽然 A ， 但是 因为 B ， 所以 câu||
7-Thứ tự thời gian, không gian, lô-gic|Thứ tự trước sau: 首先 A ， 然后 B ， 最后 câu||
7-Lược chủ ngữ|Chủ ngữ chỉ nói một lần: CN ĐT ， ĐT ， 就 ĐT||
`.trim().split("\n").map(l => l.split("|")).map(([k, f, v, e]) => [k, { f, v, e }]));
