@@ id: quiz-1
sec: review
title: Trắc nghiệm 1: tổng quan, quy trình, quản lý
week: Ôn
short: 20 câu cho chương 1, 2, 22, 23. Chọn xong hiện giải thích ngay.
tags: quiz trắc nghiệm ôn tập
---
## Cách làm
Làm một lượt không xem bài. Câu nào sai, đọc giải thích rồi quay lại đúng bài đó. Trắc nghiệm giúp **nhận ra** kiến thức; thi tự luận cần **viết ra**, nên sau đó hãy làm [phần tự luận](#/t/tu-luan).
%%%
## Tổng quan
Q: Phần mềm bao gồm những gì?
- Chỉ mã nguồn
- Mã nguồn và phần cứng chạy nó
* Chương trình máy tính và tài liệu liên quan
- Mã nguồn đã biên dịch
= Tài liệu, dữ liệu cấu hình, hướng dẫn đều là một phần của phần mềm.
Q: Với sản phẩm đặt hàng (customized), ai quyết định đặc tả?
* Khách hàng đặt làm
- Công ty phát triển
- Bộ phận marketing
- Cơ quan nhà nước
= Với sản phẩm dùng chung thì ngược lại: người phát triển quyết định.
Q: Thuật ngữ “công nghệ phần mềm” được đề xuất tại đâu?
- Hội nghị ACM 1975
* Hội nghị do NATO tổ chức năm 1968
- Tuyên ngôn Agile 2001
- Hội nghị IEEE 1990
= Để bàn về khủng hoảng phần mềm.
Q: Tầng nền móng trong mô hình công nghệ phân tầng là gì?
- Công cụ
- Phương pháp
- Quy trình
* Tập trung vào chất lượng
= Từ dưới lên: chất lượng, quy trình, phương pháp, công cụ.
Q: Nguyên nhân kỹ thuật trực tiếp của sự cố Ariane 5?
* Đổi số 64-bit sang 16-bit gây tràn số
- Lỗi chia cho 0 trong máy tính chính
- Mất kết nối vệ tinh
- Cảm biến nhiệt độ hỏng
= Mã tái sử dụng từ Ariane 4, nơi giá trị không bao giờ lớn tới vậy.
Q: Theo quy tắc ACM/IEEE, khi lợi ích khách hàng trái với lợi ích công cộng thì sao?
- Theo khách hàng vì họ trả tiền
- Theo quản lý trực tiếp
* Lợi ích công cộng được ưu tiên
- Bỏ phiếu trong nhóm
= Nguyên tắc 2 ghi rõ phục vụ khách “nhất quán với lợi ích công cộng”.
## Quy trình
Q: Bốn hoạt động có trong mọi quy trình phần mềm?
- Họp, viết mã, chạy, giao
* Đặc tả, phát triển, thẩm định, cải tiến
- Yêu cầu, UML, Java, test
- Inception, Elaboration, Construction, Transition
= Phương án cuối là bốn pha của RUP.
Q: Bước nào đặc trưng cho mô hình hướng tái sử dụng?
- Viết unit test trước
- Lập trình cặp
- Đặc tả hình thức
* Điều chỉnh yêu cầu theo component có sẵn
= Chấp nhận sửa yêu cầu để dùng được thứ đang có.
Q: Mỗi vòng trong mô hình xoắn ốc biểu diễn gì?
* Một pha của quy trình
- Một người trong nhóm
- Một tính năng
- Một lần sửa lỗi
= Vòng nào cũng qua phần tư đánh giá rủi ro.
Q: Kiến trúc hệ thống được thiết lập chủ yếu ở pha nào của RUP?
- Inception
* Elaboration
- Construction
- Transition
= Inception lo business case; Elaboration lo hiểu bài toán, kiến trúc, rủi ro.
Q: Prototype thuộc chiến lược nào?
- Chịu đựng thay đổi
- Dự phòng
* Tránh thay đổi
- Bảo trì
= Nó giúp lộ sai sót sớm. Chuyển giao dần dần mới là chịu đựng thay đổi.
Q: Vì sao nên vứt prototype sau khi dùng?
- Vì khách không thích
* Vì cấu trúc kém, thiếu tài liệu, khó đạt NFR
- Vì giấy phép hết hạn
- Vì luôn sai yêu cầu
= Prototype được viết nhanh để học, không phải để bảo trì.
## Quản lý dự án
Q: ES của một công việc có nhiều việc trước được tính bằng gì?
- min các EF của việc trước
- Tổng các EF của việc trước
* max các EF của việc trước
- LS của việc sau
= Phải chờ việc trước xong **cuối cùng**.
Q: Công việc có dự trữ toàn phần bằng 0 thì sao?
* Nằm trên đường găng
- Có thể bỏ
- Đã hoàn thành
- Không có việc trước
= Trễ bao nhiêu dự án trễ bấy nhiêu.
Q: LF = 30, thời gian 5, ES = 21. TF bằng bao nhiêu?
- 9
- 5
- 0
* 4
= LS = 30 − 5 = 25; TF = 25 − 21 = 4.
Q: Trong E = A × S^b × F, vì sao b thường lớn hơn 1?
- Vì lương tăng hằng năm
* Vì dự án càng lớn càng tốn thêm công giao tiếp, tích hợp
- Vì A luôn nhỏ hơn 1
- Vì phải nhân đôi cho kiểm thử
= Nỗ lực tăng nhanh hơn kích thước.
Q: 100 application points, tái sử dụng 50%, PROD = 25. PM bằng?
* 2
- 4
- 8
- 50
= 100 × 0,5 / 25 = 2 người-tháng.
Q: Cho hai người cùng nắm một module là chiến lược gì?
- Tránh
* Giảm thiểu
- Dự phòng
- Chấp nhận
= Không giảm khả năng có người nghỉ, nhưng giảm hậu quả.
Q: Nhóm tăng từ 5 lên 10 người thì số kênh giao tiếp tối đa tăng từ 10 lên?
- 20
- 25
* 45
- 100
= n(n−1)/2 = 10 × 9 / 2.
Q: Fixed Price phù hợp nhất khi nào?
- Yêu cầu còn thay đổi nhiều
- Dự án chạy Scrum không có hạn
- Chưa biết khách cần gì
* Phạm vi yêu cầu đã rõ trong SRS
= Phạm vi mơ hồ thì nên T&M.

@@ id: quiz-2
sec: review
title: Trắc nghiệm 2: yêu cầu, mô hình, kiến trúc
week: Ôn
short: 20 câu cho chương 4, 5, 6.
tags: quiz trắc nghiệm UML requirements architecture
---
## Mẹo
Với câu phân loại yêu cầu, hỏi: “Câu này nói **làm gì** hay **làm tốt đến mức nào**?”
%%%
## Yêu cầu
Q: “95% lượt tìm kiếm trả kết quả trong 2 giây” là loại yêu cầu gì?
- Chức năng
* Phi chức năng, thuộc nhóm sản phẩm
- Phi chức năng, thuộc nhóm tổ chức
- Yêu cầu miền
= Nói về hiệu năng của chính sản phẩm.
Q: “Phải phát triển bằng Java theo chuẩn của công ty” thuộc nhóm nào?
- Yêu cầu sản phẩm
- Yêu cầu bên ngoài
* Yêu cầu tổ chức
- Yêu cầu chức năng
= Xuất phát từ chính sách của tổ chức.
Q: “Hệ thống phải thân thiện” vi phạm tiêu chí nào rõ nhất?
* Kiểm định được
- Nhất quán
- Thực tế
- Đầy đủ
= Không viết được test cho nó.
Q: Kỹ thuật nào phù hợp nhất để tìm kiến thức ngầm trong công việc hằng ngày?
- Bảng câu hỏi
- Đọc luật
- Planning poker
* Quan sát tại chỗ (ethnography)
= Người làm quen tay nên không nghĩ tới việc kể ra.
Q: SRS nên mô tả điều gì?
- Cách cài đặt từng lớp
* Hệ thống phải làm gì và các ràng buộc
- Lịch làm việc của nhóm
- Mã giả của thuật toán
= WHAT, không phải HOW.
Q: Bơm insulin: r0 = 3, r1 = 5, r2 = 6. CompDose bằng?
* 0
- MinimumDose
- 1
- round(6/4)
= Tăng 1 < tăng lần trước 2: đà tăng đang giảm nên không bơm.
Q: Lần dấu vết (traceability) giúp trực tiếp việc gì?
- Tăng tốc độ chạy
- Giảm số stakeholder
* Đánh giá ảnh hưởng của một thay đổi yêu cầu
- Tự sinh mã
= Biết yêu cầu nối với thiết kế và test nào.
## Mô hình hóa
Q: Biểu đồ nào cho thấy thứ tự thông điệp giữa các đối tượng?
- Lớp
* Tuần tự
- Use case
- Ngữ cảnh
= Thời gian chạy từ trên xuống.
Q: Actor trong biểu đồ use case có thể là gì?
- Chỉ con người
- Chỉ người dùng cuối
- Một lớp bên trong hệ thống
* Con người hoặc hệ thống khác
= Ví dụ cổng thanh toán.
Q: `Khách 1 —— 0..* Đơn hàng`. Phát biểu nào đúng?
* Một khách có thể chưa có đơn nào
- Một đơn thuộc nhiều khách
- Mỗi khách phải có ít nhất một đơn
- Đơn hàng có thể không thuộc khách nào
= 0..* đứng cạnh Đơn hàng nên đếm đơn hàng.
Q: Xóa đơn hàng thì các dòng hàng bị xóa theo. Đó là quan hệ gì?
- Kế thừa
- Phụ thuộc
* Composition
- Aggregation
= Phần sống chết theo toàn thể.
Q: “Xác thực thẻ” luôn chạy trong “Rút tiền” và “Chuyển tiền”. Dùng quan hệ gì?
- extend
* include
- generalization giữa actor
- association
= Luôn thực hiện và dùng chung: include.
Q: Hệ thống phản ứng khác nhau với cùng một nút tùy tình trạng. Nên dùng biểu đồ nào?
- Lớp
- Ngữ cảnh
- Triển khai
* Trạng thái
= Lò vi ba là ví dụ kinh điển.
## Kiến trúc
Q: Muốn bảo mật cao, kiến trúc nên thế nào?
* Phân tầng, tài sản quan trọng ở tầng trong cùng
- Gom mọi thứ vào một component
- Dùng repository không phân quyền
- Bỏ xác thực để giảm độ trễ
= Kẻ tấn công phải qua nhiều lớp.
Q: Góc nhìn “+1” trong mô hình 4+1 là gì?
- Physical
- Development
* Scenarios (use case)
- Security
= Dùng để nối và kiểm chứng bốn góc nhìn kia.
Q: Trong MVC, thành phần nào quản lý dữ liệu?
- View
* Model
- Controller
- Router
= Controller xử lý tương tác, View hiển thị.
Q: Nhược điểm lớn của kiến trúc repository?
- Component phải biết rõ nhau
- Không chia sẻ được dữ liệu
- Không sao lưu được
* Kho trung tâm hỏng thì cả hệ thống bị ảnh hưởng
= Kho là điểm hỏng chung.
Q: Trình biên dịch nhìn như dây chuyền các bước biến đổi là mẫu nào?
* Pipe and filter
- Client–server
- MVC
- Phân tầng
= Mỗi pha là một filter.
Q: Trong microservices, vì sao mỗi dịch vụ có CSDL riêng?
- Để tiết kiệm dung lượng
- Để JOIN nhanh hơn
* Để triển khai, thay đổi độc lập, ít phụ thuộc nhau
- Vì SQL không hỗ trợ dùng chung
= Cái giá là khó giữ nhất quán dữ liệu.
Q: Startup 4 người chưa có khách nên bắt đầu với kiến trúc nào?
- 30 microservices
* Monolith chia module rõ ràng
- Peer-to-peer
- Mỗi người một kiến trúc
= Đơn giản trước, tách khi có lý do thật.

@@ id: quiz-3
sec: review
title: Trắc nghiệm 3: thiết kế, giao diện, kiểm thử, Agile
week: Ôn
short: 20 câu cho chương 3, 7, 8 và thiết kế giao diện.
tags: quiz trắc nghiệm SOLID testing scrum
---
## Mẹo
Với câu kiểm thử, luôn hỏi: “So với **đặc tả** hay so với **nhu cầu**?”
%%%
## Thiết kế và cài đặt
Q: Một lớp vừa tính lương, vừa ghi file, vừa gửi email vi phạm nguyên lý nào?
* Single Responsibility
- Liskov Substitution
- Interface Segregation
- Dependency Inversion
= Có nhiều lý do để thay đổi.
Q: Service nhận repository qua interface trong hàm khởi tạo là áp dụng nguyên lý nào?
- Open/Closed
- YAGNI
* Dependency Inversion
- Law of Demeter
= Phụ thuộc vào trừu tượng, dễ thay bằng bản giả khi test.
Q: Mẫu nào phù hợp khi nhiều hiển thị phải cập nhật theo một trạng thái?
- Façade
* Observer
- Iterator
- Decorator
= Subject báo cho các Observer.
Q: Bốn phần của một mẫu thiết kế?
- Lớp, hàm, biến, test
- Yêu cầu, thiết kế, mã, test
- Model, View, Controller, Router
* Tên, vấn đề, giải pháp, hệ quả
= Hệ quả nói cả cái được và cái mất.
Q: “Chưa cần thì chưa làm” là nguyên tắc nào?
* YAGNI
- DRY
- KISS
- GRASP
= KISS nói về cách làm đơn giản cho việc đang cần.
Q: Hai lập trình viên sửa cùng file và Git báo xung đột. Đó là hoạt động nào?
- Theo dõi vấn đề
- Tích hợp hệ thống
* Quản lý phiên bản
- Phát triển host–target
= Phối hợp nhiều người cùng thay đổi mã.
## Giao diện
Q: Cho phép hoàn tác sau khi xóa là áp dụng nguyên lý nào?
- Nhất quán
* Khôi phục được
- Đa dạng người dùng
- Ít bất ngờ
= Vì ai cũng mắc lỗi.
Q: Người vận hành cần biết nhanh nhiệt độ đã gần ngưỡng chưa. Nên dùng gì?
- Số có 3 chữ số thập phân
- Bảng nhật ký
- File PDF
* Đồng hồ kim có vạch ngưỡng
= Hiển thị tương tự cho thấy giá trị tương đối.
Q: Chỉ dùng đỏ/xanh để phân biệt trượt/đạt thì sai ở đâu?
* Người khó phân biệt màu không hiểu được
- Màu làm máy chậm
- Đỏ không in được
- Vi phạm bản quyền
= Luôn kèm chữ hoặc biểu tượng.
## Kiểm thử
Q: “Are we building the right product?” là câu hỏi của?
- Verification
- Regression
* Validation
- Inspection
= Đúng sản phẩm, đúng nhu cầu.
Q: 500 test đều qua chứng minh điều gì?
- Phần mềm không còn lỗi
* Chưa phát hiện lỗi với 500 trường hợp đó
- Khách sẽ hài lòng
- Không cần beta test
= Kiểm thử chỉ chứng minh sự có mặt của lỗi.
Q: Tuổi hợp lệ 18–60. Bộ giá trị biên tốt nhất?
- 20, 30, 40, 50
- 18, 60
- 0, 100
* 17, 18, 40, 60, 61
= Hai biên, một giá trị giữa, hai giá trị ngay ngoài.
Q: Trong TDD, test mới viết chạy lần đầu nên thế nào?
* Thất bại
- Thành công
- Bị bỏ qua
- Không biên dịch cũng không cần sửa
= Nếu đã xanh thì có thể test không kiểm gì mới.
Q: Gọi hàm sai thứ tự hai tham số cùng kiểu là loại lỗi giao diện nào?
- Hiểu sai
- Định thời
* Dùng sai
- Tràn bộ đệm
= Hiểu sai là giả định sai về hành vi.
Q: Trong V-model, system test được lập kế hoạch từ đâu?
- Mã nguồn
* Đặc tả hệ thống
- Yêu cầu người dùng
- Thiết kế chi tiết
= Yêu cầu người dùng ứng với acceptance test.
## Agile
Q: Tuyên ngôn Agile nói gì về tài liệu?
- Cấm viết tài liệu
- Tài liệu quan trọng hơn mã
- Chỉ khách được viết
* Phần mềm chạy được được đánh giá cao hơn tài liệu đầy đủ
= Bên phải vẫn có giá trị.
Q: Ai sắp ưu tiên product backlog?
* Product Owner
- Scrum Master
- Kiến trúc sư
- Tester
= Scrum Master lo quy trình và bảo vệ nhóm.
Q: Hết sprint còn một story dở. Nên làm gì?
- Kéo dài sprint 3 ngày
- Vẫn tính đủ điểm
* Đưa về product backlog để xếp lại
- Xóa story
= Sprint có độ dài cố định.
Q: Refactoring là gì?
- Thêm tính năng mới
* Cải thiện cấu trúc mã mà không đổi hành vi
- Sửa lỗi người dùng báo
- Viết lại bằng ngôn ngữ khác
= Bộ test là lưới an toàn.
Q: Yếu tố nào nghiêng về hoạch định sẵn?
- Nhóm 5 người cùng phòng
- Khách tham gia hằng ngày
- Yêu cầu đổi liên tục
* Hệ thống phải được cơ quan bên ngoài duyệt
= Cần tài liệu chi tiết để duyệt.

@@ id: tu-luan
sec: review
title: Luyện tự luận: 12 câu có dàn ý
week: Ôn
short: Đúng dạng thi cuối kỳ. Viết ra giấy trước, rồi mở đáp án để chấm.
tags: thi cuối kỳ tự luận essay bài tập lớn
src: Đề cương môn học | S/CSC13002-NhapMonCongNghePhanMem-DC-HK1.2526.pdf | 4
---
## Công thức một câu trả lời đủ điểm
~ Định nghĩa đúng thuật ngữ > Ý chính có đánh số > Ví dụ cụ thể > Nêu mặt trái hoặc điều kiện áp dụng
Hầu hết câu mất điểm vì thiếu hai phần cuối. Đề thi thật không có trong tài liệu môn học; các câu dưới đây được **soạn theo nội dung slide và chuẩn đầu ra**, không phải đề đã ra.
:::lab choose Câu nào được điểm cao hơn?
? “Vì sao chọn phát triển dần dần cho app du lịch?”
- “Vì nó hiện đại, linh hoạt và được nhiều công ty dùng.” | Không gắn với hệ thống trong đề.
+ “Vì yêu cầu chưa rõ và giao diện quyết định thành bại nên cần phản hồi sớm. Nhược điểm là cấu trúc xuống cấp, giảm bằng refactoring.” | Có lý do bám đề, có nhược điểm và cách giảm.
:::
## Chiến thuật trong phòng thi
- Đọc hết đề, làm câu tính toán (đường găng, phân vùng) trước vì điểm chắc.
- Vẽ hình thì ghi tên biểu đồ, tên quan hệ, bội số.
- Câu so sánh: **kẻ bảng**, mỗi dòng một tiêu chí.
- Viết kèm thuật ngữ tiếng Anh ở lần đầu nhắc tới.

## Đề luyện tổng hợp
:::block Hệ thống đặt sân thể thao
Sinh viên đặt sân qua web hoặc app, trả tiền qua ví điện tử. Hủy trước 24 giờ được hoàn 100%, sau đó không hoàn. Quản lý xem báo cáo doanh thu tháng. Sân trong nhà chỉ mở 6:00–22:00.
Làm 6 việc: (1) liệt kê 4 stakeholder; (2) viết 3 FR, 2 NFR đo được; (3) vẽ use case; (4) vẽ máy trạng thái của “lượt đặt”; (5) vẽ biểu đồ lớp có bội số; (6) phân vùng tương đương cho quy tắc hủy.
:::
???
Q: 1. So sánh mô hình thác nước và phát triển dần dần. Khi nào dùng mỗi loại?
A: Bảng tiêu chí: thứ tự hoạt động (tuần tự / đan xen), lúc khách thấy sản phẩm (cuối / từng phần), chi phí thay đổi (cao / thấp hơn), tài liệu (nhiều / vừa đủ), khả năng theo dõi (rõ / khó thấy), rủi ro riêng (làm đúng thứ sai / kiến trúc xuống cấp). Thác nước: yêu cầu ổn định, an toàn tới hạn, nhiều địa điểm (ví dụ phanh ABS). Dần dần: yêu cầu hay đổi, cần phản hồi (ví dụ app thương mại). Kết: hệ thống lớn thường kết hợp.
Q: 2. Trình bày mô hình xoắn ốc. Vì sao gọi là hướng rủi ro?
A: Vẽ đường xoắn, bốn phần tư: đặt mục tiêu; đánh giá và giảm rủi ro; phát triển và thẩm định; lập kế hoạch. Mỗi vòng là một pha. Hướng rủi ro vì ở mỗi vòng, rủi ro lớn nhất quyết định hoạt động và mô hình phát triển được chọn. Ví dụ: rủi ro giao diện → prototype. Hạn chế: cần chuyên gia đánh giá rủi ro, tốn kém cho dự án nhỏ.
Q: 3. Cho A(3), B(2), C(4, sau A), D(2, sau A), G(3, sau C), H(6, sau B, D, G). Tính đường găng và TF của D.
A: EF: A 3, B 2, C 7, D 5, G 10, H = max(2, 5, 10) + 6 = 16. Dự án 16 ngày, đường găng A–C–G–H. LS(H) = 10 nên LF(D) = 10, TF(D) = 10 − 5 = 5.
Q: 4. Nêu quy trình quản lý rủi ro. Cho hai rủi ro của đồ án nhóm và cách ứng phó.
A: Nhận diện → phân tích (xác suất, ảnh hưởng) → lập kế hoạch (tránh, giảm thiểu, dự phòng) → theo dõi. Ví dụ: thành viên bận thi môn khác (cao, trầm trọng): xếp việc chồng lấp, tránh hạn trùng tuần thi. API thanh toán cấp quyền chậm (trung bình, trầm trọng): đăng ký sớm; dự phòng bằng cổng giả lập khi demo.
Q: 5. Phân biệt FR và NFR. Vì sao NFR có thể quan trọng hơn? Viết lại “hệ thống phải nhanh”.
A: FR: hệ thống làm gì. NFR: ràng buộc và mức chất lượng, thường áp cho toàn hệ thống. Không đạt NFR then chốt thì hệ thống vô dụng (máy bay không đạt an toàn thì không được bay), và NFR quyết định kiến trúc. Viết lại: “Với 500 người dùng đồng thời, 95% yêu cầu tìm sân trả kết quả trong 2 giây.”
Q: 6. Viết đặc tả use case “Đặt sân” cho đề luyện ở trên.
A: Actor: sinh viên, cổng ví điện tử. Trước: đã đăng nhập. Luồng chính: chọn loại sân, ngày, giờ → hệ thống hiện sân trống → chọn sân → hệ thống giữ chỗ 5 phút → thanh toán → cổng xác nhận → ghi lượt đặt, gửi mã. Thay thế: không còn sân → gợi ý giờ khác; thanh toán thất bại hoặc quá 5 phút → nhả chỗ; hai người chọn cùng lúc → người sau được báo hết. Sau: lượt đặt “Đã thanh toán”; nếu thất bại thì sân vẫn trống, không trừ tiền.
Q: 7. Vẽ máy trạng thái cho lượt đặt sân.
A: Đang giữ chỗ –[thanh toán]→ Đã đặt; Đang giữ chỗ –[quá 5 phút]→ Hết hạn; Đã đặt –[hủy, trước ≥ 24 giờ]→ Đã hủy, hoàn 100%; Đã đặt –[hủy, dưới 24 giờ]→ Đã hủy, không hoàn; Đã đặt –[đến giờ, nhận sân]→ Đang dùng –[hết giờ]→ Hoàn tất; Đã đặt –[không đến]→ Vắng mặt.
Q: 8. So sánh MVC và kiến trúc phân tầng.
A: MVC tách dữ liệu (Model), hiển thị (View), tương tác (Controller); mục tiêu là nhiều cách hiển thị; ba phần tương tác tam giác. Phân tầng tổ chức cả hệ thống thành các tầng, tầng trên dùng dịch vụ tầng dưới; mục tiêu là thay thế từng tầng, bảo mật nhiều mức. Không loại trừ nhau: MVC thường nằm ở tầng trình bày của hệ thống 3 tầng.
Q: 9. Giải thích hai nguyên lý SOLID bằng ví dụ mã.
A: Chọn cặp dễ viết: SRP (Invoice tách thành Invoice, InvoicePrinter, InvoiceRepository) và DIP (UserService nhận IUserRepository qua constructor). Mỗi cái: phát biểu, mã sai, mã đúng, lợi ích khi yêu cầu đổi.
Q: 10. Thiết kế test cho quy tắc hủy sân (≥ 24 giờ hoàn 100%, sau đó không hoàn).
A: Phân vùng theo thời gian còn lại: ≥ 24 giờ; từ 0 đến dưới 24 giờ; đã qua giờ. Biên: 24:00:00 → hoàn 100%; 23:59:59 → không hoàn; 48 giờ → hoàn; 1 giờ → không hoàn; đã qua giờ → không cho hủy. Thêm: hủy lượt đã hủy → từ chối. Mỗi test ghi rõ đầu vào và kết quả mong đợi.
Q: 11. Phân biệt verification và validation. Có thể đạt cái này mà trượt cái kia không?
A: Verification: đúng đặc tả. Validation: đúng nhu cầu. Có: phần mềm khớp SRS 100% nhưng SRS hiểu sai khách → verification đạt, validation trượt. Vì vậy cần cả review, unit test (verification) lẫn prototype, acceptance test (validation).
Q: 12. Công ty 200 người làm hệ thống ngân hàng muốn chuyển sang Agile. Bạn tư vấn gì?
A: Nêu lực cản: quy định bên ngoài cần tài liệu, hệ thống lớn nhiều nhóm, văn hóa hoạch định, hợp đồng theo đặc tả, bảo trì dài hạn. Đề xuất kết hợp: kiến trúc và yêu cầu tuân thủ chốt trước; thí điểm một nhóm với kênh số; giữ CI, TDD, phát hành đều; Scrum of Scrums, kiến trúc sư mỗi nhóm. Nêu tiêu chí đo để quyết định mở rộng.

@@ id: thuat-ngu
sec: review
title: Thẻ thuật ngữ Anh – Việt
week: Ôn
short: Hơn 60 thẻ theo năm nhóm. Bỏ thẻ đã nhớ, chỉ giữ lại thẻ chưa thuộc.
tags: glossary flashcard thuật ngữ english
---
Đề cương yêu cầu giải thích được thuật ngữ tiếng Anh cơ bản của ngành. Cách học: nhìn mặt trước, **nói thành tiếng** định nghĩa và một ví dụ, rồi mới lật.
::::tabs Chọn nhóm
== Tổng quan & quy trình
:::lab cards Nhóm 1
Software engineering | Lĩnh vực công nghệ liên quan mọi khía cạnh sản xuất phần mềm, từ đặc tả đến bảo trì.
Generic product | Sản phẩm dùng chung, nhà phát triển quyết định đặc tả.
Dependability | Tính tin cậy: gồm reliability, security, safety.
Technical debt | Nợ kỹ thuật: cái giá về sau của giải pháp tạm bợ hôm nay.
Waterfall model | Các pha tuần tự, tách rời, mỗi pha ra tài liệu.
Incremental development | Phát triển từng phần, đặc tả – cài đặt – thẩm định đan xen.
Prototype | Bản mẫu để thử ý tưởng, thường vứt đi.
Spiral model | Quy trình hướng rủi ro, mỗi vòng một pha.
COTS | Commercial off-the-shelf: phần mềm bán sẵn, cấu hình để dùng.
Feasibility study | Nghiên cứu khả thi: ngắn, rẻ, quyết định có nên làm.
Rework | Công làm lại do thay đổi.
Inception / Elaboration / Construction / Transition | Bốn pha của RUP: business case / kiến trúc và rủi ro / xây dựng / đưa vào dùng.
:::
== Quản lý
:::lab cards Nhóm 2
Milestone | Mốc đánh giá tiến độ.
Deliverable | Sản phẩm giao cho khách.
Critical path | Đường găng: chuỗi dài nhất, quyết định thời gian dự án.
Float / Slack | Thời gian dự trữ.
Effort | Nỗ lực, tính bằng người-ngày hoặc người-tháng.
Contingency plan | Kế hoạch dự phòng, dùng khi rủi ro đã xảy ra.
Risk avoidance | Giảm xác suất rủi ro.
Risk minimisation | Giảm hậu quả rủi ro.
Cohesive group | Nhóm gắn kết.
Velocity | Lượng việc nhóm hoàn thành mỗi sprint.
Planning poker | Ước lượng nhóm bằng bài úp, lật cùng lúc.
:::
== Yêu cầu & UML
:::lab cards Nhóm 3
Stakeholder | Người/tổ chức bị hệ thống ảnh hưởng, có quyền lợi liên quan.
Functional requirement | Hệ thống làm gì.
Non-functional requirement | Ràng buộc, mức chất lượng.
Domain requirement | Yêu cầu đến từ lĩnh vực ứng dụng.
Elicitation | Thu thập, khơi ra yêu cầu.
Ethnography | Quan sát người dùng tại nơi làm việc.
Traceability | Khả năng lần vết yêu cầu ↔ nguồn ↔ thiết kế ↔ test.
SRS | Software requirements specification: tài liệu yêu cầu chính thức.
Actor | Vai trò (người/hệ thống) tương tác với hệ thống.
Precondition / Postcondition | Điều phải đúng trước / sau khi thực hiện.
Multiplicity | Bội số ở đầu quan hệ.
Generalization | Tổng quát hóa, “là một”.
Aggregation / Composition | “Có một”: phần sống độc lập / phần sống chết theo toàn thể.
State machine | Trạng thái và chuyển tiếp theo sự kiện.
:::
== Kiến trúc & thiết kế
:::lab cards Nhóm 4
Architectural pattern | Mẫu kiến trúc: mô tả, khi nào dùng, ưu, nhược.
Layered architecture | Tầng trên dùng dịch vụ tầng dưới.
Single point of failure | Điểm mà hỏng một mình nó là hỏng cả hệ thống.
Eventual consistency | Nhất quán sau cùng: tạm lệch rồi sẽ khớp.
Coupling | Mức phụ thuộc giữa các module (nên thấp).
Cohesion | Mức tập trung bên trong một module (nên cao).
Information hiding | Che giấu cách cài đặt sau giao diện.
Dependency injection | Đưa phần phụ thuộc từ ngoài vào thay vì tự tạo.
Design pattern | Mô tả vấn đề hay gặp và lõi của giải pháp.
Configuration management | Quản lý phiên bản, tích hợp, theo dõi vấn đề.
Direct manipulation | Thao tác trực tiếp lên đối tượng trên màn hình.
Usability | Tính khả dụng: học nhanh, làm nhanh, ít lỗi, dễ khôi phục.
:::
== Kiểm thử & Agile
:::lab cards Nhóm 5
Verification / Validation | Đúng đặc tả / Đúng nhu cầu.
Inspection | Thanh tra tĩnh, không chạy chương trình.
Test case | Đầu vào + kết quả mong đợi + mục đích.
Equivalence partition | Nhóm đầu vào được xử lý giống nhau.
Boundary value | Giá trị biên, nơi lỗi hay ẩn.
Regression testing | Chạy lại test cũ để chắc không làm hỏng thứ đang chạy.
Black-box testing | Test từ đặc tả, không nhìn mã.
Stress testing | Cố ý vượt tải thiết kế.
Acceptance testing | Khách kiểm để quyết định nhận hay không.
Refactoring | Cải thiện cấu trúc, giữ nguyên hành vi.
Pair programming | Hai người lập trình cùng một máy.
Continuous integration | Tích hợp và chạy test sau mỗi thay đổi nhỏ.
Product backlog / Sprint backlog | Mọi việc của sản phẩm / việc của sprint này.
Scrum of Scrums | Họp hằng ngày của đại diện nhiều nhóm Scrum.
:::
::::
> Đã bỏ hết thẻ của cả năm nhóm? Quay lại [luyện tự luận](#/t/tu-luan) và thử giải thích mỗi thuật ngữ trong một câu trọn vẹn.
