@@ id: mo-hinh-hoa
sec: model
title: Mô hình hóa và bốn góc nhìn
week: T7
short: Vì sao phải vẽ, bốn góc nhìn, năm biểu đồ UML thông dụng và khi nào mô hình được phép sai.
tags: UML modeling diagram perspective abstraction
src: 05 – Mô hình hóa | S/05-Modeling.pdf | 3
src: Mô hình hóa (pptx năm nay) | S/mo hinh hoa.pptx
src: Sommerville, chương 5 | D/Week 5 _ SE10_IS_chapter5.pdf
---
## Mô hình là bản lược bỏ có chủ ý
Mô hình hóa là xây dựng các **mô hình trừu tượng** của hệ thống, mỗi mô hình nhìn từ một góc. Bản đồ tàu điện không vẽ nhà cửa, vì hành khách chỉ cần thứ tự ga. Mô hình tốt là mô hình **bỏ đúng thứ**.
Mô hình của hệ thống **hiện có** giúp làm rõ nó làm gì, tìm điểm yếu. Mô hình của hệ thống **mới** giúp giải thích yêu cầu với stakeholder và bàn thiết kế.

## Bốn góc nhìn trên cùng một hệ thống
:::lab graph Hệ thống đặt sách online: bấm từng góc nhìn
size 740 270
n s 290 105 160 60 sec | Nhà sách online | Một hệ thống, không biểu đồ nào nói hết về nó.
n a 20 20 200 70 top | Ngữ cảnh\n(bên ngoài) | Hệ thống nào nằm quanh nó? Cổng thanh toán, đơn vị giao hàng, kho. Biểu đồ: **context, activity**.
n b 520 20 200 70 top | Tương tác | Khách và hệ thống trao đổi gì, theo thứ tự nào? Biểu đồ: **use case, sequence**.
n c 20 185 200 70 top | Cấu trúc | Gồm những lớp nào, quan hệ ra sao? Order – OrderLine – Book. Biểu đồ: **class**.
n d 520 185 200 70 top | Hành vi | Phản ứng thế nào với dữ liệu, sự kiện? Đơn từ “chờ thanh toán” sang “đang giao”. Biểu đồ: **state, activity**.
e s>a
e s>b
e s>c
e s>d
:::
## Năm biểu đồ cần thành thạo
UML có 14 loại biểu đồ; khảo sát cho thấy năm loại là đủ cho phần lớn nhu cầu.
:::lab sort Câu hỏi này cần biểu đồ nào?
A: Activity
U: Use case
S: Sequence
C: Class
T: State
- Ai dùng được những chức năng gì? | U | Actor và use case.
- Khi bấm “Xem hồ sơ”, đối tượng nào gọi đối tượng nào trước? | S | Thứ tự thông điệp theo thời gian.
- Một đơn hàng có thể có bao nhiêu dòng hàng? | C | Bội số của quan hệ giữa các lớp.
- Đơn đang giao thì có hủy được không? | T | Trạng thái và sự kiện cho phép.
- Quy trình duyệt nghỉ phép qua các phòng ban, có rẽ nhánh và làm song song | A | Luồng công việc.
:::
## Mô hình cần chính xác tới đâu?
| Dùng để | Đầy đủ? | Chính xác? |
| Thảo luận (vẽ bảng trắng) | Không cần | Không cần |
| Viết tài liệu hệ thống có sẵn | Không cần | **Cần** |
| Sinh mã từ mô hình (MDE) | **Cần** | **Cần** |
???
Q: Bốn góc nhìn khi mô hình hóa hệ thống?
A: Bên ngoài (ngữ cảnh), tương tác, cấu trúc, hành vi.
Q: Vì sao mô hình dùng để thảo luận không cần đầy đủ?
A: Mục đích là kích thích trao đổi về phần đang quan tâm; thêm chi tiết chỉ làm loãng cuộc thảo luận.

@@ id: ngu-canh
sec: model
title: Mô hình ngữ cảnh và quy trình
week: T7
short: Vạch ranh giới hệ thống, ví dụ MHC-PMS và ATM, biểu đồ hoạt động cho quy trình nghiệp vụ.
tags: context model boundary activity diagram MHC-PMS ATM swimlane
src: 05 – Mô hình hóa | S/05-Modeling.pdf | 11
---
## Vẽ đường ranh giới trước tiên
**Mô hình ngữ cảnh** chỉ ra cái gì nằm trong, cái gì nằm ngoài hệ thống. Vị trí ranh giới ảnh hưởng mạnh tới yêu cầu và chi phí, và đôi khi là quyết định *chính trị*: đẩy việc sang phòng khác hoặc giành quyền giữ dữ liệu.
::::tabs Hai ví dụ trong slide
== MHC-PMS (quản lý bệnh nhân)
:::lab graph Bấm từng hệ thống xung quanh
size 720 280
n m 280 110 160 60 sec | «system»\nMHC-PMS | Hệ thống đang xây.
n a 280 10 160 46 box | Hồ sơ bệnh nhân | Dùng chung hồ sơ hay giữ bản riêng? Bản riêng thì nhanh nhưng dễ lệch.
n b 20 60 170 46 box | Báo cáo quản lý | Nhận số liệu cho ban giám đốc.
n c 530 60 170 46 box | Nhập viện | Khi bệnh nhân cần nằm viện.
n d 20 180 170 46 box | Thống kê y tế | Nhận dữ liệu đã ẩn danh.
n e 530 180 170 46 box | Đơn thuốc | Phát đơn cho nhà thuốc.
n f 280 224 160 46 box | Lịch hẹn | Ngày giờ khám.
e m>a none
e m>b none
e m>c none
e m>d none
e m>e none
e m>f none
:::
== ATM
:::lab graph Bấm từng hệ thống xung quanh
size 720 280
n m 280 110 160 60 sec | «system»\nATM | Hệ thống đang xây.
n a 280 10 160 46 box | An ninh | Camera, cảnh báo phá máy.
n b 20 60 170 46 box | Kế toán chi nhánh | Đối soát tiền mặt.
n c 530 60 170 46 box | CSDL tài khoản | Số dư: không thuộc ATM. Mất mạng thì ATM làm gì? Câu hỏi này sinh ra yêu cầu mới.
n d 20 180 170 46 box | Quầy chi nhánh | Nạp tiền, xử lý thẻ bị giữ.
n e 530 180 170 46 box | CSDL sử dụng | Nhật ký giao dịch.
n f 280 224 160 46 box | Bảo trì | Báo hết tiền, hết giấy, hỏng máy.
e m>a none
e m>b none
e m>c none
e m>d none
e m>e none
e m>f none
:::
::::
! Mô hình ngữ cảnh chỉ nói **có** quan hệ, không nói dữ liệu gì, khi nào, chiều nào. Vì vậy nó thường đi kèm mô hình quy trình.

## Biểu đồ hoạt động (activity diagram)
Mô tả một quy trình nghiệp vụ và chỗ hệ thống tham gia. Ký hiệu: chấm đen = bắt đầu; ô bo tròn = hoạt động; hình thoi = rẽ nhánh kèm điều kiện `[ ]`; thanh ngang đậm = tách/nhập **song song**.
:::lab graph Tiếp nhận bệnh nhân bắt buộc (rút gọn từ slide 16)
size 780 330
n s 15 47 24 24 dot | | 
n a 60 35 130 48 round | Xác nhận\nquyết định | Bác sĩ xác nhận quyết định giữ.
n b 220 35 130 48 round | Báo quyền cho\nbệnh nhân | Bắt buộc về pháp lý.
n c 380 35 130 48 round | Ghi quyết định | Dùng hệ thống **MHC-PMS**.
n q 560 24 90 70 diamond | Nguy hiểm? | Rẽ nhánh theo điều kiện.
n d 545 140 120 44 round | Tìm nơi an toàn | Nhánh [nguy hiểm].
n q2 560 215 90 60 diamond | Còn chỗ? | Rẽ nhánh thứ hai.
n e 652 285 124 40 round | Chuyển công an | Nhánh [không còn chỗ].
n f 383 225 132 40 round | Chuyển BV an toàn | Nhánh [còn chỗ].
n g 400 140 120 40 round | Nhập viện | Nhánh [không nguy hiểm]. Dùng hệ thống nhập viện.
n h 215 180 130 50 round | Báo người thân,\nbáo xã hội | Hai việc này trong slide làm **song song**.
n i 60 180 120 50 round | Cập nhật sổ | Dùng MHC-PMS.
n z 15 193 24 24 end | | 
e s>a
e a>b
e b>c
e c>q
e q>d | [có]
e q>g | [không]
e d>q2
e q2>e at=674,262 | [hết]
e q2>f | [còn]
e f>h
e g>h
e h>i
e i>z
s s a b c s>a a>b b>c | Mọi trường hợp đều đi qua ba bước này.
s q g q>g c>q | Không nguy hiểm: nhập viện thường.
s q d q2 f q>d d>q2 q2>f | Nguy hiểm và còn chỗ: bệnh viện an toàn.
s q2 e q2>e | Hết chỗ: tạm chuyển công an.
s h i z g>h f>h h>i i>z | Báo người liên quan rồi cập nhật sổ.
:::
???
Q: Mô hình ngữ cảnh cho biết và không cho biết điều gì?
A: Cho biết hệ thống nằm giữa những hệ thống nào và ranh giới ở đâu. Không cho biết loại quan hệ, dữ liệu trao đổi hay hệ thống được dùng thế nào trong quy trình.
Q: Vì sao vị trí ranh giới không thuần kỹ thuật?
A: Yếu tố tổ chức, xã hội, chính trị tác động: đặt chức năng ở trong hay ngoài làm thay đổi khối lượng công việc và quyền lực của các bộ phận.

@@ id: use-case
sec: model
title: Use case: biểu đồ và đặc tả
week: T7
short: Tìm actor, tìm use case, include/extend, và viết đặc tả “Rút tiền” đầy đủ luồng phụ.
tags: use case actor include extend precondition alternative flow ATM withdraw
src: 05 – Mô hình hóa | S/05-Modeling.pdf | 19
src: Mô hình hóa (pptx năm nay) | S/mo hinh hoa.pptx | 4
---
## Ý tưởng
Mỗi **use case** là một tác vụ rời rạc có tương tác với bên ngoài và mang lại kết quả cho **actor**. Actor là *vai trò*, có thể là người **hoặc hệ thống khác**.
~ Tìm ranh giới > Tìm actor > Tìm use case > Đặc tả > Viết kịch bản
:::lab graph Lễ tân trong MHC-PMS
size 700 330
n g 200 5 300 320 group | MHC-PMS | 
n a 40 110 80 100 actor | Lễ tân y tế | Actor chính: khởi động các use case.
n u1 260 32 180 44 oval | Đăng ký bệnh nhân | Tạo hồ sơ mới.
n u2 260 90 180 44 oval | Hủy đăng ký | Kết thúc theo dõi.
n u3 260 148 180 44 oval | Xem thông tin | Cần kiểm tra quyền: xem biểu đồ tuần tự ở bài sau.
n u4 260 206 180 44 oval | Truyền dữ liệu | Gửi sang hệ thống hồ sơ chung.
n u5 260 264 180 44 oval | Liên hệ bệnh nhân | Nhắc lịch.
n b 580 175 90 100 actor | Hệ thống\nhồ sơ | Actor **không phải người**: hệ thống khác cũng là actor.
e a>u1 none
e a>u2 none
e a>u3 none
e a>u4 none
e a>u5 none
e u4>b none
:::
## include và extend
| | «include» | «extend» |
| Nghĩa | **Luôn** gọi use case kia | **Đôi khi**, khi thỏa điều kiện |
| Chiều mũi tên | Từ use case chính → phần dùng chung | Từ phần mở rộng → use case chính |
| Ví dụ | Rút tiền → Xác thực thẻ | In biên lai → Rút tiền |

## Đặc tả: phần đáng tiền nhất
Biểu đồ chỉ là mục lục. Đặc tả mới có thông tin.
::::tabs Use case: Rút tiền tại ATM
== Khung
- **Mô tả**: khách rút tiền mặt từ tài khoản qua ATM.
- **Actor**: Khách hàng, Ngân hàng.
- **Điều kiện trước**: ATM nối mạng ngân hàng; khách có thẻ còn hiệu lực.
- **Điều kiện sau (thành công)**: khách nhận tiền, tài khoản bị trừ.
- **Điều kiện sau (thất bại)**: thẻ được trả, tài khoản **không** bị trừ.
== Luồng chính
1. Khách đưa thẻ vào.
2. ATM đọc thẻ và xác nhận với ngân hàng.
3. ATM yêu cầu PIN.
4. Khách nhập PIN.
5. ATM kiểm tra PIN với ngân hàng.
6. ATM hiện menu dịch vụ.
7. Khách chọn “Rút tiền”, nhập số tiền.
8. ATM kiểm tra số dư, hạn mức, tiền trong máy.
9. Ngân hàng trừ tài khoản; ATM **trả thẻ rồi mới nhả tiền**.
10. Khách lấy thẻ, lấy tiền.
== Luồng thay thế
- **2a** Thẻ không hợp lệ → báo lỗi, trả thẻ, kết thúc.
- **5a** Sai PIN → cho thử lại một số lần, quá thì khóa.
- **8a** Không đủ số dư → cho nhập số khác.
- **8b** Máy không đủ tiền → cho nhập số khác.
- **10a** Khách không lấy thẻ hoặc tiền → máy thu lại sau một thời gian.
== Tự hỏi thêm
Bước 9 trừ tài khoản **trước** khi nhả tiền. Nếu kẹt tiền hay mất điện ngay lúc đó? Luồng thay thế trong slide không nhắc tới. Phải bổ sung: hoàn lại số tiền và ghi nhật ký để đối soát. Đây là cách đặc tả giúp phát hiện yêu cầu thiếu.
::::
> Vì sao trả thẻ trước khi nhả tiền? Mục tiêu của khách là tiền; có tiền rồi họ dễ quên thẻ. Thiết kế quy trình dựa vào tâm lý người dùng.

:::lab sort Actor, use case, hay không phải cả hai?
A: Actor
U: Use case
K: Không phải
- Cổng thanh toán VNPay | A | Hệ thống ngoài tương tác với mình.
- Đặt hàng | U | Tác vụ trọn vẹn, có giá trị với actor.
- Nút “Gửi” | K | Chi tiết giao diện.
- Thủ thư | A | Một vai trò.
- Cơ sở dữ liệu của chính hệ thống | K | Nằm bên trong ranh giới.
- Nhập số điện thoại | K | Chỉ là một bước trong use case.
:::
???
Q: Một đặc tả use case gồm những phần nào?
A: Tên, mô tả, actor, điều kiện trước, luồng chính, luồng thay thế, điều kiện sau.
Q: Khác nhau giữa include và extend?
A: Include: use case chính luôn thực hiện phần được gồm vào; mũi tên từ chính đến phần chung. Extend: phần mở rộng chỉ chạy khi có điều kiện; mũi tên từ phần mở rộng đến use case chính.

@@ id: tuan-tu
sec: model
title: Biểu đồ tuần tự
week: T8
short: Đọc và vẽ sequence diagram: lifeline, thông điệp, trả về, khung alt/opt/loop.
tags: sequence diagram lifeline message alt fragment
src: 05 – Mô hình hóa | S/05-Modeling.pdf | 27
---
## Cách đọc
Đối tượng và actor nằm ngang trên đầu, **thời gian chạy từ trên xuống**. Mũi tên liền là gọi, mũi tên đứt là trả về. Mỗi biểu đồ mô tả **một** use case hoặc một trường hợp của nó.
:::seq Xem thông tin bệnh nhân (slide 28)
Lễ tân | PatientInfo | MHCPMS-DB | Authorization
Lễ tân -> PatientInfo: viewInfo(PID)
PatientInfo -> MHCPMS-DB: report(Info, PID, UID)
MHCPMS-DB -> Authorization: authorize(Info, UID)
Authorization --> MHCPMS-DB: authorization
# alt [được phép]
MHCPMS-DB --> PatientInfo: Patient info
# alt [không được phép]
MHCPMS-DB --> PatientInfo: Error (no access)
:::
Đọc thành lời: lễ tân yêu cầu xem; đối tượng PatientInfo hỏi CSDL; CSDL **không trả ngay** mà hỏi dịch vụ phân quyền; tùy kết quả mà trả dữ liệu hoặc lỗi.
## Khung kết hợp
| Khung | Nghĩa | Tương đương |
| `alt` | Chọn một nhánh | if / else |
| `opt` | Có thể xảy ra hoặc không | if |
| `loop` | Lặp | while / for |
| `par` | Song song | chạy đồng thời |

## Từ use case sang tuần tự: tự vẽ
Lấy bước 7–10 của “Rút tiền”. Hãy vẽ ra giấy trước, rồi so:
:::seq Rút tiền, phần sau khi đã xác thực
Khách | ATM | Ngân hàng | Khay tiền
Khách -> ATM: rutTien(500.000)
ATM -> Khay tiền: duTien(500.000)
Khay tiền --> ATM: có
ATM -> Ngân hàng: truTaiKhoan(500.000)
# alt [đủ số dư]
Ngân hàng --> ATM: OK
ATM -> Khách: trả thẻ
ATM -> Khay tiền: nhaTien(500.000)
Khay tiền --> Khách: tiền mặt
# alt [không đủ]
Ngân hàng --> ATM: từ chối
ATM --> Khách: “Số dư không đủ, nhập số khác”
:::
:::lab order Các bước vẽ một biểu đồ tuần tự
Chọn một kịch bản cụ thể của một use case | Đừng nhét mọi trường hợp vào một hình.
Liệt kê actor và đối tượng tham gia | Thường là: actor, giao diện, điều khiển, dữ liệu.
Đi theo luồng chính, vẽ từng thông điệp từ trên xuống | Mỗi thông điệp nên trở thành một phương thức của đối tượng **nhận**.
Thêm giá trị trả về quan trọng | Bỏ qua những trả về hiển nhiên.
Thêm khung alt/opt cho luồng thay thế | Lấy từ đặc tả use case.
Đối chiếu với biểu đồ lớp | Đối tượng nhận thông điệp phải có phương thức tương ứng.
:::
! Lỗi hay bị trừ điểm: mũi tên trả về vẽ liền nét; thông điệp gửi tới actor như gọi hàm; tên thông điệp không khớp với phương thức trong biểu đồ lớp.
???
Q: Trong biểu đồ tuần tự, thông điệp `authorize()` đi từ MHCPMS-DB đến Authorization cho biết điều gì về biểu đồ lớp?
A: Lớp Authorization phải có phương thức authorize(), và lớp MHCPMS-DB phải có quan hệ (liên kết) với Authorization.
Q: Khi nào dùng alt, khi nào dùng opt?
A: alt khi có từ hai nhánh loại trừ nhau; opt khi chỉ có một đoạn có thể xảy ra hoặc không.

@@ id: lop
sec: model
title: Biểu đồ lớp
week: T8
short: Lớp, bội số, kế thừa, cộng gộp; đọc bội số không nhầm chiều và phân biệt aggregation với composition.
tags: class diagram association multiplicity generalization aggregation composition
src: 05 – Mô hình hóa | S/05-Modeling.pdf | 31
---
## Một lớp có ba ngăn
Tên, thuộc tính, thao tác. Giai đoạn đầu lớp biểu diễn thứ có thật (bệnh nhân, đơn thuốc); sau đó mới thêm lớp kỹ thuật.
:::lab graph Trích MHC-PMS: bấm vào lớp để xem các quan hệ
size 780 384
n p 300 150 150 74 class | Patient\n--\nname, dob\naddress | Trung tâm của hệ thống.
n r 30 150 150 74 class | PatientRecord\n--\nhistory | **1 – 1**: mỗi bệnh nhân đúng một hồ sơ và ngược lại.
n c 300 10 150 60 class | Condition\n--\nICD code | Một bệnh nhân có thể mắc nhiều bệnh, một bệnh có ở nhiều người: **nhiều – nhiều**.
n g 610 150 160 74 class | GeneralPractitioner\n--\npractice | Bác sĩ gia đình **giới thiệu** bệnh nhân.
n k 290 300 170 74 class | Consultation\n--\ndate, clinic\nprescribe() | Buổi khám: bệnh nhân tham dự, bác sĩ thực hiện.
n d 610 300 160 74 class | HospitalDoctor\n--\nstaffNo | Mỗi buổi khám có 1–4 bác sĩ.
n m 30 300 150 74 class | Medication\n--\nname, dose | Được kê trong buổi khám.
e p>r none m1=1 m2=1
e p>c none m1=1..* m2=1..* at=350,114 | mắc
e g>p m1=1 m2=1..* | giới thiệu
e p>k none m1=1..* m2=1..* at=406,266 | tham dự
e d>k m1=1..4 m2=1..* | thực hiện
e k>m m1=1..* m2=1..* | kê
:::
## Đọc bội số không nhầm
Bội số đặt **cạnh lớp nào thì đếm lớp đó**. Cách đọc “HospitalDoctor 1..4 — 1..* Consultation”:
- Đứng ở **một** buổi khám nhìn sang phía bác sĩ: có 1 đến 4 bác sĩ.
- Đứng ở **một** bác sĩ nhìn sang phía buổi khám: có từ 1 buổi trở lên.
:::lab choose Đọc bội số
? `Order 1 ——— 1..* OrderLine` nghĩa là gì?
+ Một đơn có ít nhất một dòng hàng; mỗi dòng hàng thuộc đúng một đơn | Đúng.
- Một dòng hàng thuộc nhiều đơn | Bạn đang đọc ngược: số cạnh OrderLine đếm OrderLine.
- Đơn hàng có thể không có dòng nào | Muốn vậy phải là 0..*.
? Khách có thể chưa đặt đơn nào. Bội số phía Order là?
- 1..* | Bắt khách phải có ít nhất một đơn, khách mới đăng ký sẽ không hợp lệ.
+ 0..* | Đúng. Quên số 0 là lỗi rất phổ biến.
- 1 | Mỗi khách đúng một đơn.
:::
## Tổng quát hóa (kế thừa)
Mũi tên **tam giác rỗng** chỉ về lớp cha. Lớp con có mọi thứ của cha và thêm phần riêng.
:::lab graph Cây phân cấp Doctor (bấm để xem mỗi lớp có gì)
size 720 330
n d 270 5 180 100 class | Doctor\n--\nname, phone, email\n--\nregister()\nderegister() | Lớp cha: phần chung.
n h 90 150 170 74 class | HospitalDoctor\n--\nstaffNo\npager | Kế thừa name, phone, email, register()… và thêm staffNo, pager.
n g 460 150 180 74 class | GeneralPractitioner\n--\npractice\naddress | Kế thừa phần chung, thêm phòng khám và địa chỉ.
n c 20 270 130 44 class | Consultant | Là HospitalDoctor, nên cũng là Doctor.
n t 200 270 130 44 class | TeamDoctor | Có hai lớp con nữa trong slide: Trainee và Qualified doctor.
e h>d tri
e g>d tri
e c>h tri
e t>h tri
:::
Phép thử: “X **là một** Y” đọc lên có tự nhiên không? Bác sĩ gia đình là một bác sĩ: đúng. Ô tô là một động cơ: sai, vậy phải là quan hệ khác.

## Cộng gộp: “có một”
| | Aggregation ◇ | Composition ◆ |
| Nghĩa | Gồm, nhưng phần sống độc lập | Gồm, phần sống chết theo toàn thể |
| Ví dụ | Đội bóng ◇ Cầu thủ | Đơn hàng ◆ Dòng hàng |
| Xóa toàn thể | Phần vẫn còn | Phần bị xóa theo |
Hình thoi đặt ở phía **toàn thể**. Ví dụ slide 40: Patient record ◇ gồm 1 Patient và 1..* Consultation.
???
Q: “Mỗi hóa đơn có nhiều món, mỗi món nằm trên nhiều hóa đơn”: vẽ thế nào?
A: Quan hệ nhiều–nhiều giữa HoaDon và MonAn. Vì cần lưu số lượng, đơn giá nên tách lớp trung gian ChiTietHoaDon: HoaDon 1 ◆— 1..* ChiTietHoaDon, ChiTietHoaDon 0..* — 1 MonAn.
Q: Phân biệt kế thừa và cộng gộp.
A: Kế thừa là quan hệ “là một” (is-a); cộng gộp là “có một / gồm” (has-a).

@@ id: hanh-vi
sec: model
title: Mô hình hành vi và máy trạng thái
week: T8
short: Hướng dữ liệu và hướng sự kiện; tự vận hành lò vi ba, cửa và đơn hàng online.
tags: state machine behavioral data-driven event-driven microwave DFD
src: 05 – Mô hình hóa | S/05-Modeling.pdf | 42
---
## Hai loại tác động
- **Dữ liệu đến** cần xử lý → mô hình **hướng dữ liệu** (tính lương, hóa đơn, bơm insulin).
- **Sự kiện xảy ra** kích hoạt xử lý → mô hình **hướng sự kiện** (tổng đài, lò vi ba).
:::lab graph Hướng dữ liệu: bơm insulin
size 780 200
n a 5 20 120 48 box | Cảm biến | Đối tượng dữ liệu: nguồn.
n b 165 20 120 48 round | Đọc giá trị | Hoạt động xử lý.
n c 325 20 120 48 box | Dữ liệu cảm biến | Dữ liệu trung gian.
n d 485 20 120 48 round | Tính mức đường | Quy đổi tín hiệu thành mức đường huyết.
n e 645 20 125 48 box | Mức đường huyết | Dữ liệu.
n f 645 130 125 48 round | Tính lượng insulin | Dùng bảng ở bài Đặc tả yêu cầu.
n g 485 130 120 48 box | Nhu cầu insulin | Dữ liệu.
n h 325 130 120 48 round | Tính lệnh bơm | Đổi liều thành số xung.
n i 165 130 120 48 box | Lệnh điều khiển | Dữ liệu.
n j 5 130 120 48 round | Điều khiển bơm | Hoạt động cuối.
e a>b
e b>c
e c>d
e d>e
e e>f
e f>g
e g>h
e h>i
e i>j
:::
## Máy trạng thái (state machine)
Giả định: hệ thống có **hữu hạn** trạng thái, sự kiện làm nó chuyển từ trạng thái này sang trạng thái khác. Nút = trạng thái, cung = sự kiện.
:::lab fsm Lò vi ba: hãy nấu xong một món
size 800 390
start wait
n i 5 172 22 22 dot | | 
n wait 50 155 115 56 round | Waiting\nhiện giờ | Đợi. Màn hình hiện thời gian hiện tại.
n full 230 34 125 56 round | Full power\n600 W | Đặt công suất 600.
n half 230 300 125 56 round | Half power\n300 W | Đặt công suất 300.
n set 420 155 115 56 round | Set time | Nhận số phút.
n en 640 200 130 56 round | Enabled\n“Ready” | Cửa đã đóng, sẵn sàng nấu.
n dis 412 320 130 56 round | Disabled\n“Waiting” | Cửa mở: bị khóa vì lý do an toàn.
n op 640 40 130 56 round | Operation\nđang nấu | Đèn sáng, đếm lùi.
e i>wait
e wait>full | Full power
e wait>half | Half power
e full>half bend=14 at=238,190 | Half power
e half>full bend=14 at=347,190 | Full power
e full>set | Timer
e half>set | Timer
e set>set via=452,122;502,122 at=478,115 | Number
e set>en at=588,190 | Door closed
e set>dis at=440,270 | Door open
e dis>en at=645,302 | Door closed
e en>op at=726,152 | Start
e op>dis via=788,68;788,348 at=690,342 | Door open
e op>wait via=705,14;107,14 at=500,28 | Cancel
:::
Thử: đang nấu thì mở cửa; đóng cửa lại thì lò **không** tự chạy tiếp, phải bấm Start. Đó là một quyết định an toàn, và nó hiện rõ trong sơ đồ. Đạt 100% **độ phủ chuyển tiếp** cũng chính là một tiêu chí [kiểm thử theo trạng thái](#/t/unit-test).
! Slide 48 còn một cung không ghi nhãn từ Operation về Waiting (hiểu là hết giờ nấu), và **không nói** điều gì xảy ra nếu mở cửa khi đang ở Enabled. Đó là lỗ hổng đặc tả mà sơ đồ giúp ta thấy. Khi vẽ bài thi, nhớ xét **mọi sự kiện ở mọi trạng thái**.

## Đơn hàng online
:::lab fsm Trạng thái đơn hàng (ví dụ minh họa)
size 780 260
start new
n i 5 62 20 20 dot | | 
n new 50 45 120 54 round | Chờ thanh toán | Khách vừa đặt.
n paid 235 45 120 54 round | Đã thanh toán | Tiền đã vào.
n ship 420 45 120 54 round | Đang giao | Đã rời kho: không hủy được nữa.
n done 610 45 120 54 round | Hoàn tất | Khách đã nhận.
n can 140 180 120 54 round | Đã hủy | Kết thúc.
n ref 420 180 120 54 round | Chờ hoàn tiền | Đã trả tiền rồi mới hủy hoặc giao thất bại.
e i>new
e new>paid | Thanh toán
e paid>ship | Xuất kho
e ship>done | Giao xong
e new>can | Hủy
e new>can bend=36 | Quá 24 giờ
e paid>ref | Hủy
e ship>ref | Giao thất bại
e ref>can | Hoàn tiền
:::
Cùng sự kiện “Hủy” nhưng kết quả khác nhau tùy trạng thái, và ở “Đang giao” thì vô hiệu. Viết bằng `if` rải rác trong mã sẽ rất dễ sót; sơ đồ bắt bạn trả lời hết.
???
Q: Khi nào dùng máy trạng thái thay vì biểu đồ tuần tự?
A: Khi cần mô tả một đối tượng/hệ thống phản ứng khác nhau với cùng sự kiện tùy trạng thái hiện tại. Tuần tự mô tả tương tác giữa nhiều đối tượng trong một kịch bản.
Q: Trong lò vi ba, trạng thái Disabled để làm gì?
A: Đảm bảo an toàn: khi cửa mở lò không hoạt động; chỉ khi cửa đóng mới chuyển sang Enabled.
Q: Kể hai loại tác động lên hệ thống trong mô hình hành vi.
A: Dữ liệu và sự kiện.
