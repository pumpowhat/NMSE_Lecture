@@ id: agile
sec: agile
title: Tuyên ngôn và nguyên lý Agile
week: T14
short: Vì sao Agile ra đời, bốn cặp giá trị (và cách hiểu sai phổ biến), năm nguyên lý.
tags: agile manifesto principles rapid development
src: 10 – Phát triển linh hoạt | S/10-AgileMethod.pdf | 4
src: Sommerville, chương 3 | D/SE10_IS_chapter3.pdf
---
## Vấn đề Agile giải quyết
Thập niên 80–90, phương pháp hoạch định sẵn đòi nhiều **phụ phí**: viết tài liệu, họp duyệt, cập nhật kế hoạch. Với hệ thống nhỏ và vừa, thời gian bàn *cách làm* nhiều hơn thời gian làm. Trong lúc đó, thị trường đổi trước khi sản phẩm kịp ra.
Đặc điểm chung: **đặc tả, thiết kế, cài đặt đan xen**; ra nhiều phiên bản, stakeholder đánh giá từng bản; tài liệu tối thiểu; công cụ tự động hỗ trợ mạnh.
:::lab graph Khác nhau ở chỗ vòng lặp nằm đâu
size 740 250
n g1 5 5 730 105 group | Hoạch định sẵn: lặp BÊN TRONG từng hoạt động | 
n a 30 40 170 50 top | Kỹ thuật yêu cầu | Lặp trong pha này đến khi xong.
n b 285 40 170 50 box | Đặc tả yêu cầu | **Tài liệu** nối hai pha.
n c 540 40 170 50 top | Thiết kế, cài đặt | Muốn đổi yêu cầu phải làm change request.
n g2 5 130 730 110 group | Linh hoạt: lặp QUA các hoạt động | 
n d 130 168 180 50 sec | Kỹ thuật yêu cầu | Yêu cầu và thiết kế phát triển cùng nhau.
n e 430 168 180 50 sec | Thiết kế, cài đặt | Phản hồi quay lại ngay, không cần thủ tục.
e a>b
e b>c
e c>a dash bend=26 | yêu cầu thay đổi
e d>e bend=-14
e e>d bend=-14
:::
## Tuyên ngôn: bên trái **hơn** bên phải
| Đánh giá cao hơn | so với |
| **Cá nhân và tương tác** | quy trình và công cụ |
| **Phần mềm chạy được** | tài liệu đầy đủ |
| **Cộng tác với khách hàng** | thương lượng hợp đồng |
| **Phản hồi với thay đổi** | làm theo kế hoạch |
! Câu cuối của tuyên ngôn hay bị quên: *các điểm bên phải vẫn có giá trị*. “Agile là không tài liệu, không kế hoạch” là hiểu sai.
:::lab sort Agile thật hay hiểu sai?
T: Đúng tinh thần
S: Hiểu sai
- “Mình làm Agile nên khỏi viết tài liệu.” | S | Viết ít và đúng chỗ, không phải không viết.
- Demo bản chạy được cho khách mỗi hai tuần | T | Phần mềm chạy được, cộng tác.
- Yêu cầu đổi giữa dự án, nhóm xếp lại ưu tiên cho vòng sau | T | Chấp nhận thay đổi có tổ chức.
- “Agile nên không cần ước lượng.” | S | Vẫn ước lượng, bằng story point và velocity.
- Họp đứng mỗi sáng 45 phút để báo cáo sếp | S | Họp ngắn để nhóm phối hợp với nhau, không phải báo cáo.
:::
## Năm nguyên lý, và vì sao khó giữ
| Nguyên lý | Nghĩa | Khó ở đâu |
| Khách hàng tham gia | Đưa yêu cầu, ưu tiên, đánh giá vòng lặp | Khách bận việc khác; không đại diện hết stakeholder |
| Phân phối dần dần | Từng phần, khách chỉ định nội dung | Marketing cần biết tính năng trước vài tháng |
| Con người hơn quy trình | Để nhóm tự chọn cách làm | Tính cách không hợp với mức gắn kết cao |
| Chấp nhận thay đổi | Thiết kế để đổi được | Nhiều bên, mỗi bên ưu tiên khác |
| Duy trì đơn giản | Chủ động loại bỏ phức tạp | Bị ép tiến độ nên không có thời gian dọn |
**Hợp nhất với**: sản phẩm nhỏ và vừa để bán; hệ thống đặt hàng mà khách cam kết tham gia và ít quy định bên ngoài.
???
Q: Bốn giá trị của tuyên ngôn Agile?
A: Cá nhân và tương tác hơn quy trình và công cụ; phần mềm chạy được hơn tài liệu đầy đủ; cộng tác với khách hàng hơn thương lượng hợp đồng; phản hồi với thay đổi hơn làm theo kế hoạch.
Q: Phát triển dần dần có đồng nghĩa với Agile không?
A: Không. Có thể phát triển dần dần theo kế hoạch: các phần được định trước. Agile thương lượng nội dung từng phần trong quá trình làm.

@@ id: xp
sec: agile
title: Extreme Programming (XP)
week: T14
short: Mười practice, từ story đến task, refactoring thật trên mã và lập trình cặp.
tags: XP extreme programming user story task card refactoring pair programming collective ownership continuous integration
src: 10 – Phát triển linh hoạt | S/10-AgileMethod.pdf | 14
---
## “Cực đoan” ở chỗ nào?
Lấy thứ tốt đẩy tới tận cùng. Review tốt? Review **liên tục** (lập trình cặp). Test tốt? Test **trước** khi viết mã. Tích hợp tốt? Tích hợp **nhiều lần mỗi ngày**; giao khách **hai tuần một lần**; bản build chỉ được nhận khi **mọi test** đều qua.
:::lab graph Chu trình release của XP
size 720 220
n a 20 20 180 54 top | Chọn user story | Khách chọn theo ưu tiên và ước lượng.
n b 270 20 180 54 top | Chia thành task | Lập trình viên chia và ước lượng.
n c 520 20 180 54 top | Lập kế hoạch release | Không kịp thì **bớt story**, không dời hạn.
n d 520 140 180 54 box | Phát triển, tích hợp,\nkiểm thử | TDD, cặp, tích hợp liên tục.
n e 270 140 180 54 box | Phát hành | Khoảng 2 tuần.
n f 20 140 180 54 box | Đánh giá hệ thống | Khách dùng và viết story mới.
e a>b
e b>c
e c>d
e d>e
e e>f
e f>a
:::
## Mười practice
:::lab cards Đọc mô tả, gọi tên practice
Yêu cầu ghi trên story card; chọn story theo thời gian và ưu tiên | **Lập kế hoạch tăng dần** (incremental planning)
Phát triển tập chức năng tối thiểu có giá trị trước, phát hành thường xuyên | **Bản release nhỏ** (small releases)
Chỉ thiết kế đủ cho yêu cầu hiện tại | **Thiết kế đơn giản** (simple design)
Viết test tự động trước khi viết chức năng | **Test trước** (test-first development)
Cải thiện mã ngay khi thấy chỗ có thể cải thiện | **Refactoring**
Hai người một máy, kiểm tra và hỗ trợ nhau | **Lập trình cặp** (pair programming)
Ai cũng được sửa bất cứ chỗ nào, cả nhóm chịu trách nhiệm | **Sở hữu tập thể** (collective ownership)
Xong task nào ghép vào hệ thống ngay, chạy hết unit test | **Tích hợp liên tục** (continuous integration)
Không làm thêm giờ triền miên | **Tiến độ bền vững** (sustainable pace)
Đại diện người dùng ngồi cùng nhóm toàn thời gian | **Khách hàng tại chỗ** (on-site customer)
:::
## Từ story đến task
Story kê đơn thuốc của Mentcare được chia thành: *Task 1* đổi liều; *Task 2* chọn từ danh mục; *Task 3* kiểm tra liều.
:::block Task 3: Kiểm tra liều
Dùng mã thuốc tra danh mục, lấy liều tối thiểu và tối đa khuyến nghị. So liều đã kê với hai giá trị. Ngoài khoảng → báo quá cao/quá thấp. Trong khoảng → bật nút “Xác nhận”.
:::
Thử ngay: hãy phân vùng tương đương cho task này (dưới min, đúng min, giữa, đúng max, trên max).
## Refactoring
Sửa cấu trúc bên trong, **không đổi hành vi**. Truyền thống khuyên “đoán trước thay đổi mà thiết kế”; XP trả lời: đoán hay sai, nên hãy giữ mã luôn sạch để đổi cái gì cũng dễ.
::::tabs Dọn một hàm
== Trước
```java
double p(double a, int t) {
    if (t == 1) { return a * 0.9 + 15000; }
    else if (t == 2) { return a * 0.8 + 15000; }
    else { return a + 15000; }
}
```
== Đổi tên
```java
double finalPrice(double subtotal, int customerType) { … }
```
Tên tốt thay được cả đoạn chú thích.
== Bỏ trùng lặp
```java
double finalPrice(double subtotal, CustomerType type) {
    return subtotal * (1 - type.discount()) + SHIPPING_FEE;
}
```
Số 15000 lặp ba lần giờ chỉ còn một chỗ; mức giảm nằm trong CustomerType. Bộ test cũ vẫn xanh: đó là bằng chứng hành vi không đổi.
::::
## Lập trình cặp
Hai người ngồi cùng máy, đổi cặp **linh động**. Lợi: sở hữu chung, review liên tục, khuyến khích refactor, giảm rủi ro khi có người nghỉ. Slide nói năng suất tương đương hai người làm riêng; các nghiên cứu cho kết quả trái chiều: thường tốn nhiều giờ công hơn một chút, đổi lại ít lỗi hơn.
## Khó khăn của kiểm thử trong XP
Lập trình viên thích viết mã hơn viết test nên đi tắt; test cho giao diện phức tạp khó viết dần; khó biết bộ test đã đủ hay chưa; khách không có thời gian viết acceptance test.
???
Q: Refactoring là gì, vì sao XP cần nó?
A: Cải thiện cấu trúc mã mà không đổi hành vi. XP không thiết kế trước cho thay đổi, và phát triển dần dần làm cấu trúc xuống cấp, nên phải refactor liên tục để thay đổi sau này còn dễ.
Q: Ba lợi ích của lập trình cặp?
A: Sở hữu và trách nhiệm tập thể; review không chính thức liên tục; khuyến khích refactoring; chia sẻ kiến thức nên giảm rủi ro khi có người rời nhóm.

@@ id: scrum
sec: agile
title: Scrum
week: T14
short: Ba vai trò, các sự kiện, backlog; tự lập và chạy một sprint có biến cố.
tags: scrum sprint backlog product owner scrum master velocity burndown daily
src: 10 – Phát triển linh hoạt | S/10-AgileMethod.pdf | 33
---
## XP lo kỹ thuật, Scrum lo quản lý
Scrum là khung quản lý vòng lặp, không quy định cách viết mã. Nhiều nhóm dùng Scrum bên ngoài, practice của XP bên trong.
~ Lập kế hoạch phác thảo & kiến trúc > Chuỗi sprint > Kết thúc dự án (tài liệu, bài học)
:::lab graph Chu trình một sprint
size 760 250
n a 10 90 120 70 sec | Product\nbacklog | Danh sách việc phải làm, xếp ưu tiên bởi **Product Owner**.
n b 180 90 120 70 top | Chọn việc,\nlập kế hoạch | Cả nhóm cùng khách chọn việc vừa sức theo velocity.
n c 350 90 120 70 sec | Sprint\nbacklog | Việc của sprint này. Nhóm **tự tổ chức**.
n d 520 90 100 70 top | Sprint\n2–4 tuần | Độ dài cố định. Trong lúc này nhóm được che khỏi can thiệp bên ngoài.
n e 505 5 130 44 round | Scrum hằng ngày | Họp ngắn: đã làm gì, vướng gì, làm gì tiếp.
n f 665 90 90 70 box | Phần sản\nphẩm | *Potentially shippable*: xong hẳn, đã test.
n g 350 200 280 40 box | Review sprint | Trình stakeholder, lấy phản hồi, nhìn lại cách làm.
e a>b
e b>c
e c>d
e d>e bend=10
e e>d bend=10
e d>f
e f>g
e g>a via=70,220 at=210,214 | phản hồi vào backlog
s a b a>b | Lấy các mục ưu tiên cao nhất.
s c b>c | Chốt sprint backlog.
s d e c>d d>e e>d | Làm việc, mỗi ngày họp ngắn.
s f d>f | Ra phần sản phẩm dùng được.
s g a f>g g>a | Review; phản hồi quay lại product backlog.
:::
## Ba vai trò
:::lab sort Việc này của ai?
P: Product Owner
S: Scrum Master
D: Nhóm phát triển
- Quyết định “thanh toán” làm trước “đánh giá sao” | P | Sắp ưu tiên backlog.
- Giám đốc muốn chen việc giữa sprint, người chặn lại là… | S | Bảo vệ nhóm khỏi gián đoạn.
- Ước lượng story 8 điểm | D | Người làm là người ước lượng.
- Nhắc nhóm giữ cuộc họp hằng ngày ngắn gọn | S | Bảo đảm quy trình Scrum được theo.
- Chia story thành task và tự nhận việc | D | Nhóm tự tổ chức, tối đa khoảng 7 người.
- Nghiệm thu story theo tiêu chí chấp nhận | P | Đại diện nhu cầu nghiệp vụ.
:::
Scrum Master **không phải** quản lý dự án theo nghĩa giao việc và chấm điểm (dù thực tế ranh giới này hay bị mờ).
## Chạy thử một sprint
:::lab sprint Lập kế hoạch, rồi sống với nó
:::
**Velocity** là lượng việc nhóm hoàn thành trong một sprint. Dùng để dự đoán sprint sau và đo cải tiến **của chính nhóm**, không để so giữa các nhóm.
## Lợi ích
Sản phẩm chia thành phần dễ hiểu; yêu cầu chưa ổn định không chặn tiến độ; cả nhóm thấy mọi thứ; khách nhận từng phần đúng hạn; tạo niềm tin.
## Scrum phân tán
Nhóm ở nhiều nơi cần: Product Owner **đến thăm** nhóm phát triển; Scrum Master ở **cùng chỗ** với nhóm; họp video; môi trường phát triển chung; tích hợp liên tục; nhắn tin, gọi nhanh.
???
Q: Product backlog khác sprint backlog thế nào?
A: Product backlog: mọi việc cần làm cho sản phẩm, do Product Owner sắp ưu tiên. Sprint backlog: phần được chọn cho sprint hiện tại, do nhóm phát triển quản lý.
Q: Hết sprint mà story còn dở thì làm gì?
A: Không kéo dài sprint. Story quay về product backlog để xếp ưu tiên lại; không tính điểm vào velocity.
Q: “Potentially shippable” nghĩa là gì?
A: Phần sản phẩm đã hoàn chỉnh, kiểm thử xong, có thể đưa vào sản phẩm cuối mà không cần làm thêm.

@@ id: mo-rong
sec: agile
title: Mở rộng Agile và chọn cách tiếp cận
week: T14
short: Scaling up/out, vấn đề hợp đồng và bảo trì, bảng cân Agile – hoạch định sẵn.
tags: scaling up out large system contract maintenance plan-driven multi-team
src: 10 – Phát triển linh hoạt | S/10-AgileMethod.pdf | 45
---
## Hai nghĩa của “mở rộng”
- **Scaling up**: dùng Agile cho **hệ thống lớn** mà một nhóm nhỏ không làm nổi.
- **Scaling out**: đưa Agile vào **tổ chức lớn** đã quen cách làm cũ nhiều năm.
Dù mở rộng thế nào cũng phải giữ: kế hoạch linh động, phát hành thường xuyên, tích hợp liên tục, TDD, giao tiếp nhóm tốt.
## Ba chỗ Agile vấp trong thực tế
::::tabs
== Hợp đồng
Hợp đồng thường trả tiền theo **đặc tả**, nhưng Agile không có đặc tả trọn vẹn từ đầu. Trả theo **thời gian** thì hợp với Agile, nhưng pháp chế thấy rủi ro: không cam kết sẽ nhận được gì. Xem [Định giá dự án](#/t/dinh-gia).
== Bảo trì
Phần lớn chi phí nằm ở bảo trì. Hai câu hỏi: hệ thống ít tài liệu có bảo trì được không? Agile có dùng để cải tiến hệ thống được không? Ba vấn đề chính: thiếu tài liệu, khách không còn tham gia đều, **nhóm ban đầu đã giải tán** nên mất kiến thức ngầm.
== Phân tán
Agile dựa vào giao tiếp mặt đối mặt, trong khi nhiều công ty có nhóm khắp thế giới.
::::
## Hệ thống lớn khác gì?
Gồm nhiều hệ thống con do nhiều nhóm làm; tương tác với hệ thống có sẵn (brownfield) nên ít chỗ linh hoạt; phần lớn công sức là **cấu hình**; bị ràng buộc bởi quy định; phát triển lâu nên người thay đổi; stakeholder đa dạng.
Hệ quả: không thể chỉ tập trung vào mã, cần **thiết kế và tài liệu** nhiều hơn; cần cơ chế giao tiếp giữa các nhóm; khó có một Product Owner duy nhất; build toàn hệ thống mỗi lần đổi là gần như không thể, nhưng vẫn phải build thường xuyên.
**Multi-team Scrum**: mỗi nhóm có PO và Scrum Master riêng; mỗi nhóm có **kiến trúc sư**, họ cùng nhau giữ kiến trúc chung; **đồng bộ ngày phát hành**; mỗi ngày họp **Scrum of Scrums** gồm đại diện các nhóm.
## Vì sao công ty lớn khó chuyển sang Agile?
Quản lý không quen nên ngại rủi ro; quy trình chất lượng hiện có đòi nhiều tài liệu; trình độ nhân viên không đồng đều; văn hóa quen làm theo kế hoạch.
## Cân: Agile hay hoạch định sẵn?
:::lab balance Kéo cho dự án của bạn
Quy mô hệ thống | Nhỏ, một nhóm | Rất lớn, nhiều nhóm
Cần phân tích kỹ trước khi cài đặt? | Không | Rất nhiều (thời gian thực, an toàn)
Tuổi thọ hệ thống | Ngắn | Hàng chục năm
Bị cơ quan bên ngoài duyệt? | Không | Bắt buộc
Giao từng phần cho khách được không? | Dễ | Không thể
Trình độ nhóm | Cao, tự chủ | Không đồng đều
Nhóm ngồi ở đâu? | Cùng phòng | Phân tán, thuê ngoài
Khách tham gia thường xuyên? | Luôn sẵn sàng | Hiếm khi
Văn hóa và hợp đồng | Linh hoạt | Đặc tả chi tiết là bắt buộc
:::
> Câu trả lời điểm cao không phải “Agile tốt hơn” mà là “yếu tố A, B nghiêng về Agile; yếu tố C nghiêng về kế hoạch; vì vậy kết hợp như sau…”.
???
Q: Phân biệt scaling up và scaling out.
A: Scaling up: dùng Agile để phát triển hệ thống lớn. Scaling out: giới thiệu Agile vào tổ chức lớn có nhiều năm kinh nghiệm phát triển phần mềm.
Q: Vì sao ít tài liệu lại là vấn đề khi bảo trì hệ thống làm theo Agile?
A: Kiến thức nằm trong đầu nhóm phát triển; khi nhóm đó rời đi, người bảo trì không có tài liệu để hiểu ý định thiết kế.
Q: Ba yếu tố khiến ta nên nghiêng về hoạch định sẵn?
A: Cần phân tích kỹ trước khi cài đặt; hệ thống lớn, đội phân tán; bị quy định bên ngoài duyệt; tuổi thọ dài.
