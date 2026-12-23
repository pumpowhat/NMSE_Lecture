@@ id: yeu-cau
sec: req
title: Yêu cầu là gì? Người dùng và hệ thống
week: T5
short: Hai mức yêu cầu, ai đọc mức nào, và ai được tính là stakeholder.
tags: requirement user system stakeholder mentcare davis
src: 04 – Yêu cầu phần mềm | S/04- RequirementEngineering.pdf | 3
src: Sommerville, chương 4 | D/Week 4_ System RequirementSE10_IS_chapter4.pdf
---
## Một từ, hai mức chi tiết
Cùng gọi là “yêu cầu”, nhưng lúc **đấu thầu** thì cần viết trừu tượng (để nhiều nhà thầu đề xuất cách làm khác nhau), lúc **ký hợp đồng** thì cần chính xác (để biết phải làm gì).
:::lab graph Một yêu cầu người dùng nở ra thành năm yêu cầu hệ thống (hệ thống Mentcare)
size 760 290
trace on
n u 20 110 190 70 sec | 1. Tạo báo cáo chi phí\nthuốc hằng tháng của\nmỗi phòng khám | Yêu cầu người dùng: một câu, khách hàng đọc hiểu ngay.
n a 330 5 400 46 box | 1.1 Chạy vào ngày làm việc cuối tháng | Trả lời “khi nào”.
n b 330 62 400 46 box | 1.2 In được sau 17:30 ngày đó | Trả lời “lúc mấy giờ”.
n c 330 119 400 46 box | 1.3 Mỗi phòng khám một báo cáo:\ntên thuốc, số đơn, số liều, tổng tiền | Trả lời “gồm những gì”.
n d 330 176 400 46 box | 1.4 Tách riêng theo đơn vị liều (10 mg, 20 mg) | Trường hợp đặc biệt mà người dùng ít khi nghĩ tới.
n e 330 233 400 46 box | 1.5 Chỉ người có trong danh sách quản lý được xem | Kéo theo yêu cầu bảo mật.
e u>a via=300,28
e u>b via=300,85
e u>c
e u>d via=300,199
e u>e via=300,256
:::
| | Yêu cầu người dùng | Yêu cầu hệ thống |
| Viết bằng | Ngôn ngữ tự nhiên + biểu đồ | Tài liệu có cấu trúc, chi tiết |
| Viết cho | Quản lý bên khách, người dùng cuối, kỹ sư bên khách, quản lý nhà thầu, kiến trúc sư | Người dùng cuối, kỹ sư bên khách, kiến trúc sư, lập trình viên |
| Vai trò | Nói hệ thống làm gì cho họ | Định nghĩa chính xác cái cần cài đặt; có thể là phần của hợp đồng |

## Stakeholder: không chỉ là người bấm nút
**Stakeholder** là người hoặc tổ chức bị hệ thống ảnh hưởng và có quyền lợi chính đáng. Bốn loại: người dùng cuối, người quản lý hệ thống, chủ sở hữu, bên ngoài.
:::lab cards Hệ thống ATM: họ quan tâm điều gì?
Khách rút tiền | Nhanh, đúng tiền, không mất thẻ.
Ngân hàng khác | Giao dịch liên ngân hàng đúng chuẩn.
Quản trị cơ sở dữ liệu | Tích hợp với CSDL ngân hàng.
Phòng marketing | Muốn hiện quảng cáo trên màn hình ATM. Dễ **xung đột** với khách muốn rút nhanh.
Bên điều phối ngân hàng quốc gia | Tuân thủ quy định chung. Không bao giờ chạm vào máy nhưng có quyền chặn cả dự án.
Quản lý an ninh | Chống gian lận; muốn thêm bước xác thực, có thể làm chậm thao tác.
:::
! Bỏ sót một stakeholder thường không lộ ra ở buổi họp, mà lộ ra lúc nghiệm thu: “Sao không ai hỏi phòng kiểm toán?”
???
Q: Phân biệt yêu cầu người dùng và yêu cầu hệ thống, cho ví dụ.
A: Người dùng: phát biểu mức cao bằng ngôn ngữ tự nhiên cho khách hàng (“tạo báo cáo chi phí thuốc hằng tháng”). Hệ thống: mô tả chi tiết, chính xác cái cần cài đặt (“ngày làm việc cuối tháng, sau 17:30, mỗi phòng khám một báo cáo…”).
Q: Vì sao người không dùng hệ thống vẫn có thể là stakeholder?
A: Vì họ bị ảnh hưởng hoặc có quyền ràng buộc hệ thống: bệnh nhân trong Mentcare, cơ quan quản lý ngân hàng.

@@ id: fr-nfr
sec: req
title: Chức năng, phi chức năng, miền ứng dụng
week: T5
short: Phân biệt ba loại yêu cầu, cây NFR và cách biến “nhanh, dễ dùng” thành thứ đo được.
tags: functional non-functional domain requirements NFR metric usability
src: 04 – Yêu cầu phần mềm | S/04- RequirementEngineering.pdf | 12
src: Quản lý yêu cầu (pptx năm nay) | S/Quan ly yeu cau.pptx
---
## Ba loại
- **Chức năng (FR)**: hệ thống **làm gì**, phản ứng thế nào với đầu vào; đôi khi cả *không được làm gì*.
- **Phi chức năng (NFR)**: ràng buộc về **mức độ, cách thức**: thời gian, chuẩn, quy trình. Thường áp cho toàn hệ thống.
- **Miền ứng dụng (domain)**: đến từ lĩnh vực hoạt động. Ví dụ y tế phải dùng mã bệnh ICD-10.
:::lab sort FR, NFR hay domain?
F: Chức năng
N: Phi chức năng
D: Miền
- Người dùng tìm được lịch hẹn của mọi phòng khám | F | Dịch vụ hệ thống cung cấp.
- Hồ sơ bệnh nhân hiển thị trong 2 giây ở 95% lần truy cập | N | Hiệu năng: mức độ.
- Khoảng cách dừng của tàu tính theo trọng lượng, độ dốc, độ bám | D | Kiến thức ngành đường sắt.
- Mỗi ngày tự tạo danh sách bệnh nhân có hẹn | F | Hành vi cụ thể.
- Phân loại bệnh theo mã ICD-10 | D | Chuẩn của ngành y.
- Hệ thống phải phát triển bằng Java | N | Ràng buộc của tổ chức về cách phát triển.
- Lưu dữ liệu thuế tối thiểu 10 năm theo Luật Kế toán | D | Slide năm nay xếp vào miền kế toán. (Cũng có thể lập luận là NFR pháp lý: hãy ghi rõ lý do khi làm bài.)
:::
## Cây yêu cầu phi chức năng
:::lab graph Bấm vào nhánh để xem ví dụ Mentcare
size 800 310
n r 320 5 160 36 sec | NFR | Ba nguồn gốc khác nhau.
n p 60 75 160 36 top | Sản phẩm | Thuộc tính của chính phần mềm.
n o 320 75 160 36 top | Tổ chức | Chính sách, thủ tục của tổ chức khách hoặc bên phát triển.
n x 600 75 160 36 top | Bên ngoài | Từ ngoài hệ thống và quy trình phát triển.
n p1 5 140 125 34 box | Hiệu quả | Tốc độ, bộ nhớ. “Hiển thị hồ sơ ≤ 2 giây trong 95% lần truy cập.”
n p2 5 182 125 34 box | Tin cậy | “Khôi phục trong 60 giây sau lỗi.” Ngừng hoạt động không quá 5 giây mỗi ngày làm việc.
n p3 140 140 125 34 box | Khả dụng | “Làm được 80% tác vụ cơ bản sau 1 giờ đào tạo.”
n p4 140 182 125 34 box | Bảo mật | “Chỉ người được xác thực mới truy cập dữ liệu nhạy cảm.”
n o1 325 140 150 34 box | Phát triển | “Viết bằng Java, quản lý mã bằng GitLab, build bằng Jenkins.”
n o2 325 182 150 34 box | Vận hành | “Sao lưu tự động 23:00 hằng đêm, giữ 7 ngày.”
n o3 325 224 150 34 box | Môi trường | “Máy chủ chạy RHEL 8.x.”
n x1 605 140 150 34 box | Quy định | “Bệnh nhân yêu cầu xóa hoặc xuất dữ liệu (GDPR/HIPAA).”
n x2 605 182 150 34 box | Đạo đức | “Dữ liệu nghiên cứu phải ẩn danh hoàn toàn.”
n x3 605 224 150 34 box | Pháp luật | “Ghi log mọi truy cập để kiểm toán; báo cáo đúng quy định thuế.”
e r>p
e r>o
e r>x
e p>p1
e p>p3
e o>o1
e x>x1
:::
> **NFR có thể quan trọng hơn FR.** Thiếu một chức năng thì người dùng tìm cách khác. Máy bay không đạt yêu cầu an toàn thì không ai cho bay.

## NFR đẻ ra FR, và ảnh hưởng kiến trúc
“Chỉ người được xác thực mới xem dữ liệu nhạy cảm” (NFR) sinh ra: chức năng đăng nhập, phân quyền, đổi mật khẩu sau 90 ngày (FR). “Upload phản hồi dưới 2 giây” sinh ra: giới hạn kích thước tệp 10 MB.
! Slide năm nay ghi “ẩn danh theo chuẩn mã hóa SHA-256”. Lưu ý: SHA-256 là hàm **băm**, không phải mã hóa, và băm số CMND hay số điện thoại vẫn dò ngược được. Ẩn danh thật cần xóa hoặc tổng quát hóa thông tin định danh.

## Biến mơ hồ thành đo được
| Thuộc tính | Đo bằng |
| Tốc độ | Giao dịch/giây, thời gian đáp ứng, thời gian làm mới màn hình |
| Kích thước | Megabyte, số chip ROM |
| Dễ dùng | Thời gian đào tạo, số màn hình trợ giúp |
| Tin cậy | Thời gian trung bình đến lúc hỏng, tỉ lệ lỗi, độ sẵn sàng |
| Mạnh mẽ | Thời gian khởi động lại, % sự kiện gây lỗi, xác suất hỏng dữ liệu |
| Khả chuyển | % câu lệnh phụ thuộc nền tảng, số hệ thống đích |
:::lab cards Tự sửa câu mơ hồ rồi lật thẻ
“Hệ thống phải phản hồi nhanh khi tìm kiếm.” | Với 1 triệu bản ghi và 500 người dùng đồng thời, 95% lượt tìm kiếm trả kết quả đầu tiên trong **2 giây**.
“Mật khẩu phải đủ mạnh.” | Mật khẩu có **ít nhất 12 ký tự** và không nằm trong danh sách mật khẩu đã lộ.
“Giao diện trực quan, dễ dùng.” | Sau **15 phút** hướng dẫn, 90% người dùng thử đặt được đơn hàng trong **3 phút** không cần trợ giúp.
“Hiển thị báo cáo doanh thu gần đây.” | Mặc định hiển thị doanh thu **30 ngày gần nhất**, gộp theo ngày, chọn được khoảng khác.
“Xuất ra nhiều định dạng phổ biến.” | Xuất được **PDF, XLSX và CSV**.
:::
???
Q: Vì sao NFR thường ảnh hưởng đến kiến trúc?
A: Vì chúng áp cho toàn hệ thống: ví dụ hiệu năng đòi hỏi giảm giao tiếp giữa các component, bảo mật đòi hỏi phân tầng.
Q: Ba nhóm lớn của NFR?
A: Yêu cầu sản phẩm, yêu cầu tổ chức, yêu cầu bên ngoài.
Q: Viết lại “hệ thống phải tin cậy” cho kiểm thử được.
A: Ví dụ: “Độ sẵn sàng 99,9% trong giờ 8:00–22:00; sau sự cố, hệ thống khôi phục trong 60 giây và không mất giao dịch đã xác nhận.”

@@ id: dac-ta
sec: req
title: Đặc tả yêu cầu
week: T5
short: Năm cách viết yêu cầu, bơm insulin theo form và bảng, và nghệ thuật tránh nhập nhằng.
tags: specification natural language structured form table insulin user story ambiguity
src: 04 – Yêu cầu phần mềm | S/04- RequirementEngineering.pdf | 26
src: Quản lý yêu cầu (pptx năm nay) | S/Quan ly yeu cau.pptx | 3
---
## Năm cách viết
| Cách | Mạnh | Yếu |
| Ngôn ngữ tự nhiên | Ai cũng đọc được | Dễ nhập nhằng |
| Tự nhiên **có cấu trúc** (form, user story) | Đều, đủ mục | Cứng nhắc với hệ thống doanh nghiệp |
| Ngôn ngữ mô tả thiết kế | Gần mã | Ít dùng |
| Ký hiệu đồ họa (UML) | Thấy quan hệ, luồng | Cần học ký hiệu |
| Đặc tả toán học | Không nhập nhằng | Khách không đọc được |

## Nhập nhằng nguy hiểm thế nào
Yêu cầu: *“Người dùng tìm kiếm được danh sách lịch hẹn trong tất cả phòng khám.”*
::::tabs Hai người đọc, hai hệ thống
== Người dùng hiểu
Gõ tên bệnh nhân **một lần**, hệ thống tìm trong mọi phòng khám.
== Lập trình viên hiểu
Người dùng **chọn một phòng khám**, rồi tìm trong đó. Muốn tìm hết thì lặp lại từng phòng khám.
== Hậu quả
Cả hai đều “đúng” với câu chữ. Khác biệt chỉ lộ khi nghiệm thu. Viết lại: *“Người dùng nhập tên bệnh nhân; hệ thống liệt kê mọi lịch hẹn của người đó ở tất cả phòng khám, không cần chọn phòng khám.”*
::::
## Quy tắc viết
- Một định dạng chuẩn cho mọi yêu cầu.
- **“phải/sẽ”** cho bắt buộc, **“nên”** cho mong muốn.
- Đánh dấu phần quan trọng; tránh biệt ngữ.
- Giải thích **vì sao** cần yêu cầu đó. Người đọc sau này sẽ biết khi nào nó hết đúng.

## Đặc tả bằng form
| Mục | Bơm insulin: tính liều khi đường huyết an toàn |
| Chức năng | Tính liều insulin khi mức đo trong vùng an toàn 3–7 |
| Đầu vào | r2 (hiện tại), r1, r0 (hai lần trước) |
| Nguồn | r2 từ cảm biến; còn lại từ bộ nhớ |
| Đầu ra / Đích | CompDose → vòng điều khiển chính |
| Hành động | Xem bảng bên dưới |
| Điều kiện trước | Bình chứa còn ít nhất một liều đơn tối đa |
| Điều kiện sau | r0 ← r1, r1 ← r2 |
| Hiệu ứng phụ | Không |

## Đặc tả bằng bảng
Khi có nhiều nhánh, bảng rõ hơn hẳn văn xuôi. Kéo thanh để thấy dòng nào được chọn:
:::lab insulin Máy tính liều insulin
:::
Thử đặt r0 = 4, r1 = 5, r2 = 5,5: đường huyết vẫn tăng nhưng liều bằng 0. Vì sao? Đó chính là điều đọc văn xuôi rất dễ bỏ sót.

## User story
> **As a** [vai trò], **I can** [hành động] **so that** [lợi ích].
“Là nhân viên thu ngân, tôi muốn quét mã QR để thanh toán, **để** rút ngắn thời gian chờ tại quầy.” Vế “để” quan trọng nhất: nó cho phép nhóm đề xuất cách khác tốt hơn.
???
Q: Nêu nhược điểm của ngôn ngữ tự nhiên và hai cách khắc phục.
A: Nhập nhằng, lẫn lộn nhiều yêu cầu trong một câu. Khắc phục: dùng form chuẩn, bảng, biểu đồ; quy ước phải/nên; thuật ngữ thống nhất trong bảng chú giải.
Q: Với r0 = 4, r1 = 5, r2 = 6 (tăng đều), CompDose là bao nhiêu?
A: (6 − 5) ≥ (5 − 4) nên tính round(1/4) = 0 → dùng MinimumDose.

@@ id: thu-thap
sec: req
title: Thu thập và phân tích yêu cầu
week: T6
short: Quy trình xoắn ốc, vì sao khách không nói được mình cần gì, phỏng vấn, quan sát, story, scenario.
tags: elicitation interview ethnography JAD scenario story discovery
src: 04 – Yêu cầu phần mềm | S/04- RequirementEngineering.pdf | 37
src: Quản lý yêu cầu (pptx năm nay) | S/Quan ly yeu cau.pptx | 9
---
## Kỹ thuật yêu cầu là vòng xoắn
Năm hoạt động đan xen: nghiên cứu khả thi, thu thập, phân tích, thẩm định, quản trị. Mỗi vòng yêu cầu chi tiết hơn: nghiệp vụ → người dùng → hệ thống.
**Nghiên cứu khả thi** hỏi ba câu: có phục vụ mục tiêu tổ chức? làm được với công nghệ và ngân sách hiện có? tích hợp được với hệ thống khác?

## Vòng thu thập
:::lab graph Bốn bước lặp lại
size 640 270
n a 30 20 220 66 sec | 1. Nhận diện yêu cầu | Tương tác với stakeholder; đọc tài liệu; xem hệ thống tương tự. Yêu cầu miền cũng tìm ở đây.
n b 390 20 220 66 top | 2. Phân loại, tổ chức | Gom yêu cầu liên quan thành cụm.
n c 390 180 220 66 top | 3. Ưu tiên, thương lượng | Giải quyết **xung đột** giữa các stakeholder.
n d 30 180 220 66 top | 4. Đặc tả | Viết ra và đi vòng tiếp theo.
e a>b
e b>c
e c>d
e d>a | vòng sau
s a | Hỏi, quan sát, đọc.
s b a>b | Gom nhóm.
s c b>c | Thương lượng.
s d c>d | Viết lại.
s a d>a | Viết ra mới thấy thiếu: hỏi tiếp.
:::
## Năm lý do việc này khó
1. Stakeholder không biết mình thật sự cần gì.
2. Họ nói bằng thuật ngữ riêng.
3. Các stakeholder mâu thuẫn nhau.
4. Yếu tố chính trị trong tổ chức.
5. Yêu cầu thay đổi ngay khi đang phân tích.
## Chọn kỹ thuật
:::lab choose Tình huống nào, kỹ thuật nào?
? Kế toán trưởng nói “quy trình thì cứ như bình thường thôi”, không giải thích thêm được.
- Gửi bảng câu hỏi | Không giúp gì với kiến thức ngầm.
+ Quan sát trực tiếp họ làm việc (ethnography) | Đúng: có những bước quen tay đến mức họ không nghĩ là cần kể.
? Cần biết thói quen của 5.000 sinh viên.
+ Khảo sát bằng bảng câu hỏi, rồi phỏng vấn sâu vài người | Rộng trước, sâu sau.
- Phỏng vấn mở từng người | Không đủ thời gian.
? Ba phòng ban cãi nhau về một quy trình.
+ JAD: họp tất cả trong một phiên có người điều phối | Xung đột được giải quyết tại chỗ thay vì qua người trung gian.
- Hỏi riêng từng phòng rồi tự quyết | Bạn sẽ thành người bị trách.
? Khách không hình dung được màn hình sẽ ra sao.
+ Làm bản mẫu (prototype) | Dễ góp ý vào thứ nhìn thấy hơn là vào văn bản.
- Viết SRS kỹ hơn | Chữ nhiều hơn không giúp hình dung.
:::
**Phỏng vấn đóng** theo danh sách câu hỏi có sẵn; **phỏng vấn mở** để khám phá. Thực tế trộn cả hai. Phỏng vấn tốt cho bức tranh chung, **kém** cho yêu cầu miền. **Ethnography** tốt để hiểu cách làm hiện tại, kém để nghĩ ra thứ hoàn toàn mới.

## Từ story đến scenario
Story kể chuyện; **scenario** là story có cấu trúc, đủ năm mục: tình huống ban đầu, luồng thường, chỗ có thể trục trặc, hoạt động đồng thời, trạng thái kết thúc.
:::seq Scenario: thanh toán bằng QR
Thu ngân | Máy POS | Cổng MoMo | Khách
# Ban đầu: khách đã chọn hàng, POS ở trạng thái “Chờ thanh toán”
Thu ngân -> Máy POS: chọn “Ví MoMo”
Máy POS -> Cổng MoMo: yêu cầu mã QR
Cổng MoMo --> Máy POS: mã QR
Máy POS -> Khách: hiện QR ở màn hình phụ
Khách -> Cổng MoMo: quét và xác nhận
Cổng MoMo --> Máy POS: thành công (≤ 3 giây)
Máy POS -> Thu ngân: in hóa đơn, trạng thái “Đã thanh toán”
# Trục trặc 1: 60 giây không quét → “Giao dịch hết hạn”, cho tạo lại mã hoặc trả tiền mặt
# Trục trặc 2: mất Internet → cảnh báo, gợi ý chuyển sang tiền mặt
:::
> Phần “trục trặc” là nơi giá trị nhất của scenario. Luồng thường ai cũng nghĩ ra; câu “khách trả tiền rồi mà mất mạng trước khi POS nhận được thì sao?” mới lộ ra yêu cầu còn thiếu.
???
Q: Kể ba khó khăn khi thu thập yêu cầu.
A: Stakeholder không biết rõ nhu cầu; dùng thuật ngữ riêng; mâu thuẫn giữa các bên; yếu tố chính trị; yêu cầu thay đổi trong lúc phân tích.
Q: Vì sao phỏng vấn không tốt để tìm yêu cầu miền?
A: Kỹ sư không hiểu thuật ngữ chuyên ngành; còn chuyên gia thấy kiến thức đó quá hiển nhiên nên không nhắc tới.
Q: Một scenario gồm những mục nào?
A: Tình huống ban đầu; luồng sự kiện thông thường; các trục trặc có thể xảy ra; hoạt động đồng thời; trạng thái khi kết thúc.

@@ id: tham-dinh-yc
sec: req
title: Thẩm định và quản trị yêu cầu
week: T6
short: Năm tiêu chí, ba kỹ thuật, bốn câu hỏi khi duyệt, lần dấu vết và quy trình thay đổi.
tags: validation review traceability change management verifiability
src: 04 – Yêu cầu phần mềm | S/04- RequirementEngineering.pdf | 56
---
## Vì sao phải làm trước khi thiết kế
Slide 57: sửa một lỗi yêu cầu sau khi bàn giao có thể đắt gấp **100 lần** sửa một lỗi cài đặt, vì phải sửa lại cả thiết kế, mã, test, tài liệu, và đào tạo lại người dùng.
## Năm tiêu chí kiểm tra
:::lab sort Yêu cầu này hỏng ở tiêu chí nào?
V: Hợp lệ
C: Nhất quán
P: Đầy đủ
R: Thực tế
K: Kiểm định được
- Mục 3.1: “khách không cần đăng nhập để mua”. Mục 5.4: “mọi đơn hàng gắn với một tài khoản”. | C | Hai yêu cầu xung đột.
- “Hệ thống thân thiện với người dùng.” | K | Không có cách nào viết test.
- “Dịch mọi ngôn ngữ chính xác 100%, thời gian thực, ngân sách 50 triệu.” | R | Không làm được với công nghệ và tiền đó.
- Có đặt hàng, có thanh toán, không ai nhắc tới hủy đơn. | P | Thiếu chức năng.
- Làm rất kỹ module in hóa đơn giấy, trong khi khách chỉ dùng hóa đơn điện tử. | V | Không phục vụ nhu cầu thật.
:::
## Ba kỹ thuật
- **Duyệt (review)**: cả hai bên ngồi phân tích có hệ thống.
- **Prototype**: cho khách dùng thử mô hình chạy được.
- **Sinh test case**: viết test cho từng yêu cầu. Không viết được test nghĩa là yêu cầu có vấn đề.
Bốn câu hỏi khi duyệt: **kiểm định được** không? **dễ hiểu** không? **lần được nguồn gốc** không? **thích ứng** được (đổi mà không kéo theo cái khác) không?

## Vì sao yêu cầu thay đổi?
Môi trường kinh doanh, kỹ thuật, luật đổi; người trả tiền khác người dùng; nhiều nhóm người dùng có ưu tiên khác nhau. Vì vậy cần **quản trị yêu cầu**: mã định danh cho từng yêu cầu, quy trình thay đổi, chính sách lần dấu vết, công cụ.
:::lab graph Lần dấu vết: đổi một yêu cầu thì đụng tới đâu?
size 780 290
trace on
n l 5 110 120 50 sec | Luật thuế mới | Nguồn thay đổi: VAT đổi mức.
n r1 175 30 130 50 top | R1 Tính tiền đơn | Yêu cầu: tổng tiền gồm VAT.
n r2 175 110 130 50 top | R2 In hóa đơn | Yêu cầu: hóa đơn tách dòng VAT.
n r3 175 200 130 50 top | R3 Tìm sách | Không liên quan tới thuế.
n d1 355 60 130 50 box | TaxService | Thiết kế: gom cách tính thuế vào một chỗ nên ảnh hưởng hẹp.
n d2 355 130 130 50 box | InvoiceView | Màn hình hóa đơn.
n d3 355 210 130 50 box | SearchIndex | Chỉ mục tìm kiếm.
n t1 540 20 110 44 box | test_tax | Phải cập nhật giá trị mong đợi.
n t2 540 90 110 44 box | test_total | Chạy lại.
n t3 540 150 110 44 box | test_invoice | Chạy lại.
n t4 540 212 110 44 box | test_search | Không cần đụng.
e l>r1
e l>r2
e r1>d1
e r2>d1
e r2>d2
e r3>d3
e d1>t1
e d1>t2
e d2>t3
e d3>t4
:::
## Quy trình đổi yêu cầu
~ Phân tích vấn đề, đặc tả thay đổi > Phân tích thay đổi và chi phí > Cài đặt thay đổi
1. Yêu cầu thay đổi có hợp lệ không? Phản hồi lại người đề xuất.
2. Dùng dấu vết để đánh giá ảnh hưởng, tính chi phí, **quyết định có làm không**.
3. Sửa tài liệu yêu cầu, rồi thiết kế và mã.
! Cám dỗ lớn nhất là sửa mã trước, “tài liệu cập nhật sau”. Hầu như không ai quay lại cập nhật, và tài liệu hết đáng tin.
???
Q: Năm tiêu chí kiểm tra yêu cầu?
A: Hợp lệ, nhất quán, đầy đủ, thực tế, kiểm định được.
Q: Lần dấu vết (traceability) giúp gì khi có yêu cầu thay đổi?
A: Cho biết yêu cầu đến từ đâu, thành phần thiết kế và test nào phụ thuộc vào nó, từ đó ước lượng tác động và chi phí trước khi quyết định.

@@ id: srs
sec: req
title: Tài liệu yêu cầu (SRS)
week: T6
short: Cấu trúc một SRS, ai đọc phần nào, và cách đi từ URS đến SRS qua ví dụ nhà sách.
tags: SRS URS IEEE 830 tài liệu bookstore
src: 04 – Yêu cầu phần mềm | S/04- RequirementEngineering.pdf | 67
src: Mẫu URS (nhà sách ABC) | D/User Requirements Specification Sample.docx
src: Mẫu SRS (nhà sách ABC) | D/System Requirement Specification Sample.docx
src: Template SRS của IEEE | D/srs_template-ieee.doc
---
## SRS là gì, và không là gì
Phát biểu **chính thức** về những gì người phát triển phải làm, gồm yêu cầu người dùng và yêu cầu hệ thống. Nó **không phải tài liệu thiết kế**: nói hệ thống làm **cái gì (WHAT)**, không nói **như thế nào (HOW)**.
Mức chi tiết tùy dự án: hệ thống an toàn hoặc thuê ngoài thì phải rất kỹ; nhóm Agile cùng phòng thì backlog các user story có thể đủ.
:::lab sort WHAT hay HOW?
W: Nên có trong SRS
H: Để dành cho thiết kế
- Hệ thống phải cho tìm sách theo tên, tác giả, ISBN | W | Hành vi người dùng thấy được.
- Dùng bảng băm để cache kết quả tìm kiếm | H | Cách thực hiện.
- 95% lượt tìm trả kết quả trong 2 giây | W | Ràng buộc đo được, không ép cách làm.
- Lớp BookController gọi BookService | H | Cấu trúc bên trong.
- Phải lưu dữ liệu trên máy chủ đặt tại Việt Nam | W | Nghe như thiết kế, nhưng nếu do luật quy định thì là yêu cầu bên ngoài.
:::
## Cấu trúc
| Chương | Nội dung | Ai cần nhất |
| Preface | Đối tượng đọc, lịch sử phiên bản | Mọi người |
| Introduction | Vì sao cần hệ thống | Quản lý |
| Glossary | Thuật ngữ | Người mới |
| User requirements definition | Dịch vụ, NFR ở mức khách đọc được | Khách hàng |
| System architecture | Tổng quan kiến trúc mức cao | Kiến trúc sư |
| System requirements specification | FR, NFR chi tiết | Lập trình viên, tester |
| System models | Biểu đồ quan hệ | Kỹ sư |
| System evolution | Giả định nền tảng, thay đổi dự kiến | Người bảo trì |
| Appendices, Index | Phần cứng, CSDL, chỉ mục | Tra cứu |

## Từ URS đến SRS: nhà sách ABC
~ Vấn đề nghiệp vụ > Yêu cầu người dùng (URS) > Yêu cầu hệ thống (SRS) > Test
Bộ mẫu trong thư mục tài liệu là cùng một nhà sách viết ở hai mức. Cách học: mở song song hai file, chọn **một** nhu cầu trong URS rồi tìm nó đã nở thành những mục nào trong SRS. Ví dụ tự soạn theo kiểu đó:
::::tabs Một nhu cầu qua bốn mức
== Vấn đề
Khách gọi điện hỏi “còn cuốn X không”, nhân viên phải chạy ra kệ tìm.
== URS
UR-05: Khách hàng có thể tra cứu sách còn hàng mà không cần gọi cho cửa hàng.
== SRS
- SR-05.1: Hệ thống phải cho tìm theo tên, tác giả hoặc ISBN, không phân biệt dấu.
- SR-05.2: Mỗi kết quả phải hiện số lượng tồn; tồn bằng 0 thì hiện “Hết hàng”.
- SR-05.3: Số tồn phải trễ không quá 5 phút so với kho.
- SR-05.4: 95% lượt tìm trả kết quả trong 2 giây.
== Test
TC-05.2: đặt tồn kho của ISBN A bằng 0 → tìm A → mong đợi nhãn “Hết hàng” và nút mua bị khóa.
::::
> Nếu một dòng SRS không truy ngược về UR nào, hãy hỏi vì sao nó ở đó. Nếu một UR không có dòng SRS nào, bạn đang thiếu.
???
Q: SRS có nên chứa thiết kế không?
A: Về nguyên tắc không: nói WHAT, không nói HOW. Ngoại lệ là các ràng buộc thiết kế thật sự do khách hoặc bên ngoài áp đặt (tương thích hệ thống cũ, chuẩn, luật).
Q: Vì sao cần chương “System evolution”?
A: Ghi lại giả định và thay đổi dự kiến để người thiết kế tránh quyết định chặn đường mở rộng về sau.
