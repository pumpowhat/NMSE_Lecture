@@ id: quy-trinh
sec: process
title: Quy trình phần mềm là gì?
week: T2
short: Hoạt động, sản phẩm, vai trò, điều kiện trước/sau; và trục “hoạch định sẵn – linh hoạt”.
tags: software process plan-driven agile vai trò precondition
src: 02 – Quy trình | S/02- Process.pdf | 4
src: Quy trình phần mềm (pptx năm nay) | S/Quy trinh phan mem.pptx
src: Sommerville, chương 2 | D/Week2_SE10_IS_chapter2.pdf
---
## Quy trình và mô hình quy trình
- **Quy trình phần mềm** (software process): tập có cấu trúc các hoạt động cần thiết để tạo ra một hệ thống phần mềm.
- **Mô hình quy trình** (process model): biểu diễn *trừu tượng* của quy trình từ một góc nhìn. Giống bản đồ so với con đường thật.

Mô tả một quy trình tử tế phải nói đủ:
| Thành phần | Trả lời câu hỏi | Ví dụ với “thiết kế kiến trúc” |
| Hoạt động | Làm gì, thứ tự nào | Phân rã hệ thống thành module |
| Sản phẩm | Ra cái gì | Mô hình kiến trúc |
| Vai trò | Ai chịu trách nhiệm | Kiến trúc sư phần mềm |
| Điều kiện trước / sau | Khi nào được bắt đầu / coi là xong | Trước: yêu cầu đã duyệt. Sau: mô hình đã được review |

## Ví dụ thật: quy trình triển khai phần mềm
Slide năm nay lấy sơ đồ swimlane này làm ví dụ. Mỗi “làn” là một **vai trò**, hình thoi là quyết định.
:::lab graph Từ commit tới production
size 780 330
n g1 5 5 770 70 group | Dev | 
n g2 5 85 770 70 group | CI | 
n g3 5 165 770 70 group | Test + CAB | 
n g4 5 245 770 78 group | Ops | 
n st 20 32 26 26 dot | | 
n co 90 25 100 38 top | Commit code | Vai trò: nhóm phát triển. Đầu vào: thay đổi mã đã xong.
n bu 90 108 100 38 box | Build | Hệ thống tích hợp liên tục biên dịch ứng dụng.
n q1 230 95 90 56 diamond | Build ổn? | Không ổn thì trả về cho dev sửa build.
n au 360 108 110 38 box | Test tự động | Chạy bộ test. Trượt thì dev sửa lỗi.
n fx 240 25 110 38 top | Sửa lỗi | Quay lại commit. Đây là vòng phản hồi nhanh nhất.
n ac 360 188 110 38 box | Test chấp nhận | Nhóm test kiểm thử theo tiêu chí của khách, trên môi trường staging.
n q2 510 173 100 60 diamond | Duyệt? | Change Approval Board quyết định cho lên production.
n de 500 270 120 40 box | Deploy | Nhóm vận hành đưa lên môi trường thật.
n mo 650 270 110 40 box | Giám sát | Phát hiện sự cố thì **rollback** về bản trước.
e st>co
e co>bu
e bu>q1
e q1>au | có
e q1>fx at=256,86 | không
e fx>co
e au>fx | trượt
e au>ac | đạt
e ac>q2
e q2>de | có
e de>mo
e q2>fx dash via=560,44 at=585,100 | không
s co st>co | Dev commit. Điều kiện trước: thay đổi đã hoàn thành.
s bu q1 co>bu bu>q1 | Máy build. Sản phẩm: gói cài đặt.
s fx q1>fx fx>co | Nhánh hỏng: quay lại sửa. Quy trình tốt làm nhánh này **ngắn và rẻ**.
s au ac q1>au au>ac | Test tự động rồi test chấp nhận.
s q2 de ac>q2 q2>de | Được duyệt thì triển khai.
s mo de>mo | Giám sát. Điều kiện sau: bản phát hành được xác nhận, hoặc đã rollback.
:::

## Hoạch định sẵn và linh hoạt
- **Plan-driven**: mọi hoạt động lên kế hoạch trước, đo tiến độ theo kế hoạch.
- **Agile**: kế hoạch hình thành dần, dễ đổi theo yêu cầu.
> Hầu hết quy trình thực tế pha trộn cả hai. “Không có quy trình phần mềm đúng hay sai”, chỉ có phù hợp hay không với dự án.
???
Q: Mô tả một quy trình cần những thành phần nào?
A: Các hoạt động và thứ tự, sản phẩm, vai trò, điều kiện trước và điều kiện sau.
Q: Phân biệt quy trình và mô hình quy trình.
A: Quy trình là tập hoạt động thật; mô hình là biểu diễn trừu tượng của nó từ một góc nhìn, bỏ bớt chi tiết.

@@ id: mo-hinh
sec: process
title: Ba mô hình: thác nước, dần dần, tái sử dụng
week: T2
short: Ưu, nhược và lúc nào dùng từng mô hình, kèm COTS và phát triển hình thức.
tags: waterfall incremental reuse COTS formal z notation b-method
src: 02 – Quy trình | S/02- Process.pdf | 7
src: Quy trình phần mềm (pptx năm nay) | S/Quy trinh phan mem.pptx
src: Sommerville, chương 2 | D/Week2_SE10_IS_chapter2.pdf | 3
---
## 1. Thác nước (waterfall)
~ Định nghĩa yêu cầu > Thiết kế hệ thống & phần mềm > Cài đặt & unit test > Tích hợp & system test > Vận hành & bảo trì
Các pha **tách rời**, xong pha này mới sang pha kia, mỗi pha ra tài liệu được duyệt.
- **Được**: rõ ràng, dễ theo dõi tiến độ; hợp hệ thống lớn làm ở nhiều nơi vì các nhóm phối hợp qua tài liệu.
- **Mất**: khó thích nghi thay đổi khi đã vào guồng; khách chỉ thấy sản phẩm ở cuối.
- **Dùng khi**: yêu cầu hiểu rõ và ít đổi; hệ thống nhúng, hệ thống an toàn tới hạn.
> Thực tế các pha có phản hồi ngược. Nhưng vì mỗi lần quay lại phải sửa và duyệt lại tài liệu, người ta có xu hướng “đóng băng” sớm, và đó mới là vấn đề.

**Biến thể: phát triển hình thức.** Đặc tả bằng toán (Z, VDM, B-Method) rồi biến đổi dần thành chương trình, nên chứng minh được mã khớp đặc tả. Rất tốn kém, dành cho hệ thống cần độ an toàn rất cao như metro tuyến 14 ở Paris.

## 2. Phát triển dần dần (incremental)
Đặc tả, phát triển, thẩm định **đan xen**, ra nhiều phiên bản: bản đầu → các bản trung gian → bản cuối.
- **Được**: chi phí đáp ứng thay đổi thấp hơn; dễ lấy phản hồi; giao sớm phần có giá trị.
- **Mất**: tiến trình khó “nhìn thấy” với quản lý; cấu trúc hệ thống **xuống cấp dần** nếu không refactor.

:::lab latefeedback Hiểu sai một yêu cầu thì bao lâu mới lộ?
:::

## 3. Theo hướng tái sử dụng
~ Đặc tả yêu cầu > Phân tích component > Điều chỉnh yêu cầu > Thiết kế với tái sử dụng > Phát triển & tích hợp > Thẩm định
Bước lạ nhất là **điều chỉnh yêu cầu**: thay vì bắt phần mềm theo mình 100%, ta sửa yêu cầu cho khớp thứ đang có. Ba loại component: web service; gói đối tượng trong framework (.NET, Java EE); hệ thống **COTS** (Commercial Off-The-Shelf) cấu hình lại để dùng.
::::tabs COTS: mua hay tự làm?
== Ưu điểm
- Chi phí ban đầu thấp, chia cho hàng nghìn khách hàng.
- Triển khai nhanh.
- Đã được nhiều người dùng kiểm chứng.
- Nhà cung cấp lo nâng cấp, vá lỗi; cộng đồng và tài liệu sẵn.
== Nhược điểm
- **Gap**: hiếm khi khớp 100% nghiệp vụ, phải đổi quy trình của mình.
- Tùy biến hạn chế; sửa sâu (MOTS) thì mất khả năng nâng cấp.
- Phụ thuộc nhà cung cấp về giá, lộ trình, sự sống còn.
- Tích hợp khó nếu API không đầy đủ.
- **TCO** (tổng chi phí sở hữu) có thể cao: license định kỳ, cấu hình, bảo trì.
== Cách quyết định
Hỏi ba câu: nghiệp vụ này có phải **lợi thế cạnh tranh** của mình không (có → nghiêng tự làm)? Khoảng gap có chấp nhận được không? TCO 5 năm so với tự phát triển là bao nhiêu?
::::

## So sánh nhanh
| | Thác nước | Dần dần | Tái sử dụng |
| Thứ tự hoạt động | Tuần tự | Đan xen | Quanh component có sẵn |
| Khách thấy sản phẩm | Cuối dự án | Từng phần | Khá sớm |
| Thay đổi yêu cầu | Đắt | Rẻ hơn | Bị giới hạn bởi component |
| Rủi ro riêng | Làm đúng thứ sai | Kiến trúc xuống cấp | Mất kiểm soát việc tiến hóa |
Hệ thống lớn thường **kết hợp**: phần lõi hiểu rõ làm theo kế hoạch, phần giao diện làm dần dần, phần phổ thông mua sẵn.
???
Q: Vì sao thác nước vẫn được dùng cho hệ thống lớn, nhiều địa điểm?
A: Vì là quy trình hoạch định sẵn, mỗi pha có tài liệu rõ ràng nên các nhóm ở xa phối hợp qua tài liệu và kế hoạch, quản lý dễ theo dõi.
Q: Vì sao phát triển dần dần làm cấu trúc hệ thống xuống cấp, và chống thế nào?
A: Mỗi phần mới được chắp thêm vào cấu trúc chưa tính tới nó. Chống bằng refactoring thường xuyên và có kiến trúc ổn định từ sớm.
Q: Bước nào của mô hình tái sử dụng không có trong thác nước?
A: Phân tích component và điều chỉnh yêu cầu cho khớp component có sẵn.

@@ id: hoat-dong
sec: process
title: Bốn hoạt động của quy trình
week: T2
short: Đi sâu vào đặc tả, thiết kế – cài đặt, thẩm định và cải tiến; mỗi hoạt động nhận gì, ra gì.
tags: requirements engineering V&V evolution feasibility design
src: 02 – Quy trình | S/02- Process.pdf | 20
---
:::lab graph Bản đồ vào – ra của bốn hoạt động
size 760 250
n a 20 95 130 56 sec | 1. Đặc tả | Nghiên cứu khả thi → thu thập, phân tích → đặc tả → thẩm định yêu cầu.
n b 215 95 130 56 sec | 2. Thiết kế\nvà cài đặt | Biến đặc tả thành hệ thống chạy được. Thiết kế và lập trình thường đan xen.
n c 410 95 130 56 sec | 3. Thẩm định | V&V: tuân theo đặc tả và thỏa mãn khách hàng.
n d 605 95 130 56 sec | 4. Cải tiến | Hệ thống có sẵn + yêu cầu mới → hệ thống mới.
n r 20 195 130 40 box | Tài liệu yêu cầu | Yêu cầu người dùng (tổng quát) và yêu cầu hệ thống (chi tiết).
n s 203 195 154 44 box | Kiến trúc, CSDL,\ngiao diện, component | Bốn đầu ra của thiết kế.
n t 410 195 130 40 box | Kết quả test | Kèm danh sách lỗi cần sửa.
e a>b
e b>c
e c>d
e a>r dash
e b>s dash
e c>t dash
e d>a bend=62 | yêu cầu mới
e c>b bend=38 | lỗi
s a r a>r | Đặc tả ra tài liệu yêu cầu.
s b s a>b b>s | Thiết kế nhận đặc tả, thông tin nền tảng, mô tả dữ liệu.
s c t b>c c>t c>b | Kiểm thử phát hiện lỗi thì quay lại sửa.
s d c>d d>a | Cải tiến khép vòng: phần mềm hiếm khi “xong”.
:::
## 1. Đặc tả (công nghệ yêu cầu)
~ Nghiên cứu khả thi > Thu thập & phân tích > Đặc tả > Thẩm định
Đây là hoạt động **then chốt**: sai ở đây thì thiết kế và cài đặt đều sai theo. Chi tiết ở [chặng Yêu cầu](#/t/yeu-cau).
## 2. Thiết kế và cài đặt
Bốn hoạt động thiết kế:
- **Kiến trúc**: cấu trúc tổng thể, component chính, quan hệ, phân tán.
- **Giao diện** (giữa các component): định nghĩa rõ để các nhóm làm song song.
- **Component**: từng phần hoạt động thế nào; tìm cái có sẵn trước khi tự viết.
- **CSDL**: cấu trúc dữ liệu và cách biểu diễn.
> “Interface design” ở đây là giao diện **giữa các component** (API), không phải giao diện người dùng.
## 3. Thẩm định
~ Component testing > System testing > Acceptance testing
- **Component**: từng phần, người viết tự kiểm.
- **Hệ thống**: ghép lại, tìm lỗi do tương tác ngoài dự kiến.
- **Khách hàng/chấp nhận**: dùng dữ liệu thật của khách, lộ ra yêu cầu còn thiếu.
Trong quy trình hoạch định sẵn, kế hoạch test được viết song song với đặc tả và thiết kế: đó là [V-model](#/t/release-user).
## 4. Cải tiến
Phần mềm linh hoạt nên thay đổi được. Ranh giới “phát triển” và “bảo trì” ngày càng mờ vì ba lý do: COTS và tái sử dụng thống trị; Agile vốn là phát hành sớm rồi cải tiến liên tục; làm mới từ đầu rủi ro và tốn kém hơn sửa cái đang có.
:::lab order Xếp quy trình kỹ thuật yêu cầu
Nghiên cứu khả thi | Rẻ và nhanh: có đáng làm, làm nổi không? Không thì dừng sớm.
Thu thập và phân tích yêu cầu | Phỏng vấn, quan sát, dựng prototype để hiểu nhu cầu.
Đặc tả yêu cầu | Viết thành tài liệu: yêu cầu người dùng và yêu cầu hệ thống.
Thẩm định yêu cầu | Kiểm tra tính thực tế, nhất quán, đầy đủ trước khi thiết kế.
:::
???
Q: Bốn đầu ra chính của pha thiết kế?
A: Kiến trúc hệ thống, đặc tả CSDL, đặc tả giao diện, đặc tả component.
Q: Vì sao ranh giới giữa phát triển và cải tiến ngày càng mờ?
A: Ít hệ thống được làm mới hoàn toàn: người ta tái sử dụng, cấu hình COTS, hoặc phát hành dần rồi cải tiến liên tục, nên “phát triển” và “bảo trì” là một dòng liên tục.

@@ id: thay-doi
sec: process
title: Thích nghi với thay đổi
week: T3
short: Tránh thay đổi bằng prototype, chịu đựng thay đổi bằng chuyển giao dần dần.
tags: prototype nguyên bản incremental delivery change avoidance tolerance rework
src: 02 – Quy trình | S/02- Process.pdf | 34
---
## Thay đổi là chắc chắn; câu hỏi là trả giá bao nhiêu
Chi phí của một thay đổi = **làm lại** (rework) cái đã làm + cài đặt cái mới. Có hai chiến lược giảm phần làm lại:
| | Tránh thay đổi (avoidance) | Chịu đựng thay đổi (tolerance) |
| Ý tưởng | Đoán trước, phát hiện sớm khi còn rẻ | Tổ chức quy trình sao cho đổi thì rẻ |
| Kỹ thuật | **Prototype** | **Chuyển giao dần dần** |
| Ví dụ | Cho khách bấm thử bản mẫu trước khi ký yêu cầu | Phần chưa làm thì đổi thoải mái |

## Prototype (nguyên bản)
Phiên bản đầu để trình diễn ý tưởng, thử phương án thiết kế, hiểu vấn đề. Dùng được ở ba nơi: **công nghệ yêu cầu** (thu thập, thẩm định), **thiết kế** (thử giải pháp, UI), **kiểm thử** (back-to-back: chạy cùng dữ liệu trên prototype và hệ thật rồi so kết quả).
~ Đặt mục tiêu > Chọn chức năng > Phát triển > Đánh giá
Cố tình **bỏ bớt**: tập trung phần chưa hiểu rõ; không xử lý lỗi đầy đủ; ưu tiên yêu cầu chức năng hơn phi chức năng.
! **Nên vứt prototype đi.** Bốn lý do: khó chỉnh để đạt yêu cầu phi chức năng; không có tài liệu; cấu trúc đã nát vì sửa nhanh; không đạt chuẩn chất lượng của tổ chức. Cái bẫy kinh điển là khách thấy nó chạy và nói “đẹp rồi, giao luôn đi”.

## Chuyển giao dần dần
:::lab graph Vòng lặp chuyển giao dần dần
size 760 230
n a 10 20 130 50 top | Phác yêu cầu | Chỉ ở mức tổng quan.
n b 160 20 130 50 top | Chia yêu cầu\nvào các phần | Ưu tiên cao nhất vào phần đầu.
n c 310 20 130 50 top | Thiết kế\nkiến trúc | Cần đủ vững cho cả các phần sau.
n d 460 20 130 50 box | Phát triển\nmột phần | Yêu cầu của phần **đang làm** bị khóa; phần sau vẫn đổi được.
n e 610 20 130 50 box | Thẩm định phần | Kiểm riêng phần này.
n f 610 150 130 50 box | Tích hợp | Ghép vào những phần trước.
n g 460 150 130 50 box | Thẩm định\nhệ thống | Kiểm cả hệ thống sau khi ghép.
n h 310 150 130 50 box | Triển khai | Người dùng thật dùng thật.
n z 120 150 130 50 sec | Hệ thống cuối | Khi không còn phần nào.
e a>b
e b>c
e c>d
e d>e
e e>f
e f>g
e g>h
e h>d | chưa xong
e h>z | xong
s a b c a>b b>c | Làm một lần ở đầu.
s d e f g h c>d d>e e>f f>g g>h | Một vòng cho mỗi phần.
s h d h>d | Còn phần nữa thì lặp lại. Phản hồi thực tế đi vào vòng sau.
s z h>z | Hết phần: có hệ thống hoàn chỉnh.
:::
**Lợi ích**: khách có giá trị sớm; phần đầu đóng vai prototype cho phần sau; rủi ro thất bại toàn dự án thấp; chức năng quan trọng nhất được kiểm thử **nhiều nhất** vì có mặt trong mọi lần tích hợp.

## Đừng lẫn hai khái niệm
- **Incremental development**: phát triển từng phần, *đại diện khách* đánh giá, chưa chắc đưa vào dùng.
- **Incremental delivery**: mỗi phần được **triển khai cho người dùng cuối**, đánh giá thực tế hơn. Khó khi thay hệ thống cũ, vì bản mới còn thiếu chức năng.
:::lab sort Tránh thay đổi hay chịu đựng thay đổi?
A: Tránh
T: Chịu đựng
- Dựng wireframe cho khách bấm thử trước khi chốt yêu cầu | A | Phát hiện hiểu sai sớm.
- Giao phần đặt hàng trước, phần khuyến mãi để sprint sau | T | Phần sau chưa làm nên đổi không tốn công làm lại.
- Refactor thường xuyên để mã dễ sửa | T | Không đoán thay đổi, chỉ làm cho việc đổi rẻ hơn.
- Dựng mô phỏng để thử tải trước khi chọn kiến trúc | A | Tránh phải đổi kiến trúc về sau.
:::
???
Q: Prototype nên bỏ bớt những gì?
A: Phần đã hiểu rõ, kiểm tra và khôi phục lỗi, các yêu cầu phi chức năng như độ tin cậy, bảo mật.
Q: Vì sao chức năng ưu tiên cao được kiểm thử nhiều nhất khi chuyển giao dần dần?
A: Chúng nằm ở phần đầu, và mỗi lần tích hợp phần mới, cả hệ thống lại được thẩm định, nên chúng được kiểm lặp lại nhiều lần.

@@ id: xoan-oc
sec: process
title: Mô hình xoắn ốc Boehm
week: T3
short: Quy trình lấy rủi ro làm trung tâm: mỗi vòng là một pha, vòng nào cũng đánh giá rủi ro.
tags: spiral risk-driven boehm sector
src: 02 – Quy trình | S/02- Process.pdf | 45
---
## Ý tưởng
Thác nước hỏi “bước tiếp theo là gì?”. Xoắn ốc hỏi **“điều gì có thể giết dự án này, và làm sao biết sớm nhất?”**. Quy trình là một đường xoắn: mỗi vòng là một pha, và pha nào thì **chọn theo nhu cầu**, không cố định.
:::lab spiral Đi hết bốn vòng
:::
## Bốn phần tư (sector)
1. **Thiết lập mục tiêu**: mục tiêu cụ thể, phương án, ràng buộc của pha.
2. **Đánh giá và giảm thiểu rủi ro**: phân tích rủi ro chính, làm việc để giảm (thường bằng prototype).
3. **Phát triển và thẩm định**: chọn mô hình phát triển phù hợp với rủi ro còn lại.
4. **Lập kế hoạch**: duyệt dự án, quyết định có đi vòng tiếp không.
> Xoắn ốc là “mô hình chứa mô hình”. Rủi ro lớn nhất là giao diện? Dùng prototype. Là an toàn? Dùng phát triển hình thức. Là tích hợp hệ thống con? Thác nước.

## Ưu và nhược
| Ưu | Nhược |
| Thực tế với hệ thống lớn | Không phải thuốc chữa bách bệnh |
| Hiểu và xử lý rủi ro ở từng mức tiến hóa | Khó thuyết phục khách rằng nó kiểm soát được |
| Dùng prototype ở bất cứ giai đoạn nào | Cần **chuyên gia** đánh giá rủi ro; bỏ sót rủi ro lớn là hỏng |
| Giảm rủi ro trước khi thành sự cố | Tốn chi phí quản lý, không đáng cho dự án nhỏ |
:::lab choose Rủi ro lớn nhất quyết định việc của vòng này
? Đội chưa từng dùng cơ sở dữ liệu X, mà hệ thống cần 5.000 giao dịch/giây. Vòng tới nên làm gì?
- Viết xong tài liệu yêu cầu đầy đủ rồi mới tính. | Rủi ro công nghệ vẫn nguyên, và sẽ lộ muộn hơn.
+ Dựng bản thử nhỏ, chạy benchmark với dữ liệu giả lập. | Đúng tinh thần xoắn ốc: dùng chi phí nhỏ để mua thông tin về rủi ro lớn nhất.
- Bắt đầu lập trình giao diện cho khách xem. | Giao diện không phải thứ đang đe dọa dự án này.
:::
???
Q: Điểm khác biệt quan trọng nhất của xoắn ốc so với các mô hình khác?
A: Rủi ro được xem xét tường minh ở mỗi vòng và quyết định hoạt động tiếp theo.
Q: Mỗi vòng lặp trong đường xoắn biểu diễn điều gì?
A: Một pha của quy trình (ví dụ khả thi, yêu cầu, thiết kế), được chọn theo nhu cầu chứ không cố định.

@@ id: rup
sec: process
title: Quy trình RUP
week: T3
short: Bốn pha theo thời gian, chín workflow theo hoạt động, sáu kinh nghiệm thực tiễn.
tags: rational unified process inception elaboration construction transition workflow
src: 02 – Quy trình | S/02- Process.pdf | 50
---
## Nhìn một quy trình từ ba góc
RUP (Rational Unified Process) sinh ra từ UML và Unified Process, kết hợp cả ba mô hình tổng quát. Điểm hay nhất: tách **pha** (khi nào) khỏi **workflow** (làm gì).
- **Góc động**: các pha theo thời gian.
- **Góc tĩnh**: các workflow (hoạt động).
- **Góc thực tiễn**: những kinh nghiệm nên theo.
:::lab rup Pha và workflow: bấm vào một vòng lặp
:::
> Đọc biểu đồ: trong thác nước, “yêu cầu” là một *pha* và kết thúc hẳn. Trong RUP, làm yêu cầu diễn ra ở **mọi pha**, chỉ đậm nhạt khác nhau. Pha của RUP gắn với mối quan tâm kinh doanh, không gắn với kỹ thuật.

## Bốn pha
| Pha | Mục tiêu | Câu hỏi để kết thúc |
| Inception | Business case | Có đáng làm không? |
| Elaboration | Hiểu bài toán, dựng kiến trúc, nhận diện rủi ro | Kiến trúc có đứng vững không? |
| Construction | Thiết kế, lập trình, kiểm thử | Có bản chạy được không? |
| Transition | Đưa vào môi trường thật | Người dùng dùng được không? |
**Hai kiểu lặp**: lặp *trong* một pha (kết quả tăng dần), và lặp *qua toàn bộ* bốn pha.

## Workflow tĩnh
Sáu workflow kỹ thuật: business modelling, requirements, analysis & design, implementation, testing, deployment. Ba workflow hỗ trợ: configuration & change management, project management, environment.

## Sáu kinh nghiệm thực tiễn
1. Phát triển theo vòng lặp, phần ưu tiên cao trước.
2. Quản lý yêu cầu: ghi rõ và theo dõi thay đổi.
3. Kiến trúc dựa trên component.
4. Mô hình hóa trực quan bằng UML.
5. Kiểm tra chất lượng.
6. Kiểm soát thay đổi.
???
Q: Pha trong RUP khác pha trong thác nước thế nào?
A: Pha thác nước trùng với hoạt động kỹ thuật (yêu cầu, thiết kế…). Pha RUP gắn với mục tiêu kinh doanh/thời gian, và mọi workflow đều có thể diễn ra trong mọi pha.
Q: Kiến trúc hệ thống được dựng chủ yếu ở pha nào?
A: Elaboration.

@@ id: ai-sdlc
sec: process
title: Quy trình có AI hỗ trợ
week: T3
short: SDLC truyền thống so với AI-augmented, sáu phương pháp phổ biến và chỗ con người phải giữ.
tags: ai-augmented prompt spec-to-code agentic tdd hallucination
src: Quy trình phần mềm (pptx năm nay) | S/Quy trinh phan mem.pptx
---
## Cái gì đổi, cái gì không
| Tiêu chí | Truyền thống | Có AI hỗ trợ |
| Trọng tâm công việc | Viết mã, tạo file thủ công | Mô tả ý định, duyệt logic, kiểm soát chất lượng |
| Prototype | Vài ngày đến vài tuần | Vài phút đến vài giờ |
| Nợ kỹ thuật | Tích tụ vì thiếu thời gian refactor | AI giúp refactor, viết tài liệu liên tục |
| Thách thức lớn nhất | Thiếu người, tiến độ chậm | Kiểm soát mã AI: ảo giác, bảo mật, bản quyền |
Cái **không** đổi: vẫn đủ bốn hoạt động đặc tả, phát triển, thẩm định, cải tiến. Phát triển rẻ đi nên trọng lượng dồn sang **đặc tả** và **thẩm định**.
! Slide nói AI giúp trả nợ kỹ thuật, còn [bài Crisis 2.0](#/t/khung-hoang-2) nói AI làm nợ tăng phi mã. Cả hai đều đúng: AI khuếch đại quy trình sẵn có. Nhóm có test và review thì trả nợ nhanh hơn, nhóm không có thì vay nhanh hơn.

## Sáu phương pháp
:::lab cards Gọi đúng tên phương pháp
Lập trình viên vẫn lái, AI gợi ý từng đoạn mã, giải thích, tìm lỗi | **AI-Assisted / AI-Augmented Development**
Điều khiển chủ yếu bằng câu lệnh ngôn ngữ tự nhiên, tinh chỉnh prompt đến khi ra kết quả | **Prompt-Driven Development**
Viết đặc tả thật rõ rồi để AI sinh mã từ đặc tả; đặc tả là nguồn sự thật | **Spec-to-Code**
AI tự lập kế hoạch, sửa nhiều file, chạy test, tự sửa lỗi; người giao việc và duyệt | **Agentic Software Engineering**
Viết (hoặc duyệt) test trước, AI viết mã cho đến khi test xanh | **Test-Driven AI Development**
Dùng AI sinh bản nháp đặc tả và prototype để làm rõ yêu cầu với khách | **AI-Driven Spec & Prototype Generation**
:::
## Một vòng làm việc an toàn
~ Viết tiêu chí chấp nhận > Viết test > AI cài đặt phần nhỏ > Chạy test > Người đọc và duyệt > Merge
Hai điểm con người không nên nhường: **quyết định đúng cần gì** (validation) và **chịu trách nhiệm khi merge**.
:::lab sort Giao cho AI được tới đâu?
A: AI làm, người duyệt nhanh
H: Người phải quyết
- Sinh dữ liệu test giả | A | Rủi ro thấp, dễ kiểm tra.
- Chọn giữa giao sớm thiếu tính năng hay trễ một tháng | H | Đánh đổi kinh doanh, phải có người chịu trách nhiệm.
- Viết docstring cho hàm đã có | A | Dễ kiểm bằng mắt.
- Chấp nhận rủi ro bảo mật còn lại trước khi phát hành | H | Trách nhiệm nghề nghiệp, không ủy quyền được.
- Đổi tên biến trên toàn dự án | A | Có test hồi quy bảo vệ.
- Xác nhận yêu cầu mơ hồ với khách | H | AI có thể đoán rất trôi chảy và sai.
:::
???
Q: Khi AI làm việc viết mã rẻ đi, hoạt động nào của quy trình trở nên quan trọng hơn?
A: Đặc tả (nói đúng cần gì) và thẩm định (kiểm tra thứ được sinh ra).
Q: Ba rủi ro của mã do AI sinh ra mà slide nêu?
A: Ảo giác (hallucination), bảo mật, bản quyền.

@@ id: chon-quy-trinh
sec: process
title: Bài tập: chọn quy trình phù hợp
week: T3
short: Sáu hệ thống trong bài tập tại lớp, cách lập luận và gợi ý trả lời.
tags: bài tập ABS kế toán e-banking robot lau nhà ASSN
src: 02 – Quy trình | S/02- Process.pdf | 61
---
## Khung lập luận
Đề chấm **lý do**, không chấm tên mô hình. Đi qua năm câu hỏi:
1. Yêu cầu **rõ và ổn định** đến đâu?
2. Hỏng thì hậu quả gì (tính mạng, tiền, khó chịu)?
3. Có hệ thống cũ hay component sẵn không?
4. Người dùng có thể tham gia, dùng thử sớm không?
5. Đội lớn hay nhỏ, tập trung hay phân tán, có bên duyệt không?
:::lab choose Năm hệ thống trong slide 61
? Hệ thống điều khiển phanh chống bó cứng (ABS) trên ô tô
+ Thác nước (hoạch định sẵn), có thể kèm phương pháp hình thức | An toàn tới hạn, yêu cầu ổn định, phải phân tích kỹ trước khi cài đặt, phần cứng phát triển song song, có bên chứng nhận. Khó sửa sau khi bán.
- Scrum, giao từng phần cho tài xế dùng thử | Không thể giao “một nửa cái phanh” cho người dùng thật.
- Mua COTS rồi cấu hình | Có thể dùng component có sẵn, nhưng tính an toàn vẫn phải được đặc tả và kiểm chứng toàn bộ.
? Hệ thống kế toán đại học thay cho hệ thống cũ
+ Hướng tái sử dụng (cấu hình ERP/COTS), quản lý theo kế hoạch | Nghiệp vụ kế toán phổ biến và theo luật; hệ thống cũ là nguồn yêu cầu; sản phẩm sẵn có nhiều. Thác nước cũng chấp nhận được nếu lập luận rằng yêu cầu đã rõ.
- Tự phát triển linh hoạt từ đầu | Tốn công làm lại thứ đã có, và khó phát hành từng phần khi đang thay hệ thống cũ.
- Xoắn ốc với nhiều prototype | Rủi ro ở đây không lớn tới mức đó.
? Hệ thống lập kế hoạch du lịch tương tác, giảm tác động môi trường
+ Phát triển dần dần / linh hoạt, có prototype giao diện | Yêu cầu chưa rõ, giao diện quyết định thành bại, cần phản hồi người dùng. Có thể tích hợp dịch vụ bản đồ, vé có sẵn.
- Thác nước | Không ai đặc tả đúng “dễ dùng” cho một ý tưởng mới ngay từ đầu.
- Phương pháp hình thức | Chi phí không tương xứng với hậu quả khi lỗi.
? E-banking trên di động dựa trên hệ thống web và ATM có sẵn
+ Kết hợp: tái sử dụng dịch vụ lõi, giao diện di động làm dần dần, bảo mật theo kế hoạch chặt | Phần lõi đã có qua web/ATM; phần app cần phản hồi; phần giao dịch cần kiểm soát và tuân thủ.
- Viết lại toàn bộ theo thác nước | Bỏ phí hệ thống đang chạy, rủi ro cao.
- Chỉ làm linh hoạt, bảo mật tính sau | Bảo mật là yêu cầu kiến trúc, để sau rất đắt.
? Hệ thống điều khiển robot lau nhà
+ Xoắn ốc hoặc dần dần kèm mô phỏng/prototype | Rủi ro kỹ thuật nằm ở định vị, tránh vật cản: phải thử sớm. Hậu quả lỗi không chết người nên không cần nặng như ABS.
- Thác nước thuần | Môi trường nhà ở quá đa dạng để đặc tả hết từ đầu.
- Chỉ mua COTS | Điều khiển phần cứng riêng hiếm khi có gói lắp vừa.
:::
> Có thể có đáp án khác đúng, miễn là lý do bám vào đặc điểm hệ thống. Mẫu câu ăn điểm: “Chọn X **vì** hệ thống có đặc điểm A; **dù** X có nhược điểm B, **ta giảm bằng** C.”

## Câu 6: quy trình cho đồ án của nhóm
Nhóm sinh viên 4–5 người, có hạn nộp cứng (PA#1–PA#6), yêu cầu tự đề ra và hay đổi. Một lập luận hợp lý: khung mốc theo kế hoạch của môn học, bên trong mỗi mốc chạy sprint 1–2 tuần. Nêu thêm rủi ro (thành viên bận môn khác) và cách giảm (chia việc chồng lấp, họp ngắn).
???
Q: Nếu đề cho một hệ thống lạ, năm yếu tố nào cần xét trước khi chọn quy trình?
A: Độ rõ và ổn định của yêu cầu; hậu quả khi hỏng; hệ thống/component sẵn có; khả năng tham gia của người dùng; quy mô, phân tán của đội và ràng buộc pháp lý.
