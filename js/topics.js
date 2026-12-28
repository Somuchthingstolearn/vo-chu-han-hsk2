// HSK 1–3 chia theo số bài và thứ tự từ mới của giáo trình 新HSK教程 (bản 2026); tên bài do web tự đặt. HSK 4–9 xếp tự động: theo nghĩa trước, còn lại theo họ chữ (các từ dùng chung một chữ Hán)
const TOPIC_LISTS = {
  1: `Chào hỏi: 你好 大家 好 学生 们 老师 您 你们 谢谢 不客气 同学 再见
Tên và lời xin lỗi: 请问 你 叫 什么 名字 我 不 是 对不起 没关系 没事 很 高兴 认识 也
Quốc tịch và làm quen: 人 的 中国 中文 这 谁 女朋友 哪 国 她 喂 姐姐 工作 还 忙 吗 对 太 我们 想
Gia đình, con số và tuổi: 有 多少 个 哥哥 呢 没有 家 几 口 爸爸 妈妈 妹妹 和 儿子 孩子 女儿 岁 他 今年 多 大 一 二 三 四 五 六 七 八 九 十 零 两 百 千
Ngày tháng và nấu ăn: 今天 号 月 日 星期 星期日 星期天 休息 会 做饭 做 面条儿 饺子 一些 菜 下班 新 电脑 真 好看 喜欢 它
Số điện thoại và đi siêu thị: 手机 电话 明天 去 哪儿 超市 买 东西 些 牛奶 吃 晚饭 那边 包子 非常 好吃 米饭 怎么 坐 出租车
Giờ giấc và hẹn gặp: 现在 点 早上 上午 分 课 下午 见 吧 电影院 看 电影 事 上课 半 下课 在 里 晚上 医院 上班 店 分钟 后
Nơi chốn và chỗ làm: 房间 外 只 小 猫 看见 桌子 下 漂亮 学校 书店 前 能 到 午饭 饭 医生
Đồ vật ở đâu, học và chơi: 边 那个 外边 椅子 上 本 书 那 第 学习 白天 读书 朋友 唱 歌 好听 电视 狗 玩
Mua sắm và hỏi giá: 杯子 这边 钱 这些 块 那些 这儿 水果 少 苹果 便宜 商店 衣服 件 元 怎么样 贵 穿 女 男 那儿
Đang làm gì: 时候 饭店 知道 正在 找 开车 车 读 大学 大学生 学 弟弟 起床 睡觉 睡 那里 哪里 昨天 问 说 要 小朋友
Thời tiết và khám bệnh: 天气 这里 天 下雨 了 雨 有点儿 觉得 冷 雪 来 公司 生病 看病 病 一点儿 回 再 喝 热 水
Gọi món lịch sự: 可以 问题 卖 打电话 一下 女士 请 给 早饭 这个 面包 鸡蛋 先生 一半 茶
Việc đã làm và trường học: 火车 中午 开 有些 有的 写 都 听见 不要 说话 听 哪些 字 汉语 汉字 明年 中学 小学 中学生 小学生 上学 他们 她们 它们 晚
Du lịch và hẹn ở sân bay: 爱 哪个 去年 男朋友 年 好玩儿 飞机 小时 家人 时间 住 早`,
  2: `Đón bạn ở Bắc Kinh: 就 让 次 旅游 帮忙 不好意思 已经 介绍 有时 懂 意思
Đi lại và trường đại học: 公交车 但 车站 远 打车 还是 啊 万 名 网上 外国 间 教室 票 别 过来
Kế hoạch đi Tây An: 回来 这么 完 一起 出去 洗 自己 拿 手 为什么 不错 送 回去 每 累 出 出来
Mua quần áo và màu sắc: 过 过 商场 进去 条 裤子 白色 因为 红色 所以 书包 过去 绿色 黑色 颜色 红茶 绿茶
Đến nhà bạn chơi: 快 下来 上来 上去 下面 等 一会儿 下去 进来 爷爷 奶奶 准备 奶茶 跟 走 酒店 起来
Tiệc sinh nhật: 生日 忘 画 快乐 打开 长 鱼 肉 地 床 舒服 面
Thể thao: 从 往 跑 打 篮球 运动 踢 足球 球 得 跑步 游泳 游 爱好 开始
Nhớ và quên ngày sinh nhật: 手表 左边 比 右边 记得 有意思 点 虽然 但是 花 花 妻子 丈夫 饭馆 左 右
Đi mua trà sữa: 坏 旁边 男孩儿 这样 个子 那么 高 门口 咖啡 离 近 走路 周
Khai giảng và thi cử: 开学 门 后面 笔 帮 考试 词 本子 错 题 考 快要 笑
Đau đầu và sức khỏe: 头 疼 经常 动 着 路上 慢 进 药 身体 时 最 药店
Thời tiết và so sánh: 事情 晴 正 外面 阴 从小 地铁 楼 站 小时候
Giờ học và quà năm mới: 教 希望 上面 洗手间 里面 可能 上网 那样 告诉 班
Đón Tết: 包 过年 没意思 位 前面 小孩儿 女孩儿 姓 眼睛 跳舞
Muốn quay lại Trung Quốc: 姓名 出国 门票 高中 出门 路 机场 机票 飞 鸟`,
  3: `Đón người và tìm hành lý: 以为 像 长 身高 米 瘦 接 行李 丢 箱子 号码 好像 重要 着急 护照 应该 站 中间 短 头发 年轻 发现 不见 带 帮助 照片
Gọi món ở nhà hàng: 菜单 又 饿 渴 饮料 好久 服务 员 双 筷子 勺子 碗 马上 热情 尝 记 用 鸡 张 不用 选 外卖 方便 蛋糕 只 方便面 简单
Xem nhà và chuyển nhà: 初中 咱们 换 房子 小区 环境 挺 空调 洗衣机 层 花园 灯 关 冰箱 卫生间 打扫 搬家 办 信用卡 还 听说 银行 才 纸 搬 需要
Du lịch và khách sạn: 假期 海 骑 马 羊 月亮 一定 刻 起飞 宾馆 特别 别的 一样 牛 相机 欢迎 司机 晚点 久 除了 以外 先 一直 干净 满意
Sở thích và chụp ảnh: 总是 终于 爬 山 锻炼 照 鞋 大衣 拍照 感兴趣 照相 难看 比较 水平 太阳 树 干 电 收到 封 邮件 难过 音乐 兴趣 会 结束
Đi tàu cao tốc: 该 打算 高铁 行 路口 小心 迟到 红绿灯 后来 急 如果 以前 耳机 常用 越 分开 检查 刷 检票 电梯 放假 沙发 安静 选择 必须
So sánh khi mua sắm: 辆 自行车 旧 矮 试 黄色 短裤 大小 合适 裙子 更 决定 西瓜 新鲜 甜 公斤 冰 极 斤 香蕉 一共 毛 结婚 不但 而且 声 开机
Sức khỏe và nằm viện: 最近 常 体育馆 习惯 胖 健康 以后 羽毛球 耳朵 感冒 发烧 关心 注意 突然 住院 担心 腿 病人 差不多 得 得 开心 出院 种 方法 其他 心里
Thi đấu thể thao: 校园 卡 球场 为了 运动会 男生 练 参加 网球 比赛 练习 好多 几乎 只是 啤酒 回 主要 受到 影响 得分 体育 世界 运动员 得到 成绩
Học tập và mượn sách: 数学 认真 笔记 清楚 黑板 把 作业 遍 提高 历史 难 要求 差 复习 外语 当然 遇到 办公室 页 对话 明白 讲 句 句子 年级 后年 一般 努力
Công việc và cuộc họp: 会议 经理 开会 后天 地点 室 发 或者 声音 看来 办法 解决 只能 别人 请假 同事 休假 怕 邮箱 愿意 城市 离开 机会 生活 为 或
Thời tiết bốn mùa: 街 开花 公园 船 工作日 地方 刚才 刮 风 新闻 伞 借 雨衣 变 季节 变化 冬天 常常 关注 四季 春天 夏天 凉快 秋天 变成
Hàng xóm và làm khách: 请客 南方 北方 不同 加 的话 做客 邻居 放心 酒 放 客人 晚会 礼物 画家 盘子 一边 聊天儿 来自 夫妻 直到 地图 点 感到 东方 文化
Thư viện và hoạt động ở trường: 词典 最好 节 图书馆 被 名人 故事 然后 报纸 忘记 电子书 女生 表演 节目 怎么办 校长 面前 有些 相信 新年 班级 跳 留学生 最后 一块儿 网站
Thành phố và cảnh vật: 蓝 段 附近 马路 平时 放学 游戏 老人 根据 了解 可是 以上 有名 游客 外地 聊 河 关系 养 西北 经过 草地 遇见
Động vật và gấu trúc: 脏 可爱 一会儿 脚 照顾 认得 周末 动物园 动物 大熊猫 奇怪 其实 关于 饱 嘴 身边 半天 脸 大人 喜爱
Cảm xúc và lựa chọn: 向 楼梯 害怕 生气 常见 聪明 认为 到处 同意 可 屋子 有关 关机 前天 留学 国家 比如 查 有用 容易 回答 方向 只有 难题
Ngày Tết và trưởng thành: 怎样 过节 节日 大概 阿姨 叔叔 收 总 起 见面 矿泉水 刚刚 出发 不久 发生 刚 只要 学期 出生 过去 懂得 坚持 完成 发展`,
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
  if (left.length) out.push(["Từ bổ sung", left]); // có trong đại cương nhưng chưa rõ thuộc bài nào
  return out;
}
// Danh sách bài của một cấp: [{ name, words }], mỗi bài tối đa 20 từ, trừ bài theo giáo trình
function lessonsOf(lv) {
  if (topicCache[lv]) return topicCache[lv];
  const ws = BY_LV[lv]; let groups;
  if (lv == 8) { const m = new Map(); ws.forEach(w => m.has(w.topic) ? m.get(w.topic).push(w) : m.set(w.topic, [w])); groups = [...m]; }
  else groups = TOPIC_LISTS[lv] ? handTopics(lv, ws) : autoTopics(ws);
  const out = groups.flatMap(([name, l]) => {
    const n = TOPIC_LISTS[lv] && name !== "Từ bổ sung" ? 1 : Math.ceil(l.length / 20), size = Math.ceil(l.length / n);
    return Array.from({ length: n }, (_, i) => ({ name: n > 1 ? `${name} ${i + 1}` : name, words: l.slice(i * size, i * size + size) }));
  });
  out.forEach(l => l.words.forEach(w => { w.topic = l.name; }));
  return topicCache[lv] = out;
}
const topicOf = w => { lessonsOf(w.lv); return w.topic; };

// Ngữ pháp theo bài của giáo trình 新HSK教程 1–3. Mỗi nhóm cách nhau bằng "/" là một bài, số là thứ tự trong gramOf(cấp)
const GRAM_BOOK = Object.fromEntries(Object.entries({
  1: "2/25 7 17/32 21 28 24/33 8 10 11 20/27 38 4/12 35 36 5/39 29/19 3/34 1/26/14 31/23 15/30 37/22 6 13 18 9/16",
  2: "29 30 11 8/33 40 5 10/22 1 3 4/18 38 20/23 24 35 14/2 17 21/39 16 12 13/27 37/28 15 25/36 32 34/19 7 9/41 42/26/31 6/43",
  3: "2/49 5 6 16/9 10/40 32 37/28 7 12 13/25 43 53 35/8 31 34 52/4 29 41 14/17 27 36/21 42 22/45 23 39 3/48 26/1 50 30/24 47 44/20/51 19 33 15/18 46 54/56 11 55 38",
}).map(([lv, s]) => [lv, s.split("/").map(x => x.split(" ").map(Number))]));
// Số thứ tự các bài ngữ pháp theo đúng thứ tự học
const gramOrder = lv => GRAM_BOOK[lv]?.flat() || gramOf(lv).map((_, i) => i + 1);
const gramLesson = (lv, n) => GRAM_BOOK[lv] ? GRAM_BOOK[lv].findIndex(l => l.includes(+n)) + 1 : 0;
