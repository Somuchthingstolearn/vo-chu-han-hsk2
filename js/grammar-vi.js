// Nghĩa tiếng Việt của câu đúng trong mục Dễ sai và của ví dụ trong khung cấu trúc. Khóa là câu chỉ còn chữ Hán
const GRAM_VI = Object.fromEntries(`
我是第二名|Tôi đứng thứ hai.
三个学生|ba học sinh
在桌子上|ở trên bàn
他会说汉语|Anh ấy biết nói tiếng Trung.
我想喝水|Tôi muốn uống nước.
我睡八个小时|Tôi ngủ tám tiếng.
你吃什么|Bạn ăn gì?
几个人|mấy người
这本书|quyển sách này
两个人|hai người
三本书|ba quyển sách
非常好|rất tốt
我们都去|Chúng tôi đều đi.
我在看书呢|Tôi đang đọc sách.
请再说一下|Xin nói lại một chút.
他还没来|Anh ấy vẫn chưa đến.
我没有钱|Tôi không có tiền.
请不要说话|Xin đừng nói chuyện.
我在学校学习|Tôi học ở trường.
我和朋友去商店|Tôi đi cửa hàng với bạn.
我的书|sách của tôi
我没吃|Tôi chưa ăn.
我不想去了|Tôi không muốn đi nữa.
你是谁|Bạn là ai?
我不吃米饭|Tôi không ăn cơm.
我很高兴|Tôi rất vui.
我十岁|Tôi mười tuổi.
新的衣服|quần áo mới
我明天去|Ngày mai tôi đi.
请等一下|Xin đợi một chút.
你去不去|Bạn có đi không?
他不是老师|Anh ấy không phải là giáo viên.
我没有车|Tôi không có xe.
桌子上有书|Trên bàn có sách.
我去超市买菜|Tôi đi siêu thị mua thức ăn.
我坐飞机去中国|Tôi đi máy bay sang Trung Quốc.
给我书|đưa sách cho tôi
今天是十月一日|Hôm nay là ngày 1 tháng 10.
晚上八点|tám giờ tối
我看了看|Tôi đã xem qua một chút.
大大的|to to
今天这么热|Hôm nay nóng thế này.
每天|mỗi ngày
我去过两次|Tôi đã đến đó hai lần.
你多大|Bạn bao nhiêu tuổi?
他最高|Anh ấy cao nhất.
我已经吃饭了|Tôi đã ăn cơm rồi.
他经常去那儿|Anh ấy thường đến đó.
你别走|Bạn đừng đi.
他六点就起床了|Mới sáu giờ anh ấy đã dậy rồi.
从我家到学校很近|Từ nhà tôi đến trường rất gần.
往前走|đi về phía trước
我跟他去|Tôi đi cùng anh ấy.
我家离学校很远|Nhà tôi cách trường rất xa.
他说得很快|Anh ấy nói rất nhanh.
他高兴地说|Anh ấy vui vẻ nói.
我没去过|Tôi chưa từng đến đó.
他坐着|Anh ấy đang ngồi.
我要红的|Tôi muốn cái màu đỏ.
我买了苹果什么的|Tôi đã mua táo và mấy thứ khác.
我没听懂|Tôi nghe không hiểu.
他回家去|Anh ấy đi về nhà.
他走进去|Anh ấy đi vào trong.
我学一年汉语|Tôi học tiếng Trung một năm.
今天有点儿冷|Hôm nay hơi lạnh.
他比我高|Anh ấy cao hơn tôi.
我没有他高|Tôi không cao bằng anh ấy.
我是昨天来的|Tôi đến từ hôm qua.
妈妈叫我去买菜|Mẹ bảo tôi đi mua thức ăn.
桌子上放着一本书|Trên bàn đặt một quyển sách.
你喝茶还是咖啡|Bạn uống trà hay cà phê?
我们还是去吧|Chúng ta cứ đi thì hơn.
明天就要走了|Ngày mai là đi rồi.
都十点了|Đã mười giờ rồi.
他个子很高|Dáng anh ấy rất cao.
虽然很累但是很高兴|Tuy rất mệt nhưng rất vui.
因为下雨所以我没去|Vì trời mưa nên tôi không đi.
我一到家就睡觉|Tôi vừa về đến nhà là đi ngủ.
二十多个人|hơn hai mươi người
今天比昨天冷多了|Hôm nay lạnh hơn hôm qua nhiều.
他跑得比我快|Anh ấy chạy nhanh hơn tôi.
我去过两次北京|Tôi đã đi Bắc Kinh hai lần.
我想当画家|Tôi muốn làm họa sĩ.
你应该休息|Bạn nên nghỉ ngơi.
我不愿意去|Tôi không muốn đi.
我跟他见面|Tôi gặp anh ấy.
他什么都知道|Cái gì anh ấy cũng biết.
你想吃什么就吃什么|Bạn muốn ăn gì thì ăn nấy.
个个都很高|Ai cũng rất cao.
一双鞋|một đôi giày
这个更好|Cái này tốt hơn.
他十点才来太晚了|Mười giờ anh ấy mới đến, muộn quá.
我刚到家|Tôi vừa về đến nhà.
他昨天又来了|Hôm qua anh ấy lại đến.
雨一直下|Mưa rơi mãi.
他好像病了|Hình như anh ấy ốm rồi.
他终于来了|Cuối cùng anh ấy cũng đến.
你不用去|Bạn không cần đi.
为了学汉语我去中国|Để học tiếng Trung, tôi sang Trung Quốc.
我们向他学习|Chúng tôi học tập anh ấy.
这是一本关于中国的书|Đây là một quyển sách về Trung Quốc.
我们根据天气决定|Chúng tôi quyết định dựa theo thời tiết.
我把书放在桌子上|Tôi đặt sách lên bàn.
请把手机给我|Xin đưa điện thoại cho tôi.
我把作业写完了|Tôi đã làm xong bài tập.
蛋糕被弟弟吃了|Bánh kem bị em trai ăn mất rồi.
我找到手机了|Tôi tìm thấy điện thoại rồi.
大家笑起来了|Mọi người bật cười.
我听不懂|Tôi nghe không hiểu.
今天热极了|Hôm nay nóng cực kỳ.
他来中国两年了|Anh ấy đến Trung Quốc được hai năm rồi.
他说汉语说得很好|Anh ấy nói tiếng Trung rất tốt.
哥哥比我更高|Anh trai còn cao hơn tôi.
我跟你一样高|Tôi cao bằng bạn.
我比他早到十分钟|Tôi đến sớm hơn anh ấy mười phút.
他不比我高|Anh ấy không cao hơn tôi.
天气越来越冷|Trời càng ngày càng lạnh.
雨越下越大|Mưa càng lúc càng to.
除了茶我还喜欢咖啡|Ngoài trà, tôi còn thích cà phê.
从明天起|kể từ ngày mai
对我来说汉字很难|Đối với tôi, chữ Hán rất khó.
我一个人也不认识|Tôi không quen một ai cả.
睡觉以前要洗澡|Trước khi ngủ phải tắm.
在老师的帮助下我会了|Nhờ thầy cô giúp, tôi đã biết làm rồi.
该睡觉了|Đến lúc đi ngủ rồi.
贵什么啊|Đắt gì mà đắt!
他看起来很累|Anh ấy trông rất mệt.
你不是去过吗|Chẳng phải bạn từng đến đó rồi sao?
我们先吃饭再看电影|Chúng ta ăn cơm trước rồi xem phim.
苹果又大又甜|Táo vừa to vừa ngọt.
他又高又好看|Anh ấy vừa cao vừa đẹp trai.
天气一会儿冷一会儿热|Trời lúc thì lạnh, lúc thì nóng.
他不但会唱而且会跳|Anh ấy không những biết hát mà còn biết nhảy.
如果下雨我就不去|Nếu trời mưa thì tôi không đi.
只有多练习才能学好|Chỉ có luyện tập nhiều mới học tốt được.
只要你来我就高兴|Chỉ cần bạn đến là tôi vui.
两三个人|hai ba người
下雨了|mưa rồi
二月|tháng hai
休息休息|nghỉ ngơi một chút
去不去|có đi không
听不懂|nghe không hiểu
听得懂|nghe hiểu được
喜欢不喜欢|có thích không
回家去|đi về nhà
我头很疼|tôi đau đầu lắm
我妈妈|mẹ tôi
服务员|nhân viên phục vụ
桌子|cái bàn
画家|họa sĩ
看一看|xem thử một chút
看了看|đã xem qua một chút
看看|xem thử
睡了一个觉|đã ngủ một giấc
睡觉|ngủ
笑着说|vừa cười vừa nói
红的|cái màu đỏ
见过一次面|đã gặp một lần
说汉语说得很好|nói tiếng Trung rất tốt
跟他见面|gặp anh ấy
高高兴兴|vui vui vẻ vẻ
`.trim().split("\n").map(l => l.split("|")));
