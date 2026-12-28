// Hình minh họa (emoji) cho những từ có hình rõ nghĩa, dùng cho Ghép hình và Video từ vựng
const PICS = Object.fromEntries([...`
八8️⃣ 爸爸👨 包子🥟 杯子🥛 病🤒 茶🍵 唱🎤 车🚙 吃🍽️ 出租车🚕 打电话📞 大学生🧑‍🎓 电话☎️ 电脑💻 电视📺 电影🎬 二2️⃣ 饭🍚 飞机✈️ 高兴😄 歌🎵 狗🐶 喝🥤 火车🚆 鸡蛋🥚 九9️⃣ 开车🚗 看👀 看病🩺 冷🥶 六6️⃣ 妈妈👩 猫🐱 米饭🍚 面包🍞 面条儿🍜 牛奶🥛 苹果🍎 七7️⃣ 起床🌅 钱💰 热🥵 三3️⃣ 商店🏪 生病🤒 十🔟 手机📱 书📖 水💧 水果🍇 睡觉😴 说话🗣️ 四4️⃣ 听👂 五5️⃣ 下雨🌧️ 写✍️ 学校🏫 雪❄️ 衣服👚 医生🧑‍⚕️ 医院🏥 椅子🪑 一1️⃣ 雨☔ 中国🇨🇳 朋友🧑‍🤝‍🧑 老师👩‍🏫 孩子🧒 休息🛋️ 晚上🌃 早上🌄
包👜 笔🖊️ 床🛏️ 打车🚕 地铁🚇 飞🕊️ 公交车🚌 黑色⚫ 红色🔴 白色⚪ 绿色🟢 花🌸 画🎨 机场🛫 机票🎫 咖啡☕ 考试📝 裤子👖 快乐😊 篮球🏀 哭😭 旅游🧳 门🚪 奶茶🧋 奶奶👵 爷爷👴 男孩儿👦 女孩儿👧 鸟🐦 跑步🏃 票🎟️ 球⚽ 肉🥩 商场🏬 生日🎂 手✋ 手表⌚ 书包🎒 疼🤕 跳舞💃 忘🤷 洗🧼 洗手间🚻 笑😂 颜色🌈 眼睛👁️ 药💊 游泳🏊 鱼🐟 走路🚶 足球⚽ 晴☀️ 起来🧍
电⚡ 米🌾 脸🙂 马🐴 海🌊 山⛰️ 风🌬️ 音乐🎶 牛🐮 酒🍷 脚🦶 鞋👟 照片🖼️ 纸📄 结婚💒 蓝🔵 腿🦵 树🌳 房子🏠 鸡🐔 嘴👄 办公室🏢 动物🦁 草🌿 船🚢 羊🐑 冬天⛄ 太阳☀️ 头发💇 河🏞️ 糖🍬 灯💡 刷🪥 冰🧊 礼物🎁 作业📚 爬🧗 骑🚴 生气😡 报纸📰 碗🥣 感冒🤧 牙🦷 公园🏞️ 数学➗ 相机📷 笔记本📓 聪明🧠 运动员🏅 锻炼🏋️ 蛋糕🍰 安静🤫 啤酒🍺 自行车🚲 夏天🏖️ 春天🌷 秋天🍂 难过😢 洗澡🛀 图书馆🏛️ 耳朵👂 地图🗺️ 月亮🌙 沙发🛋️ 宾馆🏨 开会👥 拍照📸 伞☂️ 冰箱🧊 电梯🛗 信用卡💳 网球🎾 邮件📧 香蕉🍌 大衣🧥 耳机🎧 西瓜🍉 衬衫👔 行李🧳 楼梯🪜 起飞🛫 画家👩‍🎨 筷子🥢 裙子👗 羽毛球🏸 大熊猫🐼 卫生间🚽 瓶子🍾 打扫🧹 邮箱📮 菜单📋 箱子📦 上衣👕 开花🌼 护照🛂 方便面🍜 课本📘 铅笔✏️ 短裤🩳 盘子🍽️ 牙刷🪥 红绿灯🚦 冰激凌🍦 勺子🥄 高铁🚄 发烧🤒 信✉️ 司机🧑‍✈️ 握手🤝 新年🎆 病人🤕 游戏🎮 比赛🏆 花园🏡 饱😋 饿🤤 渴🥤 害怕😨 奇怪🤨 着急😰 汽车🚙 银行🏦 世界🌍 时间⏰ 名人🌟 聊天儿💬 担心😟
绝了🤩 夯🔨 上头😵‍💫 离谱🤯 封神👑 无语😑 崩溃😫 社死🫣 尴尬😬 扎心💘 治愈🌤️ 佛系🧘 躺平🛌 心累😮‍💨 社恐🙈 社牛📣 戏精🎭 学霸🤓 吃货😋 显眼包🤡 大佬😎 小白🐣 宅🏠 颜值💅 咸鱼🐟 闺蜜👯‍♀️ 哥们儿👬 约📅 放鸽子🕊️ 秒回⚡ 潜水🤿 冒泡🫧 心动💓 暗恋🥰 表白💌 单身狗🐶 官宣📢 秀恩爱💑 渣男🐍 点赞👍 评论💬 转发↪️ 网红🤳 直播🔴 热搜🔥 短剧🎞️ 追剧🍿 吃瓜🍉 塌房🏚️ 拉黑🚫 种草🌱 下单🛒 包邮🚚 剁手🔪 踩雷💣 网购🛍️ 开箱📦 干饭🍚 打工人👷 内卷🌀 摸鱼🎣 牛马🐂 加班🌃 早八⏰ 熬夜🦉 画大饼🫓 甩锅🍳 躺赢🏆 冲🚀 加油💪 吐槽😤 翻车💥 秒懂💡 怼🥊 手搓🛠️ 大结果🎉 抽象👽 数字员工🤖 恋爱脑🧠 粉丝🙌 佛🪷`
  .matchAll(/([\p{Script=Han}]+)(\S+)/gu)].map(m => [m[1], m[2]]));
// Video trên YouTube, chỉ tải khi bấm xem: [mã, tên, kênh, nhóm, ghi chú]
const VIDEOS = [
  ["ajILWjmf7Uo", "12 mẫu hội thoại giao tiếp HSK 2", "Tiếng Trung Hasu", "Có tiếng Việt"],
  ["yORGC_N4Cpo", "150 câu tiếng Trung khi đi du lịch, HSK 1–2", "Học tiếng trung dễ lắm", "Có tiếng Việt"],
  ["MyYdolHaAjo", "Podcast pinyin, 5 phút luyện nghe HSK 2", "Đất Việt ABC", "Có tiếng Việt"],
  ["R-xTMVMUwLQ", "去超市买东西: đi siêu thị, HSK 1–2", "Chinese Story Studio", "Truyện kể chậm"],
  ["VLwUy4QBOx4", "王先生爱吃: ông Vương mê ăn, HSK 2–3", "Mandarin Click", "Truyện kể chậm"],
  ["_LSjOuxbAts", "大学生活: đời sinh viên, HSK 2–3", "Mandarin Click", "Truyện kể chậm"],
  ["GavsK7KHbh0", "我的学校生活: trường của tôi, HSK 2–3", "DinoMomChinese", "Truyện kể chậm"],
  ["I2Ci6Q2N-3Y", "5 từ lóng Gen Z năm 2026", "SoEasy Chinese", "Giới trẻ và đời thật"],
  ["GT5aR0ywopw", "咸鱼: vì sao người trẻ tự gọi mình là cá muối", "TrendyChinese", "Giới trẻ và đời thật"],
  ["S2M1VvH88-g", "Phỏng vấn đường phố: người Trung nói thật ra sao", "Chinese with Mandarin HQ", "Giới trẻ và đời thật"],
  ["Ncy0iuOTn0E", "Phỏng vấn đường phố về 摆烂 (buông xuôi)", "Mandarin Corner", "Giới trẻ và đời thật"],
];
// Ký hiệu, số và chữ cái hay gặp khi nhắn tin: [viết, đọc hoặc gốc, nghĩa]
const ABBR = [
  ["666", "liù liù liù", "giỏi quá, đỉnh quá"], ["88", "bā bā, nghe như bye bye", "tạm biệt"], ["520", "wǔ èr líng, nghe gần giống 我爱你", "tôi yêu bạn; ngày 20/5 là ngày tỏ tình"], ["1314", "yī sān yī sì, nghe như 一生一世", "trọn đời trọn kiếp"],
  ["233", "èr sān sān", "cười lăn lộn"], ["996", "jiǔ jiǔ liù", "làm từ 9 giờ sáng đến 9 giờ tối, 6 ngày một tuần"], ["yyds", "永远的神 yǒngyuǎn de shén", "mãi đỉnh"], ["emo", "đọc như tiếng Anh", "buồn, xuống tinh thần: 我emo了"],
  ["i人", "i rén", "người hướng nội (theo MBTI)"], ["e人", "e rén", "người hướng ngoại (theo MBTI)"], ["xswl", "笑死我了 xiào sǐ wǒ le", "cười chết mất"], ["u1s1", "有一说一 yǒu yī shuō yī", "nói thật, công bằng mà nói"],
  ["awsl", "啊我死了 a wǒ sǐ le", "đáng yêu chết mất"], ["plmm", "漂亮妹妹 piàoliang mèimei", "em gái xinh đẹp"], ["srds", "虽然但是 suīrán dànshì", "tuy là vậy nhưng mà"], ["city walk", "城市漫步 chéngshì mànbù", "đi bộ dạo phố"],
];
