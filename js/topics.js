// Chủ đề cho từng bài. HSK 1 và HSK 3 xếp tay; HSK 4–9 xếp tự động: theo nghĩa trước, còn lại theo họ chữ (các từ dùng chung một chữ Hán)
const TOPIC_LISTS = {
  1: `Chào hỏi và lịch sự: 你好 您 请 请问 谢谢 不客气 对不起 没关系 没事 再见 喂 叫 名字 认识 先生 女士 说 说话
Tôi, bạn và mọi người: 我 你 他 她 它 我们 你们 他们 她们 它们 们 谁 人 大家 男 女
Gia đình và bạn bè: 家 家人 爸爸 妈妈 哥哥 姐姐 弟弟 妹妹 儿子 女儿 孩子 朋友 男朋友 女朋友 同学 小朋友 爱
Con số: 一 二 三 四 五 六 七 八 九 十 零 两 百 千 半 一半 几 多少
Giờ giấc trong ngày: 早上 上午 中午 下午 晚上 早 晚 白天 现在 点 分 分钟 小时 时候 时间
Ngày, tháng, năm: 今天 明天 昨天 日 号 星期 星期日 星期天 月 年 今年 明年 去年 岁 天
Ăn uống: 吃 喝 饭 早饭 午饭 晚饭 菜 米饭 面包 面条儿 包子 饺子 鸡蛋 水果 苹果 水 茶 牛奶 好吃 做饭
Trường học: 学校 大学 中学 小学 学生 大学生 中学生 小学生 老师 上学 上课 下课 课 学 学习
Đọc, viết và ngôn ngữ: 书 本 读 读书 写 字 汉字 汉语 中文 中国 国 问 问题 知道
Công việc và đi lại: 工作 公司 上班 下班 忙 休息 车 开 开车 出租车 火车 飞机 坐 去 来 回 到 找
Nơi chốn: 商店 店 超市 书店 饭店 医院 电影院 房间 住 里 外 外边 前 后 上 下 边 在
Mua sắm và đồ vật: 买 卖 钱 元 块 贵 便宜 东西 衣服 穿 杯子 桌子 椅子 件 手机 电脑 电视 电话 打电话 给
Sinh hoạt và sức khỏe: 医生 生病 病 看病 睡觉 睡 起床 做 口 猫 狗
Giải trí và cảm xúc: 玩 好玩儿 电影 唱 歌 听 听见 好听 看 看见 见 好看 喜欢 高兴 想 觉得
Thời tiết và miêu tả: 天气 热 冷 下雨 雨 雪 大 小 多 少 好 新 漂亮 真 太 很 非常
Cái này, cái kia: 这 那 哪 这个 那个 哪个 这些 那些 哪些 这里 那里 哪里 这儿 那儿 哪儿 这边 那边
Hỏi, có và không: 什么 怎么 怎么样 吗 呢 吧 的 了 是 有 没有 不 不要 要 会 能 可以 对
Từ nối và lượng từ: 和 也 都 还 再 只 正在 个 些 一些 有些 有的 一点儿 有点儿 一下 事 第`,
  3: `Gia đình và mọi người: 夫妻 爱人 结婚 姐妹 阿姨 叔叔 邻居 客人 大人 老人 女人 男人 女生 男生 出生 养 照顾 分开
Tính cách và nghề nghiệp: 年轻 老 聪明 热情 认真 努力 小心 可爱 名人 有名 身高 胖 瘦 矮 画家 司机 经理 校长 同事
Cơ thể và sức khỏe: 头 脸 头发 耳朵 嘴 牙 腿 脚 健康 感冒 发烧 病人 住院 出院 检查 锻炼
Cảm xúc: 开心 难过 生气 哭 害怕 怕 担心 放心 着急 急 满意 奇怪 感到 心里 愿意 喜爱 兴趣 感兴趣 关心
Suy nghĩ và ý kiến: 认为 以为 相信 明白 了解 懂得 清楚 忘记 认得 决定 选择 选 同意 要求 打算 注意 关注 习惯 回答
Ăn uống: 饿 饱 渴 甜 糖 蛋糕 香蕉 西瓜 冰激凌 啤酒 酒 饮料 矿泉水 方便面 菜单 外卖 请客 尝 新鲜 米
Nhà cửa và đồ dùng: 房子 屋子 室 层 楼梯 电梯 沙发 灯 冰箱 空调 洗衣机 卫生间 碗 盘子 筷子 勺子 瓶子 箱子 搬 搬家
Quần áo và dọn dẹp: 洗澡 打扫 扫 刷 牙刷 干净 脏 衬衫 裙子 短裤 大衣 上衣 雨衣 鞋 伞 双 换 旧 难看
Trường học: 年级 班级 初中 校园 学期 课本 课文 作业 练习 练 复习 数学 成绩 得分 难题 放学 留学 留学生 请假 迟到
Đọc, viết và ngôn ngữ: 语言 外语 句子 句 词典 字典 笔记 笔记本 铅笔 黑板 纸 页 记 故事 文化 历史 讲 对话 段 遍
Công việc: 办公室 会议 开会 工作日 员 名单 办 服务 参加 完成 结束 经过 机会 水平 提高 发展 用
Điện thoại, mạng và tin tức: 网站 电子书 邮件 邮箱 信 收到 收 发 聊 聊天儿 听说 新闻 报纸 关机 开机 电 声音 声 耳机 难听
Đi lại: 汽车 自行车 骑 高铁 船 起飞 晚点 检票 站 马路 路口 路边 红绿灯 街 出发 辆 附近 离开 接
Du lịch: 游客 护照 行李 宾馆 地图 地点 地方 相机 拍照 照相 照片 照 外地 到处 欢迎 见面 遇见 遇到
Phương hướng: 东 西 南 北 东方 西方 南方 北方 东北 西北 东南 西南 方向 中 中间 身边 面前 以外 向
Thiên nhiên và động vật: 海 山 河 树 草 草地 风 冰 太阳 月亮 世界 环境 动物 马 牛 羊 鸡 大熊猫 开花 毛
Mùa, màu sắc và thay đổi: 春天 夏天 秋天 冬天 季节 季 四季 凉快 刮 蓝 黄色 变 变化 变成
Thể thao và giải trí: 体育 体育馆 运动员 运动会 比赛 球场 网球 羽毛球 爬 跳 游戏 音乐 表演 节目 晚会
Ngày lễ và kỳ nghỉ: 节日 节 过节 新年 礼物 放假 假期 休假 周末 前天 后天 前年 后年 做客
Trong thành phố: 城市 市 国家 小区 园 公园 花园 动物园 图书馆 银行 银行卡 信用卡 卡 家 生活 安静
Khi nào: 以前 以后 过去 最近 刚 刚才 刚刚 后来 最后 终于 突然 马上 常 常常 总 总是 一直 一会儿 好久 久
Trước, sau và bao lâu: 先 然后 才 又 越 刻 半天 不久 直到 平时 起 不见 一块儿
Số lượng và mức độ: 更 最好 比较 差不多 大概 几乎 一共 好多 加 公斤 斤 号码 大小 短 长 角 分 差 极 挺
Giống, khác và đánh giá: 一样 不同 像 好像 其他 别的 别人 特别 比如 怎样 容易 难 简单 方便 合适 有用 常用 常见 重要 主要
Giải quyết công việc: 解决 办法 方法 怎么办 帮助 借 还 丢 查 试 放 带 关 发现 发生 影响 受 受到 得到 得
Từ nối câu: 而且 或 或者 如果 只要 只有 不但 除了 为了 可是 只是 其实 关于 根据 有关 关系 来自 看来 的话
Nên, phải và được: 应该 该 必须 需要 一定 当然 可 会 不行 不用 行 得 坚持 安全
Trợ từ và lượng từ: 为 被 把 地 只 只能 种 以上 以下 有些 一般 子 封 咱们 张 一边 点 干`,
};
// Từ khóa tiếng Việt để đoán chủ đề, xét ý đầu tiên của nghĩa
const TOPIC_KEYS = `Gia đình và họ hàng: cha|mẹ|bố|vợ|chồng|con cái|con gái|con trai|con dâu|con rể|cháu|ông nội|bà nội|họ hàng|người thân|gia đình|anh em|chị em|hôn nhân|kết hôn|ly hôn|đám cưới|hôn lễ|cô dâu|chú rể|trẻ em|em bé|trẻ sơ sinh|cặp đôi|bác gái|bác trai|sinh đôi|mang thai|sinh con|nuôi dưỡng
Nghề nghiệp và con người: nhà văn|nhà báo|bác sĩ|y tá|luật sư|giáo sư|kỹ sư|công nhân|nông dân|cảnh sát|đầu bếp|ca sĩ|diễn viên|tác giả|đạo diễn|chuyên gia|nhân viên|giám đốc|ông chủ|thư ký|tài xế|lính|binh sĩ|phi công|nhà khoa học|người dẫn|người mẫu|học giả|thợ|bảo vệ|nhà thơ|nhà sư|trợ lý|đại biểu|chủ tịch|tổng thống|thủ tướng|bộ trưởng|cán bộ|hướng dẫn viên|phiên dịch|người phiên dịch|khán giả|thanh niên|thiếu niên|người lớn|đồng nghiệp|người dân|quần chúng|công dân
Cơ thể: tay|chân|đầu|mắt|mũi|miệng|tai|răng|lưỡi|xương|máu|tim|phổi|gan|dạ dày|ruột|da|cổ|vai|lưng|ngực|bụng|đầu gối|ngón tay|cánh tay|tóc|râu|não|cơ bắp|thần kinh|tế bào|khớp|eo|móng tay|mồ hôi|nước mắt|hơi thở|hít thở|thân thể|vóc dáng
Sức khỏe và y tế: bệnh|thuốc|đau|ho|sốt|khám|chữa|điều trị|chữa trị|phẫu thuật|ung thư|vi khuẩn|vi-rút|vắc-xin|vết thương|bị thương|cấp cứu|bệnh nhân|bệnh tật|dịch bệnh|tiêm|triệu chứng|dị ứng|sức khỏe|dinh dưỡng|giảm cân|béo phì|mệt mỏi|mất ngủ|chóng mặt|nôn|lây|lây nhiễm|truyền nhiễm|khỏi bệnh|y học|y tế|lâm sàng|chẩn đoán
Cảm xúc: vui|vui vẻ|buồn|giận|tức giận|sợ|sợ hãi|lo|lo lắng|hạnh phúc|đau lòng|thất vọng|xấu hổ|ngạc nhiên|kinh ngạc|cảm động|xúc động|cô đơn|hồi hộp|căng thẳng|hối hận|tự hào|ghen tị|chán|ghét|căm ghét|thù hận|yêu|yêu quý|thương|nhớ nhung|phấn khởi|hào hứng|phấn chấn|kích động|bình tĩnh|bực bội|khó chịu|đau khổ|đau buồn|tuyệt vọng|hoảng sợ|hoảng loạn|cảm xúc|tâm trạng|tình cảm|tình yêu|cười|khóc|mỉm cười|ngại|ngưỡng mộ|hài lòng|thỏa mãn|biết ơn|cảm kích
Tính cách: thông minh|chăm chỉ|lười|thật thà|trung thực|dũng cảm|khiêm tốn|kiêu ngạo|ích kỷ|rộng lượng|hào phóng|kiên nhẫn|kiên trì|cẩn thận|tính cách|cá tính|nghịch ngợm|ngoan|tự tin|nhút nhát|lạc quan|bi quan|hài hước|lịch sự|bướng bỉnh|cố chấp|dịu dàng|hiền lành|tốt bụng|nhiệt tình|độc ác|xảo quyệt|ngốc|ngu ngốc|siêng năng|cần cù|trưởng thành|ngây thơ|quyết đoán|bất cẩn|cẩu thả
Ăn uống: ăn|uống|cơm|cháo|canh|bánh|thịt|cá|rau|quả|trái cây|đường|muối|dầu ăn|giấm|nước tương|rượu|bia|trà|cà phê|sữa|sô-cô-la|kẹo|món ăn|nấu|nấu ăn|rán|xào|luộc|hấp|nướng|ngọt|chua|cay|đắng|mặn|vị|mùi vị|ngon|thơm|thực phẩm|lương thực|đồ ăn vặt|bữa tiệc|tiệc|nhà hàng|thực đơn|khẩu vị|đói|khát|no|gia vị|đậu phụ|khoai tây|cà chua|dưa chuột|nho|quả cam|quả đào|quả lê|tôm|cua|lẩu|xúc xích|ăn chay|hải sản|mật ong|nấm|tỏi|gừng|ớt|ngô|lạc
Quần áo và làm đẹp: quần áo|áo khoác|áo len|quần|mũ|khăn quàng cổ|găng tay|tất|giày|dép|cà vạt|trang phục|thời trang|mặc|trang điểm|nước hoa|nhẫn|trang sức|vải|lụa|bông|may|túi|ví|kính|quần bò|đồng phục|kiểu tóc|cắt tóc|làm đẹp
Nhà cửa và đồ dùng: nhà|phòng|phòng khách|phòng ngủ|nhà bếp|nhà vệ sinh|cửa|cửa sổ|tường|sàn|mái nhà|ban công|giường|chăn|gối|bàn|ghế|tủ|kệ|gương|rèm|đèn|đồ nội thất|thuê nhà|trang trí|khăn mặt|kem đánh răng|xà phòng|chổi|dao|kéo|kim|dây|dây thừng|chìa khóa|khóa|hộp|chai|thùng rác|rác|chậu|nồi|bát|thìa|nĩa|đồ dùng|công cụ|dụng cụ|cái thang|đinh|búa|nến|quạt|pin|ổ cắm|công tắc|điều hòa
Nơi chốn và xây dựng: thành phố|thị trấn|làng|nông thôn|đường phố|tòa nhà|quảng trường|cầu|tháp|chùa|đền|cung điện|lâu đài|bảo tàng|nhà hát|rạp|sân vận động|nhà máy|công trường|xây|xây dựng|kiến trúc|công trình|khu vực|khu|vùng|địa điểm|vị trí|địa chỉ|cộng đồng|ngoại ô|trung tâm|bưu điện|hiệu sách|siêu thị|chợ|cửa hàng|ngõ|hẻm|quê hương|quê|tỉnh|huyện|thủ đô|biên giới|lãnh thổ|sân
Đi lại và du lịch: xe|xe máy|xe tải|xe buýt|tàu|tàu hỏa|tàu điện ngầm|thuyền|máy bay|chuyến bay|sân bay|bến cảng|cảng|lái|lái xe|giao thông|đường cao tốc|đường sắt|tắc đường|du lịch|tham quan|chuyến đi|hành trình|hành khách|vé|khách sạn|hướng dẫn viên du lịch|phong cảnh|danh lam thắng cảnh|đỗ xe|cất cánh|hạ cánh|khởi hành|xuất phát|vận chuyển|chuyên chở|bánh xe|xăng|hộ chiếu|thị thực|xuất cảnh|nhập cảnh|lạc đường|đi bộ
Thiên nhiên: núi|sông|biển|hồ|đảo|rừng|sa mạc|đất|đá|cát|cây|hoa|cỏ|lá|rễ|hạt giống|trồng|mầm|trái đất|mặt trăng|mặt trời|sao|ngôi sao|vũ trụ|bầu trời|không gian|thiên nhiên|tự nhiên|đại dương|sóng|thác nước|thung lũng|cao nguyên|đồng bằng|đồng cỏ|sinh thái|môi trường|ô nhiễm|bảo vệ môi trường|tài nguyên|than|dầu mỏ|khoáng sản|vàng|bạc|đồng|sắt|thép|kim loại|lửa|nước|không khí
Thời tiết và thiên tai: thời tiết|khí hậu|gió|mưa|tuyết|bão|sương|sương mù|sấm|chớp|tia chớp|cầu vồng|nhiệt độ|nóng|lạnh|ẩm|ẩm ướt|khô|khô hạn|hạn hán|lũ lụt|động đất|thiên tai|tai nạn|thảm họa|hỏa hoạn|nắng|mát mẻ|ấm|ấm áp|băng
Động vật: con hổ|sư tử|con gấu|con khỉ|con thỏ|con voi|con lợn|rồng|rắn|chim|con vịt|cá voi|cá mập|cá heo|con bướm|con ong mật|con kiến|con muỗi|con ruồi|con chuột|con rùa|con sâu|côn trùng|động vật|thú cưng|con báo|con hươu|cáo|sói|chim bồ câu|chim én|đại bàng|loài|giống loài|đuôi|lông vũ|cánh|nuôi|săn|săn bắt
Thời gian: năm|tháng|ngày|giờ|phút|giây|tuần|mùa|buổi sáng|buổi tối|ban đêm|ban ngày|chập tối|sáng sớm|bình minh|hoàng hôn|thời gian|thời kỳ|thời đại|thế kỷ|tương lai|quá khứ|hiện tại|hiện nay|trước đây|sau này|ngày mai|gần đây|lập tức|ngay lập tức|thường xuyên|luôn luôn|mãi mãi|tạm thời|lâu dài|vĩnh viễn|đột nhiên|bỗng nhiên|dần dần|kịp thời|đúng giờ|đúng lúc|sớm|muộn|trước|sau|cuối cùng|ban đầu|lúc đầu|kỳ hạn|thời hạn|giai đoạn|ngày nay|xưa nay|từ xưa
Số lượng và đo lường: số|số lượng|con số|số liệu|tỷ lệ|phần trăm|mét|cân|chiều dài|chiều cao|chiều rộng|diện tích|thể tích|trọng lượng|khoảng cách|độ sâu|kích thước|gấp đôi|lần|tổng số|trung bình|toàn bộ|tất cả|một phần|bộ phận|đa số|thiểu số|nhiều|ít|vô số|hàng loạt|tăng|giảm|giảm bớt|tăng thêm|cộng|trừ|nhân|chia|tính|tính toán|thống kê|đủ|thiếu|vượt quá|không đủ
Màu sắc và hình dạng: màu|màu sắc|màu xám|màu tím|màu hồng|màu nâu|màu vàng|tròn|vuông|tam giác|hình dạng|thẳng|cong|nhọn|dày|mỏng|rộng|hẹp|sâu|nông|nặng|nhẹ|cứng|mềm|sáng|tối|to lớn|khổng lồ|nhỏ|nhỏ bé|phẳng|bằng phẳng|nghiêng|đường nét|hoa văn|trong suốt|sáng bóng|rực rỡ
Trường học: học|học sinh|sinh viên|trường|lớp|bài tập|thi|kỳ thi|điểm số|tốt nghiệp|bằng cấp|học vị|thạc sĩ|tiến sĩ|cử nhân|chuyên ngành|môn học|giáo dục|giáo trình|bài giảng|giảng dạy|dạy|học phí|học bổng|đào tạo|kiến thức|nghiên cứu|luận văn|học kỳ|hiệu trưởng|giáo viên|nghỉ hè|nghỉ đông|ghi danh|thí sinh|ôn tập|tự học|khóa học|học tập
Ngôn ngữ và sách báo: từ vựng|ngữ pháp|phát âm|tiếng phổ thông|phương ngôn|dịch|chữ|chữ viết|câu|bài văn|đoạn văn|viết|đọc|sách|tạp chí|tiểu thuyết|thơ|bài thơ|truyện|truyện cổ tích|văn học|thư|nhật ký|xuất bản|bản thảo|tác phẩm|đề mục|tiêu đề|trang bìa|thành ngữ|ẩn dụ|ví von|ký hiệu|dấu câu|mục lục|từ điển
Nói chuyện và giao tiếp: nói|nói chuyện|hỏi|trả lời|thảo luận|tranh luận|bàn bạc|trao đổi|giao tiếp|đối thoại|đàm phán|giải thích|thuyết minh|kể|kể lại|thông báo|thông tri|khuyên|khuyên bảo|khuyên can|đề nghị|kiến nghị|phê bình|khen|khen ngợi|chê|mắng|chửi|cãi nhau|cãi|phàn nàn|xin lỗi|chúc|chúc mừng|cảm ơn|chào|chào hỏi|hứa|lời hứa|từ chối|đồng ý|phản đối|nhắc nhở|dặn|dặn dò|gọi|la hét|hét|phát biểu|diễn thuyết|trình bày|bày tỏ|biểu đạt|nói dối|nói đùa|trò đùa|lừa|lời nói|tuyên bố|phỏng vấn
Suy nghĩ và nhận thức: nghĩ|suy nghĩ|cho rằng|hiểu|hiểu rõ|biết|nhận ra|nhận thức|ý thức|tư duy|tư tưởng|quan điểm|quan niệm|ý kiến|ý tưởng|lý do|nguyên nhân|kết luận|phân tích|phán đoán|đoán|dự đoán|dự tính|tưởng tượng|trí tưởng tượng|trí nhớ|ghi nhớ|nhớ lại|hồi tưởng|quên|tin|tin tưởng|nghi ngờ|hoài nghi|xem xét|cân nhắc|so sánh|lý thuyết|lý luận|logic|triết học|khái niệm|giả thiết|giả định|quyết định|lựa chọn|mục đích|mục tiêu|kế hoạch|ý nghĩa|ước mơ|mơ|nguyện vọng|mong|mong đợi|hy vọng
Công việc và văn phòng: công việc|việc làm|nghề|nghề nghiệp|chức vụ|chức danh|tuyển dụng|ứng tuyển|tăng ca|nghỉ hưu|thất nghiệp|từ chức|sa thải|họp|cuộc họp|báo cáo|tài liệu|hồ sơ|hợp đồng|ký|ký tên|dự án|nhiệm vụ|quản lý|phụ trách|trách nhiệm|hợp tác|đội|nhóm|bộ phận|phòng ban|văn phòng|thành tích|kinh nghiệm|năng lực|kỹ năng|hiệu suất|hiệu quả|phân công|sắp xếp|tổ chức|chủ trì|chủ trương|đơn xin|xin|thủ tục|phê duyệt|công tác|thực tập|lãnh đạo|bổ nhiệm|nhậm chức
Tiền bạc và kinh doanh: tiền|tiền mặt|tiền lương|lương|giá|giá cả|giá trị|chi phí|phí|thuế|mua|bán|mua sắm|thanh toán|trả tiền|hóa đơn|giảm giá|đầu tư|cổ phiếu|thị trường|kinh tế|thương mại|kinh doanh|buôn bán|doanh nghiệp|công ty|khách hàng|người tiêu dùng|tiêu dùng|tiêu thụ|sản phẩm|hàng hóa|thương hiệu|nhãn hiệu|lợi nhuận|lãi|lỗ|lỗ vốn|phá sản|vay|cho vay|nợ|ngân hàng|gửi tiền|tiết kiệm|tài chính|vốn|tài sản|bảo hiểm|giàu|giàu có|nghèo|nghèo khó|xuất khẩu|nhập khẩu|giao dịch|ngân sách|đấu giá|quảng cáo|bán hàng|cạnh tranh|sản xuất|gia công|công nghiệp|nông nghiệp|ngành nghề
Khoa học và công nghệ: khoa học|công nghệ|kỹ thuật|máy|máy móc|máy tính|máy in|phần mềm|phần cứng|mạng|mạng internet|trang web|chương trình|dữ liệu|thông tin|kỹ thuật số|trí tuệ nhân tạo|rô-bốt|màn hình|bàn phím|điện|điện tử|năng lượng|nguyên tử|phân tử|hóa học|vật lý|sinh học|toán học|thí nghiệm|thực nghiệm|phát minh|sáng tạo|sáng chế|thiết bị|vệ tinh|tên lửa|gen|nguyên lý|công thức|tải xuống|tải lên|cài đặt|mật khẩu|sạc|tín hiệu|vi-rút|tự động
Nghệ thuật và giải trí: nghệ thuật|âm nhạc|bài hát|hát|nhảy|múa|khiêu vũ|biểu diễn|vở kịch|kịch|phim|điện ảnh|phim truyền hình|hoạt hình|hội họa|vẽ|tranh|bức tranh|điêu khắc|nhiếp ảnh|chụp ảnh|triển lãm|trò chơi|chơi|giải trí|đàn piano|sân khấu|ban nhạc|buổi hòa nhạc|giai điệu|nhịp điệu|ngôi sao điện ảnh|xiếc|ảo thuật|thần thoại|truyền thuyết|đóng vai|vai diễn|nhân vật|tiết mục|kênh|phát sóng|thiết kế
Thể thao: thể thao|bóng đá|bóng rổ|bóng bàn|bóng chuyền|bơi|bơi lội|chạy|trận đấu|thi đấu|thắng|thua|vô địch|quán quân|á quân|huy chương|huy chương vàng|huấn luyện viên|đội viên|võ thuật|trượt tuyết|leo núi|leo|ném|đá|nhảy cao|đánh bại|tỷ số|ghi điểm|trọng tài|kỷ lục|thế vận hội|marathon|tập luyện|huấn luyện
Lễ tết và văn hóa: tết|lễ|ngày lễ|lễ hội|truyền thống|phong tục|văn hóa|văn minh|tôn giáo|phật|phật giáo|tín ngưỡng|tín đồ|nghi lễ|nghi thức|tập quán|pháo|pháo hoa|đèn lồng|quà|món quà|quà tặng|bao lì xì|kỷ niệm|chúc phúc|may mắn|cúng|thờ|di sản|cổ đại|lịch sử|di tích|triều đại|hoàng đế|vua|công chúa|văn vật
Xã hội và pháp luật: xã hội|chính phủ|nhà nước|quốc gia|dân tộc|pháp luật|luật|luật pháp|quy định|quy tắc|chế độ|chính sách|chính trị|quyền|quyền lợi|quyền lực|nghĩa vụ|tòa án|kiện|tội|tội phạm|phạm tội|trộm|ăn trộm|nhà tù|phạt|trừng phạt|vi phạm|cấm|bầu cử|dân chủ|tự do|bình đẳng|công bằng|ngoại giao|đại sứ quán|quốc tế|cải cách|cách mạng|công an|điều tra|chứng cứ|bằng chứng|nhân quyền|hiến pháp
Chiến tranh và an ninh: chiến tranh|quân đội|quân sự|vũ khí|súng|bom|tên lửa|tấn công|phòng thủ|phòng ngự|kẻ địch|kẻ thù|chiến đấu|đánh nhau|chiến thắng|hy sinh|chiếm|chiếm lĩnh|xâm lược|giải phóng|hòa bình|an ninh|nguy hiểm|cứu|giải cứu|bảo vệ|đe dọa|khủng bố|chiến lược|chiến trường|đầu hàng|kháng chiến
Hành động tay chân: cầm|nắm|đẩy|kéo|bê|vác|xách|ôm|bế|đặt|để|treo|dán|buộc|trói|cởi|tháo|mở|đóng|gõ|đập|đánh|vỗ|sờ|chạm|bóp|xé|cắt|chặt|đào|chôn|nhặt|vứt|đổ|rót|rắc|quét|lau|rửa|giặt|gấp|cuộn|xoay|quay|vẫy|đứng|ngồi|nằm|quỳ|cúi|ngã|giẫm|trốn|đuổi|đuổi theo|bò|bay|ngủ|tỉnh dậy|thức dậy|nhìn|ngắm|nhìn chằm chằm|nghe|ngửi|nếm|cắn|nuốt|nhai|thổi|hút`;
const topicWords = TOPIC_KEYS.split("\n").map(l => { const i = l.indexOf(":"); return [l.slice(0, i), new Set(l.slice(i + 1).split("|").map(x => x.trim()))]; });
const topicCache = {};
function autoTopics(ws) {
  const by = new Map(topicWords.map(([n]) => [n, []])), rest = [], out = [];
  for (const w of ws) {
    const first = w.m.toLowerCase().replace(/\(.*?\)/g, "").split(/[;,]/).map(x => x.trim()).filter(Boolean).slice(0, 2);
    const t = first.reduce((r, m) => r || topicWords.find(([, k]) => k.has(m)), null);
    t ? by.get(t[0]).push(w) : rest.push(w);
  }
  for (const [n, l] of by) l.length < 4 ? rest.push(...l) : out.push([n, l]);
  // Họ chữ: mỗi từ vào nhóm của chữ xuất hiện nhiều nhất trong các từ còn lại
  const cnt = {}, fam = {}, small = [];
  rest.forEach(w => new Set(w.h).forEach(c => { cnt[c] = (cnt[c] || 0) + 1; }));
  rest.forEach(w => { const c = [...w.h].reduce((a, b) => cnt[b] > cnt[a] ? b : a); (fam[c] ||= []).push(w); });
  let box = [], names = [];
  const flush = () => { if (box.length) out.push([names.length ? `Họ chữ ${names.join(", ")}` : "Từ hay gặp", box]); box = []; names = []; };
  for (const [c, l] of Object.entries(fam).sort((a, b) => b[1].length - a[1].length)) {
    if (l.length < 3) { small.push(...l); continue; }
    if (box.length && (box.length + l.length > 20 || names.length > 3)) flush();
    box.push(...l); names.push(c);
  }
  flush(); box = small; flush();
  return out;
}
function handTopics(lv, ws) {
  const left = [...ws];
  const out = TOPIC_LISTS[lv].split("\n").map(l => { const i = l.indexOf(":"); return [l.slice(0, i), l.slice(i + 1).trim().split(" ").map(h => { const k = left.findIndex(w => w.h === h); return k < 0 ? null : left.splice(k, 1)[0]; }).filter(Boolean)]; });
  if (left.length) out.push(["Từ khác", left]);
  return out;
}
// Danh sách bài của một cấp: [{ name, words }], mỗi bài tối đa 20 từ
function lessonsOf(lv) {
  if (topicCache[lv]) return topicCache[lv];
  const ws = BY_LV[lv]; let groups;
  if (lv == 2 || lv == 8) { const m = new Map(); ws.forEach(w => m.has(w.topic) ? m.get(w.topic).push(w) : m.set(w.topic, [w])); groups = [...m]; }
  else groups = TOPIC_LISTS[lv] ? handTopics(lv, ws) : autoTopics(ws);
  const out = groups.flatMap(([name, l]) => {
    const n = Math.ceil(l.length / 20), size = Math.ceil(l.length / n);
    return Array.from({ length: n }, (_, i) => ({ name: n > 1 ? `${name} ${i + 1}` : name, words: l.slice(i * size, i * size + size) }));
  });
  out.forEach(l => l.words.forEach(w => { w.topic = l.name; }));
  return topicCache[lv] = out;
}
const topicOf = w => { lessonsOf(w.lv); return w.topic; };
