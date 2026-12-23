@@ id: mon-hoc
sec: start
title: Môn học và cách dùng lộ trình
week: T1
short: Môn này dạy gì, chấm điểm ra sao, và học trang này thế nào để thi tự luận được.
tags: đề cương syllabus điểm đồ án PA sommerville
src: Đề cương CSC13002 HK1 25-26 | S/CSC13002-NhapMonCongNghePhanMem-DC-HK1.2526.pdf | 4
src: 00 – Giới thiệu môn học | S/00-Intro.pdf
---
## Bức tranh lớn của môn
Môn này không dạy lập trình. Nó trả lời câu hỏi: **một nhóm người, với tiền và thời gian có hạn, làm sao tạo ra phần mềm đúng thứ khách cần và còn sửa được nhiều năm sau?** Mỗi chương là một mảnh của câu trả lời:

:::lab graph Mười chương nối với nhau thế nào
size 760 330
n pro 20 130 110 50 sec | Quy trình | Khung tổ chức mọi việc còn lại: làm gì, theo thứ tự nào, ai làm.
n req 170 130 110 50 top | Yêu cầu | Xác định **làm cái gì** và ràng buộc nào phải giữ.
n mod 320 130 110 50 top | Mô hình hóa | Vẽ yêu cầu và hệ thống bằng UML để mọi người hiểu giống nhau.
n arc 470 60 110 50 top | Kiến trúc | Chia hệ thống thành các khối lớn; quyết định hiệu năng, bảo mật, bảo trì.
n ood 460 130 130 50 top | Thiết kế & cài đặt | Chi tiết hóa thành lớp, mẫu thiết kế, mã nguồn.
n ui 470 200 110 50 top | Giao diện | Thứ duy nhất người dùng nhìn thấy.
n tes 620 130 110 50 top | Kiểm thử | Kiểm tra làm đúng đặc tả và đúng nhu cầu.
n pm 170 20 260 44 round | Quản lý dự án | Lịch, chi phí, rủi ro, con người: bao trùm mọi hoạt động.
n agi 170 260 410 44 round | Agile | Cách làm đan xen tất cả các bước trong vòng lặp ngắn thay vì đi một lượt.
e pro>req
e req>mod
e mod>arc
e mod>ood
e mod>ui
e arc>tes
e ood>tes
e ui>tes
e pm>req dash
e pm>arc dash
e agi>req dash
e agi>tes dash via=675,282
s pro | Chọn quy trình trước: dự án này nên đi kiểu kế hoạch hay linh hoạt?
s req pro>req | Hỏi khách để biết cần làm gì.
s mod req>mod | Vẽ ra để kiểm tra mình hiểu đúng chưa.
s arc ood ui mod>arc mod>ood mod>ui | Thiết kế từ khối lớn đến chi tiết.
s tes arc>tes ood>tes ui>tes | Kiểm thử ngược lại với yêu cầu và thiết kế.
s pm agi pm>req pm>arc agi>req agi>tes | Quản lý dự án và Agile không phải “bước” mà là cách vận hành cả chuỗi.
:::

## Đánh giá
| Mã | Thành phần | Tỉ lệ |
| A1 | Hoạt động và bài tập tại lớp (ASSN#1–10) | 10% |
| A2 | Đồ án nhóm 4–5 người (PA#0–PA#6) | 40% |
| A3 | Thi cuối kỳ, **tự luận, không tài liệu** | 50% |
! Đề cương HK1 25-26 ghi dòng A1 là 20% nhưng mục con A11 là 10%; chỉ 10 + 40 + 50 mới bằng 100. Slide 00-Intro (bản 2020) lại dùng thang khác (30/10/50/10). Hãy hỏi lại giảng viên con số chính thức.

Các mốc nộp đồ án theo đề cương:
~ PA#0 Proposal > PA#1 Project Plan + Vision > PA#2 Use case > PA#3 Kiến trúc + CSDL > PA#4 UI Prototype > PA#5 Cài đặt + Kiểm thử > PA#6 Bản cuối

## Học thế nào cho vào
1. Đọc phần đầu bài để biết **bài này giải quyết vấn đề gì**.
2. Làm khối **Thực hành** (viền xanh). Sai cũng không sao, phần giải thích nằm trong đó.
3. Trả lời “Tự kiểm tra” bằng lời của mình **trước** khi mở đáp án. Thi tự luận cần viết ra được, không chỉ nhận ra được.
4. Bấm **Đã học xong**. Cuối mỗi vài chương, làm trắc nghiệm ở [chặng ôn tập](#/t/quiz-1).
> Nguồn của trang: slide trên lớp (bản PDF 2020–2021 và các file pptx năm nay) cùng các chương Sommerville. Bài nào cũng có mục “Tài liệu gốc” để đối chiếu.
???
Q: Thi cuối kỳ theo hình thức nào và chiếm bao nhiêu phần trăm?
A: Tự luận, không sử dụng tài liệu, 50%.
Q: Vì sao Agile không được vẽ thành một “bước” trong chuỗi?
A: Agile là cách tổ chức các hoạt động (đặc tả, thiết kế, cài đặt, kiểm thử đan xen trong vòng lặp ngắn), không phải một hoạt động riêng.

@@ id: phan-mem
sec: start
title: Phần mềm là gì?
week: T1
short: Phần mềm khác vật hữu hình ở chỗ nào, có mấy loại, và thế nào là phần mềm tốt.
tags: generic customized maintainability dependability efficiency acceptability
src: 01 – Tổng quan | S/01-Overview.pdf | 5
src: Tổng quan (phần 2) | S/01-Overview-Part 2.pptx
src: Sommerville, chương 1 | D/Week 1_SE10_IS_chapter1.pdf
---
## Phần mềm không chỉ là code
**Phần mềm = chương trình máy tính + tài liệu liên quan** (kèm dữ liệu cấu hình, hướng dẫn, website hỗ trợ). Một người viết script cho riêng mình thì không cần tài liệu. Nhưng khi người khác phải dùng, sửa, vận hành nó, phần “tài liệu liên quan” quyết định sản phẩm sống được hay không.

## Vì sao không xây phần mềm như xây cầu được?
| | Vật hữu hình | Phần mềm |
| Bản chất | Vật chất, sờ được | Logic, thông tin |
| Hao mòn | Mòn, gỉ, rách | Không mòn, nhưng **lỗi thời** và lộ lỗi |
| Chi phí | Bản thứ hai tốn gần bằng bản đầu | Dồn vào phát triển ban đầu; bản sao gần như 0 đồng |
| Phân phối | Vận chuyển | Tức thời qua mạng |
| Khan hiếm | Tự nhiên | Nhân tạo (license, bản quyền) |
Hệ quả quan trọng: vì không nhìn thấy được, quản lý khó biết “đã xong bao nhiêu phần trăm”; vì dễ sửa, ai cũng nghĩ sửa thêm một chút là rẻ. Hai điều này là gốc của nhiều chương sau.

## Hai loại sản phẩm
- **Sản phẩm dùng chung (generic)**: bán cho thị trường. *Người phát triển* quyết định đặc tả và thay đổi. Ví dụ: Office, Photoshop.
- **Sản phẩm đặt hàng (customized)**: làm cho một khách. *Khách hàng* quyết định đặc tả và thay đổi. Ví dụ: điều khiển không lưu.
> Ranh giới đang mờ dần: hệ thống ERP là sản phẩm dùng chung nhưng được tùy biến mạnh cho từng doanh nghiệp.

:::lab sort Ai quyết định đặc tả?
G: Dùng chung
C: Đặt hàng
- Microsoft Word | G | Microsoft tự quyết định thêm tính năng gì.
- Phần mềm điều khiển không lưu cho một sân bay | C | Khách hàng là cơ quan hàng không, đưa ra đặc tả.
- Liên Minh Huyền Thoại | G | Bán/phát hành ra thị trường, nhà phát triển quyết định thay đổi.
- Hệ thống điều khiển giao thông của một thành phố | C | Phát triển theo nhu cầu của một khách hàng cụ thể.
- Hệ quản trị cơ sở dữ liệu PostgreSQL | G | Ai cũng tải về dùng được.
- Phần mềm nhúng trong máy giặt của một hãng | C | Viết theo đặc tả của hãng đặt hàng.
:::

## Bốn tiêu chí của phần mềm tốt
Phần mềm tốt không chỉ “chạy đúng”. Bấm từng tab để xem nó **hỏng kiểu gì** khi thiếu tiêu chí đó.
::::tabs
== Bảo trì được
**Maintainability**: sửa được để theo kịp nhu cầu mới.

Thiếu nó: đổi thuế suất từ 10% xuống 8% mà phải sửa 40 file. Đây là tiêu chí quan trọng vì thay đổi là điều chắc chắn xảy ra.
== Tin cậy được
**Dependability and security**: gồm độ tin cậy (reliability), an toàn (safety) và bảo mật (security). Hỏng thì không gây thiệt hại vật chất, kinh tế; kẻ xấu không phá được.

Thiếu nó: Ariane 5, rò rỉ dữ liệu người dùng.
== Hiệu quả
**Efficiency**: không lãng phí bộ nhớ, CPU; gồm cả tốc độ phản hồi.

Thiếu nó: app chạy đúng nhưng nóng máy, hết pin sau hai tiếng.
== Chấp nhận được
**Acceptability**: người dùng mục tiêu hiểu được, dùng được, tương thích với hệ thống họ đang có.

Thiếu nó: hệ thống đúng đặc tả 100% nhưng nhân viên vẫn quay lại dùng Excel.
::::
! Các tiêu chí có thể mâu thuẫn nhau. Tối ưu hiệu năng thường làm mã khó bảo trì hơn; thêm lớp bảo mật làm hệ thống chậm hơn. Kỹ sư giỏi là người biết *loại hệ thống này* cần ưu tiên gì.
???
Q: Phần mềm không hao mòn, vậy tại sao vẫn cần bảo trì?
A: Vì thế giới quanh nó đổi: luật, nghiệp vụ, hệ điều hành, thiết bị, nhu cầu người dùng. Thêm nữa, lỗi tiềm ẩn chỉ lộ ra khi được dùng thật.
Q: Điểm khác nhau cốt lõi giữa sản phẩm dùng chung và đặt hàng là gì?
A: Ai kiểm soát đặc tả và quyết định thay đổi: người phát triển (dùng chung) hay khách hàng (đặt hàng).
Q: Kể bốn tiêu chí của phần mềm tốt.
A: Bảo trì được, tin cậy được (gồm an toàn và bảo mật), hiệu quả, chấp nhận được.

@@ id: cnpm
sec: start
title: Công nghệ phần mềm là gì?
week: T1
short: Khủng hoảng phần mềm 1968, định nghĩa, bốn tầng công nghệ và chuyện tiền đi đâu.
tags: software crisis nato 1968 ariane chi phí layered technology computer science system engineering
src: 01 – Tổng quan | S/01-Overview.pdf | 14
src: Tổng quan (phần 2) | S/01-Overview-Part 2.pptx
---
## Bắt đầu từ một cuộc khủng hoảng
Những năm 1960, phần cứng mạnh lên nhanh, phần mềm lớn dần, và cách làm “một người giỏi tự viết” sụp đổ: trễ hạn, vượt chi phí, không đáng tin, khó bảo trì. Năm **1968**, hội nghị do **NATO** tổ chức gọi tên hiện tượng này là **software crisis** và đề xuất thuật ngữ **software engineering**: hãy làm phần mềm như một ngành kỹ thuật, có phương pháp.

## Định nghĩa cần thuộc
> **Công nghệ phần mềm** là lĩnh vực công nghệ liên quan đến **tất cả các khía cạnh** của việc sản xuất phần mềm, từ giai đoạn đầu đặc tả hệ thống đến bảo trì sau khi đưa vào sử dụng.
Hai cụm từ ăn điểm khi thi:
- **Lĩnh vực công nghệ (engineering)**: dùng lý thuyết và phương pháp phù hợp để giải quyết vấn đề *trong ràng buộc tài chính và tổ chức*.
- **Tất cả các khía cạnh**: không chỉ kỹ thuật mà cả quản lý dự án, công cụ, phương pháp hỗ trợ.

## Bốn tầng công nghệ
:::lab graph Công nghệ phân tầng (bấm từng tầng)
size 640 260
n to 220 14 200 46 sec | Tools | Tự động hóa công việc: IDE, công cụ kiểm thử, theo dõi lỗi (CASE). Công cụ tốt không cứu được quy trình tồi.
n me 160 74 320 46 top | Methods | “Làm **như thế nào**” về kỹ thuật: phân tích yêu cầu, mô hình hóa thiết kế, lập trình, kiểm thử.
n pr 100 134 440 46 top | Process | Chất keo gắn các tầng; định khung hoạt động: làm **gì, khi nào, ai làm**.
n qu 40 194 560 46 top | A quality focus | Nền móng: văn hóa cải tiến chất lượng liên tục. Bỏ tầng này thì ba tầng trên vô nghĩa.
e qu>pr
e pr>me
e me>to
:::

## Phân biệt ba ngành dễ lẫn
| | Tập trung vào | Câu hỏi điển hình |
| Khoa học máy tính | Lý thuyết, nền tảng | Thuật toán này độ phức tạp bao nhiêu? |
| **Công nghệ phần mềm** | Thực tiễn phát triển và phân phối phần mềm hữu ích | Làm sao giao đúng hạn mà sau này còn sửa được? |
| Công nghệ hệ thống | Cả phần cứng, phần mềm, quy trình | Cảm biến, máy chủ, phần mềm, người vận hành phối hợp thế nào? |
CNPM là **một phần** của công nghệ hệ thống.

## Tiền đi đâu?
:::lab lifecost Chi phí trong vòng đời phần mềm (slide 24)
:::
! Slide 23 ghi “60% phát triển, 40% kiểm thử”, còn biểu đồ slide 24 ghi bảo trì 67%. Hai con số không mâu thuẫn: 60/40 là chia **chi phí làm ra** phần mềm; 67% là chia **cả vòng đời**, tính luôn nhiều năm sau khi giao. Với phần mềm đặt hàng, chi phí cải tiến thường vượt chi phí phát triển.
Ngoài ra, một kỹ sư có thể dành **dưới 10%** thời gian để viết mã. Phần còn lại là thu thập yêu cầu, thiết kế, viết test, viết tài liệu, họp.

## Tai nạn Ariane 5 (04/06/1996)
Tên lửa tự hủy khoảng 37 giây sau khi phóng, thiệt hại hơn 370 triệu USD. Nguyên nhân: một số thực 64-bit bị ép thành số nguyên **16-bit**, tràn số, hệ dẫn đường quán tính ngừng hoạt động.
:::seq Chuỗi sự cố
Cảm biến | Hệ quán tính | Máy tính điều khiển | Động cơ
Cảm biến -> Hệ quán tính: vận tốc ngang (64-bit)
Hệ quán tính -> Hệ quán tính: ép sang 16-bit → tràn số
# Hệ dự phòng chạy cùng phần mềm nên hỏng y hệt
Hệ quán tính --> Máy tính điều khiển: gửi dữ liệu chẩn đoán lỗi
Máy tính điều khiển -> Động cơ: hiểu nhầm là dữ liệu bay, bẻ lái gấp
# Tên lửa lệch hướng, vỡ, kích hoạt tự hủy
:::
Bài học kỹ nghệ: đoạn mã được **tái sử dụng** từ Ariane 4, nơi vận tốc nhỏ hơn nên không bao giờ tràn. Mã “đã chạy tốt nhiều năm” vẫn sai khi **giả định môi trường** thay đổi mà không ai kiểm thử lại.

## Không có phương pháp tốt nhất
Mỗi loại hệ thống cần kỹ thuật khác nhau. Câu trả lời “phương pháp nào tốt nhất?” luôn là: *tùy loại ứng dụng, khách hàng và đội ngũ*. Nhưng có những **nguyên tắc chung**: quy trình rõ ràng, tin cậy và hiệu năng đủ dùng, hiểu và quản lý yêu cầu, tái sử dụng khi có thể.
???
Q: Thuật ngữ “công nghệ phần mềm” ra đời khi nào, để giải quyết điều gì?
A: Năm 1968, tại hội nghị NATO, để đối phó “khủng hoảng phần mềm”: dự án lớn trễ hạn, vượt chi phí, không đáng tin, khó bảo trì.
Q: Kể bốn tầng công nghệ từ dưới lên.
A: Tập trung vào chất lượng → quy trình → phương pháp → công cụ.
Q: Vì sao hệ thống dự phòng của Ariane 5 không cứu được chuyến bay?
A: Hệ dự phòng chạy đúng phần mềm đó nên gặp đúng lỗi đó. Dự phòng phần cứng không chống được lỗi thiết kế phần mềm.

@@ id: ung-dung
sec: start
title: Sự đa dạng của phần mềm
week: T1
short: Tám loại ứng dụng, bốn hoạt động cốt lõi, các thử thách chung và phần mềm trên nền web.
tags: web cloud nhúng batch transaction hệ thống của hệ thống
src: 01 – Tổng quan | S/01-Overview.pdf | 29
---
## Bốn hoạt động có trong mọi quy trình
~ Đặc tả > Phát triển > Thẩm định > Cải tiến
- **Đặc tả**: định nghĩa phần mềm và ràng buộc hoạt động của nó.
- **Phát triển**: thiết kế và lập trình.
- **Thẩm định**: kiểm tra xem có đúng thứ khách cần.
- **Cải tiến**: sửa đổi theo yêu cầu mới của khách và thị trường.
Dù theo thác nước hay Scrum, bốn việc này vẫn có đủ. Khác nhau chỉ là **cách sắp xếp** (xem [Các hoạt động của quy trình](#/t/hoat-dong)).

## Tám loại ứng dụng, tám mối lo khác nhau
:::lab cards Lật thẻ: loại này cần lo nhất điều gì?
Ứng dụng độc lập (stand-alone), ví dụ trình soạn thảo | Chạy trên máy cục bộ, không cần mạng. Lo: tương thích nhiều hệ điều hành, cài đặt dễ.
Ứng dụng giao dịch tương tác, ví dụ sàn thương mại điện tử | Chạy trên máy từ xa, truy cập qua mạng. Lo: tải, bảo mật, nhất quán dữ liệu.
Hệ thống điều khiển nhúng, ví dụ phanh ABS | Điều khiển phần cứng. Lo: thời gian thực và **an toàn**; rất khó cập nhật sau khi bán.
Hệ thống xử lý khối (batch), ví dụ tính lương, hóa đơn điện | Xử lý khối dữ liệu lớn theo đợt. Lo: đúng từng bản ghi và chạy xong trong khung giờ.
Hệ thống giải trí, ví dụ game | Lo: chất lượng tương tác, tốc độ khung hình.
Mô phỏng và mô hình hóa, ví dụ dự báo thời tiết | Lo: tính toán nặng, thường chạy song song trên hệ hiệu năng cao.
Hệ thống thu thập dữ liệu, ví dụ trạm thời tiết | Lấy dữ liệu từ cảm biến, có thể đặt nơi khắc nghiệt. Lo: chịu lỗi, tiết kiệm năng lượng.
Hệ thống của hệ thống, ví dụ thành phố thông minh | Ghép nhiều hệ thống phần mềm. Lo: giao diện và ai chịu trách nhiệm.
:::

## Những thử thách chung
- **Không đồng nhất**: hệ phân tán gồm nhiều loại máy, thiết bị di động, phần mềm cũ.
- **Xã hội và thương mại thay đổi nhanh**: phải sửa và ra bản mới nhanh.
- **Bảo mật và tin cậy**: phần mềm len vào mọi mặt đời sống.

## CNPM và Web
Web biến phần mềm từ “sản phẩm cài đặt” thành “dịch vụ đang chạy”. Kéo theo:
- **Tái sử dụng** là cách xây chính: lắp ráp framework, thư viện, dịch vụ có sẵn.
- Phát triển và phân phối **dần dần**: không ai đặc tả trọn một hệ thống web từ đầu.
- Giao diện bị giới hạn bởi khả năng trình duyệt.
- **Web service** cho gọi chức năng qua mạng; **cloud** cho thuê tài nguyên thay vì mua máy.
Nguyên tắc cơ bản của CNPM vẫn áp dụng nguyên vẹn cho hệ thống web.
???
Q: Vì sao hệ thống nhúng thường cần kiểm thử kỹ hơn web app trước khi phát hành?
A: Web app cập nhật được ngay trên máy chủ; phần mềm nhúng nằm trong thiết bị đã bán, khó cập nhật, và lỗi có thể gây nguy hiểm vật lý.
Q: Nêu ba thử thách chính của CNPM.
A: Tính không đồng nhất, thay đổi của xã hội và thương mại, bảo mật và tin cậy.

@@ id: khung-hoang-2
sec: start
title: Software Crisis 2.0 và nghề phần mềm hiện nay
week: T1
short: AI viết code nhanh hơn người đọc kịp: khủng hoảng mới là gì và kỹ sư nên dịch chuyển về đâu.
tags: AI vibe coding thị trường nhân lực việt nam technical debt itviec
src: Tổng quan (phần 2) | S/01-Overview-Part 2.pptx
src: ITviec Salary Report 2025–2026 | S/ITviec_Salary_Report_2025_2026_VN.pdf | 16
---
## Khủng hoảng lần một và lần hai
| | 1968 | Ngày nay |
| Nút thắt | Không **viết** kịp phần mềm lớn | Không **thẩm định** kịp lượng mã sinh ra |
| Triệu chứng | Trễ hạn, vượt chi phí, khó bảo trì | Lạm phát mã nguồn, review quá tải, nợ kỹ thuật tăng nhanh |
| Lời giải | Kỹ nghệ hóa: quy trình, phương pháp | Quy trình đánh giá mới, AI Engineering |

Slide nêu sáu biểu hiện của **Software Crisis 2.0**:
1. Lạm phát mã nguồn và khủng hoảng review.
2. Chất lượng mã giảm, nợ kỹ thuật (technical debt) tăng phi mã.
3. “Vibe coding” và mất dần khả năng tư duy.
4. Khủng hoảng nhân sự ở **hai cực**: người mới khó vào nghề, người giỏi quá tải.
5. Thiếu quy trình chuẩn cho kỷ nguyên AI.
6. Vấn đề đạo đức và môi trường.
> **Nợ kỹ thuật** giống vay tiền: làm tắt hôm nay để nhanh hơn, và trả lãi bằng việc mọi thay đổi sau này đều chậm hơn. AI giúp vay dễ hơn, không giúp trả.

## Nghề đang dịch chuyển
~ Viết code > Thẩm định code + Thiết kế kiến trúc
Trọng tâm giá trị chuyển về những thứ nằm ngoài ô “5% lập trình” trong biểu đồ chi phí: hiểu yêu cầu, chọn kiến trúc, đặt tiêu chí chấp nhận, kiểm thử. Đó cũng chính là nội dung môn này.

:::lab choose Bạn sẽ làm gì?
? AI vừa sinh 800 dòng cho tính năng thanh toán, chạy thử thấy ổn, hạn nộp là chiều nay.
- Merge luôn, có lỗi sửa sau. | “Chạy thử thấy ổn” chỉ kiểm luồng thường. Thanh toán hỏng ở luồng ngoại lệ: mất mạng, trả hai lần, hết hạn.
+ Chia nhỏ để đọc hiểu, viết test cho các luồng lỗi, chỉ merge phần đã hiểu. | Đúng. Người merge chịu trách nhiệm về mã, dù ai viết. Phần nào không giải thích được thì chưa nên đưa vào sản phẩm.
- Nhờ chính AI đó xác nhận mã đúng rồi merge. | Review bằng AI hữu ích để tìm thêm lỗi, nhưng cùng một mô hình dễ bỏ qua đúng giả định sai của nó. Vẫn cần người và test độc lập.
:::

## Thị trường (số liệu trong slide)
:::bars Quy mô thị trường IT 2024 so với Trung Quốc = 100 (gốc: 685 · 332 · 165 · 150 · 148 · 88 tỷ USD)
Trung Quốc | 100
Nhật Bản | 48
Hàn Quốc | 24
Đông Nam Á | 22
Ấn Độ | 22
Úc | 13
:::
- Thị trường IT toàn cầu: 8,51 nghìn tỷ USD (2023), dự báo 12,42 nghìn tỷ (2032).
- Việt Nam: khoảng 76.000 công ty CNTT-TT, trong đó 11.200 doanh nghiệp phần mềm; khoảng 530.000 nhân lực phần mềm, nội dung số và dịch vụ CNTT (giữa 2024).
- Theo khảo sát ITviec (1.839 người): 73% doanh nghiệp đang ứng dụng AI, 96,8% chuyên gia IT dùng AI hằng ngày. Nhu cầu tuyển nghiêng về người **có kinh nghiệm**.
! Đây là số liệu tự báo cáo từ nhiều nguồn và thời điểm khác nhau. Dùng để hình dung quy mô, đừng học thuộc.

## Hai sự cố cách nhau gần 30 năm
Ariane 5 (1996) hỏng vì tràn số; kính AI của Meta hỏng ngay trên sân khấu Connect 2025. Theo giải thích của CTO Meta sau sự kiện, một câu lệnh thoại đã kích hoạt đồng loạt mọi chiếc kính trong khán phòng, cùng dồn về một máy chủ thử nghiệm. Diễn tập với vài chiếc thì không lộ. Điểm chung: **môi trường thật khác môi trường thử**, đúng lý do phải có [kiểm thử người dùng](#/t/release-user).
???
Q: Nút thắt của Software Crisis 2.0 khác lần đầu ở đâu?
A: Lần đầu là năng lực sản xuất phần mềm lớn; lần này là năng lực thẩm định, hiểu và bảo trì lượng mã được sinh ra quá nhanh.
Q: Nợ kỹ thuật là gì?
A: Chi phí phát sinh về sau do chọn giải pháp nhanh, tạm bợ lúc này: mã khó hiểu, thiếu test, khiến mọi thay đổi tiếp theo đắt hơn.

@@ id: dao-duc
sec: start
title: Đạo đức nghề nghiệp
week: T1
short: Bốn trách nhiệm, tám nguyên tắc ACM/IEEE và cách lập luận khi các nguyên tắc đụng nhau.
tags: ACM IEEE code of ethics bảo mật sở hữu trí tuệ
src: 01 – Tổng quan | S/01-Overview.pdf | 42
---
## Hợp pháp chưa đủ
Hành vi đạo đức rộng hơn việc tuân thủ luật: nhiều thứ hợp pháp vẫn sai. Bốn vùng trách nhiệm mà luật thường không phủ hết:
- **Bảo mật thông tin**: giữ kín thông tin của chủ và khách, dù có ký thỏa thuận hay không.
- **Năng lực**: không nhận việc vượt quá khả năng mà giấu.
- **Sở hữu trí tuệ**: hiểu bản quyền, bằng sáng chế, giấy phép mã nguồn.
- **Không lạm dụng máy tính**: từ chơi game trên máy công ty đến phát tán mã độc.

## Tám nguyên tắc ACM/IEEE
| # | Nguyên tắc | Ý chính |
| 1 | PUBLIC | Hành động nhất quán với **lợi ích công cộng** |
| 2 | CLIENT AND EMPLOYER | Vì lợi ích khách và chủ, *trong khuôn khổ lợi ích công cộng* |
| 3 | PRODUCT | Sản phẩm đạt chuẩn chuyên môn cao nhất có thể |
| 4 | JUDGMENT | Giữ chính trực, độc lập khi nhận định |
| 5 | MANAGEMENT | Quản lý theo cách có đạo đức |
| 6 | PROFESSION | Nâng uy tín của nghề |
| 7 | COLLEAGUES | Công bằng, hỗ trợ đồng nghiệp |
| 8 | SELF | Học suốt đời |
> Để ý nguyên tắc 2 và 6 đều kèm “consistent with the public interest”. Khi xung đột, **lợi ích công cộng đứng trước** khách hàng và công ty. Đây là chìa khóa cho câu hỏi tình huống.

:::lab choose Ba tình huống khó
? Phần mềm điều khiển máy xạ trị còn một lỗi hiếm gặp có thể cho sai liều. Sếp bảo cứ giao, đừng nhắc tới.
- Im lặng vì sếp chịu trách nhiệm. | Nguyên tắc 1 đứng trên nguyên tắc 2: rủi ro tính mạng không thể bị che bởi lợi ích công ty.
+ Trình bày rủi ro bằng văn bản với quản lý, đề nghị hoãn; nếu bị phớt lờ thì báo lên cấp cao hơn hoặc cơ quan phụ trách. | Đúng tinh thần PUBLIC và JUDGMENT: leo thang từng bước, có bằng chứng, trước khi nghĩ đến công khai.
- Đăng ngay lên mạng xã hội. | Có thể cần tới nếu mọi kênh khác thất bại, nhưng bỏ qua kênh nội bộ sẽ vi phạm bảo mật không cần thiết và ít hiệu quả hơn.
? Công ty giao bạn làm module mã hóa, bạn chưa từng làm.
+ Nói rõ mình chưa có kinh nghiệm, đề nghị dùng thư viện chuẩn và có người am hiểu review. | Đúng: trách nhiệm về **năng lực** là không giấu giới hạn của mình.
- Nhận việc, tự viết thuật toán cho chắc. | Tự chế mật mã gần như luôn tạo lỗ hổng.
- Từ chối thẳng, không giải thích. | Không vi phạm, nhưng chưa giúp nhóm giải quyết vấn đề.
? Bạn chuyển sang công ty đối thủ và còn nhớ danh sách khách hàng của công ty cũ.
- Dùng được vì hợp đồng cũ không có điều khoản bảo mật. | Trách nhiệm bảo mật tồn tại **dù có hay không** có thỏa thuận chính thức.
+ Không dùng, không tiết lộ. | Đúng: đây là trách nhiệm bảo mật với chủ cũ.
:::

## Khung trả lời câu hỏi tình huống
~ Ai bị ảnh hưởng? > Nguyên tắc nào liên quan? > Có xung đột không? > Ưu tiên lợi ích công cộng > Hành động từng bước
???
Q: Khi lợi ích của công ty và của công chúng mâu thuẫn, quy tắc ACM/IEEE ưu tiên bên nào?
A: Công chúng. Nguyên tắc 2 yêu cầu phục vụ khách và chủ theo cách nhất quán với lợi ích công cộng.
Q: Bốn trách nhiệm nghề nghiệp ngoài kỹ thuật là gì?
A: Bảo mật, năng lực, quyền sở hữu trí tuệ, không lạm dụng máy tính.
