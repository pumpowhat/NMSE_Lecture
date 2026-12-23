@@ id: kiem-thu
sec: test
title: Kiểm thử là gì? V&V và thanh tra
week: T12
short: Hai mục tiêu của kiểm thử, verification với validation, thanh tra tĩnh với kiểm thử động.
tags: testing validation verification inspection defect dijkstra
src: 09 – Kiểm thử | S/09-Testing.pdf | 4
src: Sommerville, chương 8 | D/SE10_IS_chapter8.pdf
---
## Hai mục tiêu, hai tâm thế
| | Validation testing | Defect testing |
| Muốn chứng tỏ | Phần mềm đáp ứng yêu cầu | Phần mềm **có** lỗi |
| Chọn dữ liệu | Theo cách dùng thông thường | Cố tình lạ, sai, cực đoan |
| Test “thành công” khi | Chạy đúng | **Làm lộ** được lỗi |
> **Kiểm thử chỉ chứng minh được có lỗi, không chứng minh được hết lỗi** (Dijkstra). 1.000 test xanh nghĩa là “chưa thấy lỗi với 1.000 trường hợp này”.

## Verification và Validation
- **Verification**: *Are we building the product **right**?* Làm có đúng **đặc tả** không?
- **Validation**: *Are we building the **right** product?* Có đúng thứ người dùng **cần** không?
:::lab sort Verification hay validation?
E: Verification
A: Validation
- Chạy unit test kiểm hàm tính thuế theo công thức trong SRS | E | So với đặc tả.
- Cho kế toán dùng thử và họ nói “chúng tôi không làm theo thứ tự này” | A | So với nhu cầu thật.
- Review mã để xem có theo thiết kế | E | So sản phẩm với tài liệu trước đó.
- Acceptance test tại công ty khách | A | Khách quyết định có dùng được không.
- Phần mềm chạy đúng 100% SRS nhưng không ai dùng. Hoạt động nào đã bị bỏ sót? | A | Verification đạt, validation thất bại.
:::
Cần tin tưởng tới mức nào tùy vào: **mục đích** phần mềm (máy thở hay game), **kỳ vọng** người dùng, **môi trường thị trường** (ra sớm hay ra chắc).

## Thanh tra (tĩnh) và kiểm thử (động)
| | Inspection | Testing |
| Chạy chương trình? | Không | Có |
| Áp dụng cho | Yêu cầu, thiết kế, mã, dữ liệu test | Bản chạy được |
| Mạnh | Lỗi không che nhau; bản chưa hoàn thành cũng xem được; thấy cả mã xấu, kém hiệu quả | Thấy tương tác thật, hiệu năng, thời gian |
| Yếu | Không thấy lỗi tương tác bất ngờ, hiệu năng, khả dụng | Lỗi này che lỗi kia |
**Bổ sung cho nhau, không thay thế nhau.**
## Quy trình kiểm thử
~ Thiết kế test case > Chuẩn bị dữ liệu test > Chạy chương trình > So kết quả với mong đợi
**Test case** = đầu vào + **kết quả mong đợi** + mục đích. Thiếu kết quả mong đợi thì không phải test case. **Dữ liệu test** chỉ là phần đầu vào.
Ba giai đoạn: trong khi phát triển → bản release → người dùng.
???
Q: Phân biệt verification và validation bằng hai câu hỏi.
A: Verification: chúng ta có xây sản phẩm đúng cách (đúng đặc tả) không? Validation: chúng ta có xây đúng sản phẩm (đúng nhu cầu) không?
Q: Nêu ba ưu điểm của thanh tra so với kiểm thử.
A: Lỗi không che lẫn nhau; kiểm được phiên bản chưa hoàn thành mà không tốn thêm chi phí; xem xét được các thuộc tính chất lượng rộng hơn như chuẩn mã, tính bảo trì, thuật toán kém.

@@ id: unit-test
sec: test
title: Kiểm thử đơn vị
week: T12
short: Ba phần của test tự động, hai loại test case, và kiểm thử trạm thời tiết theo trạng thái.
tags: unit test junit setup call assertion state coverage
src: 09 – Kiểm thử | S/09-Testing.pdf | 17
---
## Đơn vị là gì?
Hàm/phương thức; lớp; hoặc component có giao diện rõ. Kiểm một lớp cần: thử **mọi thao tác**, đặt và đọc **mọi thuộc tính**, đưa đối tượng qua **mọi trạng thái**. Kế thừa làm khó hơn: thao tác thừa hưởng phải được test lại trong lớp con, vì lớp con có thể thay đổi giả định.
## Ba phần của test tự động
```java
@Test
void rutTien_quaSoDu_biTuChoi() {
    // 1. Thiết lập (setup)
    Account acc = new Account(100_000);
    // 2. Gọi (call)
    boolean ok = acc.withdraw(150_000);
    // 3. Kiểm tra (assertion)
    assertFalse(ok);
    assertEquals(100_000, acc.getBalance());
}
```
Assertion thứ hai mới là thứ bắt lỗi nặng: từ chối nhưng vẫn trừ tiền.
## Hai loại test case
- **Hoạt động bình thường**: chứng tỏ làm đúng việc.
- **Đầu vào bất thường**: chứng tỏ xử lý được, không sập.
:::lab sort Test cho `Account.withdraw(amount)`
B: Bình thường
X: Bất thường
- Rút 50.000 từ 100.000 | B | Luồng chính.
- Rút số âm | X | Có thể thành… nạp tiền.
- Rút đúng bằng số dư | B | Hợp lệ, nhưng ở biên nên rất đáng test.
- Rút 0 đồng | X | Hỏi lại đặc tả: có cho phép không?
- Hai yêu cầu rút cùng lúc | X | Điều kiện tranh chấp.
:::
## Kiểm thử theo trạng thái: trạm thời tiết
Dùng máy trạng thái để chọn **chuỗi chuyển tiếp** cần thử. Slide đề nghị ba chuỗi:
1. Shutdown → Running → Shutdown
2. Configuring → Running → Testing → Transmitting → Running
3. Running → Collecting → Running → Summarizing → Transmitting → Running
:::lab fsm Phủ hết các chuyển tiếp của trạm thời tiết
size 790 370
start shut
n shut 20 150 110 50 round | Shutdown | Đang tắt.
n run 300 150 120 50 round | Running | Trạng thái trung tâm.
n con 300 20 120 50 round | Controlled | Đang được điều khiển từ xa.
n cfg 15 290 120 50 round | Configuring | Đang cấu hình lại.
n tst 560 40 110 50 round | Testing | Tự kiểm tra thiết bị.
n trm 650 150 125 50 round | Transmitting | Gửi dữ liệu qua vệ tinh.
n sum 520 285 125 50 round | Summarizing | Tóm tắt số liệu.
n col 300 290 120 50 round | Collecting | Thu số liệu từ thiết bị.
e shut>run bend=-16 | restart()
e run>shut bend=-16 | shutdown()
e run>con at=308,115 | remoteControl()
e shut>cfg at=120,262 | reconfigure()
e cfg>run at=172,228 | configuration done
e run>tst bend=-14 | reportStatus()
e tst>trm | test complete
e trm>run | transmission done
e run>sum bend=-14 | reportWeather()
e sum>trm | summary complete
e run>col bend=-16 at=400,252 | clock
e col>run bend=-16 at=290,264 | collection done
:::
Đếm thử: cần ít nhất bao nhiêu sự kiện để đạt 100% chuyển tiếp?
> Rút gọn từ slide 21 (cung sang Configuring còn có `powerSave()`). “Controlled” không có cung quay ra nên hãy để nó cuối cùng. Trong thực tế, một trạng thái không có lối ra là câu hỏi phải đem hỏi lại người viết đặc tả.
???
Q: Trạm thời tiết: ít nhất bao nhiêu sự kiện để phủ 100% chuyển tiếp?
A: 13. Có 12 chuyển tiếp, nhưng *transmission done* phải đi hai lần (sau Testing và sau Summarizing), và remoteControl() để cuối.
Q: Ba phần của một test tự động?
A: Thiết lập (khởi tạo, đầu vào và kết quả mong đợi), gọi, kiểm tra (assertion).
Q: Vì sao kế thừa làm test lớp khó hơn?
A: Thao tác được thừa hưởng nằm ở lớp cha nhưng hoạt động trong ngữ cảnh lớp con; thông tin cần test không tập trung một chỗ, nên phải test lại trong từng lớp con.

@@ id: phan-vung
sec: test
title: Phân vùng tương đương và giá trị biên
week: T12
short: Kỹ thuật chọn test hiệu quả nhất, kèm bài tập generate_grading có bộ lỗi ẩn để săn.
tags: equivalence partition boundary value guideline generate_grading bài tập
src: 09 – Kiểm thử | S/09-Testing.pdf | 26
---
## Ý tưởng
Không thể thử hết. Nhưng các đầu vào thường chia thành **nhóm được xử lý giống nhau**: thử một đại diện là đủ cho cả nhóm. Lỗi thì hay nằm ở **biên** giữa hai nhóm (nhầm `>` với `>=`).
## Ví dụ trong slide
Chương trình nhận **4 đến 10** số, mỗi số nguyên có 5 chữ số (10000–99999).
| | Dưới | Hợp lệ | Trên |
| Số lượng đầu vào | **3** | **4**, 7, **10** | **11** |
| Giá trị | **9999** | **10000**, 50000, **99999** | **100000** |
Công thức chọn: với mỗi khoảng, lấy **hai biên, một giá trị giữa, và hai giá trị ngay ngoài biên**.

## Bài tập: generate_grading (slide 33)
Đầu vào: điểm thi `exam` (tối đa 75), điểm quá trình `c/w` (tối đa 25), số nguyên. Tổng ≥ 70: A; 50–69: B; 30–49: C; dưới 30: D. Ngoài khoảng: `FM` (fault message).
:::lab grading Viết test, phủ phân vùng, săn 5 bản cài đặt lỗi
:::
## Lời giải trên giấy
**Phân vùng đầu vào**: exam < 0; 0 ≤ exam ≤ 75; exam > 75; c/w < 0; 0 ≤ c/w ≤ 25; c/w > 25; ngoài ra: không phải số nguyên.
**Phân vùng đầu ra**: A (70–100), B (50–69), C (30–49), D (0–29), FM.
| # | exam | c/w | Tổng | Mong đợi | Nhắm vào |
| 1 | 60 | 20 | 80 | A | Giữa vùng A |
| 2 | 50 | 20 | 70 | A | **Biên** A |
| 3 | 49 | 20 | 69 | B | Ngay dưới biên A |
| 4 | 35 | 15 | 50 | B | Biên B |
| 5 | 29 | 20 | 49 | C | Ngay dưới biên B |
| 6 | 20 | 10 | 30 | C | Biên C |
| 7 | 19 | 10 | 29 | D | Ngay dưới biên C |
| 8 | 0 | 0 | 0 | D | Biên dưới |
| 9 | 75 | 25 | 100 | A | Biên trên cả hai |
| 10 | 76 | 10 | – | FM | exam quá lớn |
| 11 | −1 | 10 | – | FM | exam âm |
| 12 | 50 | 26 | – | FM | c/w quá lớn |
| 13 | 50 | −1 | – | FM | c/w âm |
! Ca sai: **mỗi test chỉ nên có một đầu vào sai**. Nếu thử exam = −1 và c/w = 26 cùng lúc, chương trình báo FM vì cái đầu và bạn không biết cái sau có được kiểm không.
## Kiểm thử theo chỉ dẫn (guideline-based)
Dựa vào kinh nghiệm về lỗi hay gặp. Với mảng, chuỗi: thử độ dài **0**, **1**, nhiều kích thước khác nhau; truy cập phần tử **đầu, giữa, cuối**. Tổng quát: ép ra mọi thông báo lỗi; gây tràn bộ đệm; lặp cùng đầu vào nhiều lần; ép kết quả quá lớn hoặc quá nhỏ.
???
Q: Mật khẩu dài 8–20 ký tự. Liệt kê độ dài cần test.
A: 7, 8, một giá trị giữa (ví dụ 14), 20, 21; thêm 0 (rỗng) theo chỉ dẫn.
Q: Vì sao mỗi test sai chỉ nên chứa một giá trị không hợp lệ?
A: Vì lỗi đầu tiên có thể che lỗi thứ hai; không biết nhánh kiểm tra nào thật sự hoạt động.

@@ id: component-system
sec: test
title: Kiểm thử component và hệ thống
week: T12
short: Lỗi giao diện giữa các phần, bốn loại giao diện, và cách lấy test hệ thống từ use case.
tags: component interface testing system testing stress null use case policy
src: 09 – Kiểm thử | S/09-Testing.pdf | 35
---
## Từng phần đúng, ghép lại vẫn sai
:::lab graph Test nhắm vào giao diện, không nhắm vào từng đối tượng
size 700 240
n t 20 90 120 60 sec | Test case | Gọi qua **giao diện chung** của component.
n g 220 15 440 210 group | Component | 
n a 260 60 120 50 top | A | Đã qua unit test.
n b 490 60 120 50 top | B | Đã qua unit test.
n c 375 155 120 50 top | C | Đã qua unit test.
e t>a
e a>b
e a>c
e b>c
:::
**Bốn loại giao diện**: có tham số; bộ nhớ chia sẻ; thủ tục; truyền thông điệp.
:::lab sort Lỗi giao diện kiểu gì?
S: Dùng sai
H: Hiểu sai
T: Định thời
- Gọi `chuyenTien(den, tu, soTien)` trong khi hàm khai báo `(tu, den, soTien)` | S | Sai thứ tự tham số, trình biên dịch không báo vì cùng kiểu.
- Gọi tìm kiếm nhị phân với mảng chưa sắp xếp | H | Giả định sai về hành vi của bên được gọi.
- Bên đọc lấy dữ liệu trước khi bên ghi kịp cập nhật | T | Tốc độ khác nhau, dữ liệu cũ.
- Một đội dùng mét, đội kia dùng feet | H | Hiểu khác nhau về ý nghĩa của số.
:::
Chỉ dẫn: tham số ở **đầu mút** khoảng giá trị; con trỏ **null**; cố làm component **hỏng**; stress test với hệ thống truyền thông điệp; đổi **thứ tự kích hoạt** với bộ nhớ chia sẻ.
## Kiểm thử hệ thống
Tích hợp các component (tự viết + tái sử dụng) và kiểm **tương tác**. Khác component testing: có cả phần mua sẵn; phần của nhiều nhóm lần đầu gặp nhau; có khi do nhóm độc lập làm. Đây là lúc lộ **hành vi nổi lên** (emergent behavior): chỉ xuất hiện khi mọi thứ ghép lại.
**Lấy test từ use case**: mỗi luồng (chính và thay thế) ít nhất một test.
:::block Từ use case “Rút tiền” ra test hệ thống
- Luồng chính → rút 500.000 thành công, số dư giảm đúng.
- 5a → sai PIN đủ số lần → thẻ bị khóa.
- 8a → rút quá số dư → cho nhập lại, số dư không đổi.
- 10a → không lấy tiền → máy thu lại, **tài khoản được hoàn**?
:::
## Chính sách kiểm thử
Vì không test hết được, tổ chức đặt mức tối thiểu: mọi chức năng truy cập qua menu; các tổ hợp chức năng trong cùng menu; mọi chức năng có nhập liệu phải thử cả đầu vào đúng và sai.
???
Q: Ba loại lỗi giao diện?
A: Sử dụng sai, hiểu sai, lỗi định thời gian.
Q: Vì sao mọi unit test đều xanh mà hệ thống vẫn hỏng?
A: Unit test không kiểm giả định giữa các phần: thứ tự tham số, đơn vị, thời điểm, hành vi nổi lên khi tương tác.

@@ id: tdd
sec: test
title: TDD và kiểm thử hồi quy
week: T13
short: Vòng đỏ – xanh – refactor, chạy tay một ví dụ, và vì sao test cũ phải chạy lại.
tags: test-driven development red green refactor regression
src: 09 – Kiểm thử | S/09-Testing.pdf | 46
---
## Viết test trước khi viết mã
:::lab graph Chu trình TDD
size 720 230
n a 10 80 130 56 top | Chọn chức năng\nnhỏ | Cài được trong vài phút.
n b 190 80 120 56 top | Viết test | Lúc này chưa có mã. Viết test buộc bạn hiểu rõ yêu cầu.
n c 360 80 120 56 sec | Chạy test | Chạy **tất cả** test, cũ lẫn mới.
n d 550 80 150 56 top | Cài đặt và\nrefactor | Viết ít mã nhất để xanh, rồi dọn cho gọn.
e a>b
e b>c
e c>d bend=-18 | đỏ
e d>c bend=-18
e c>a bend=62 | xanh
s a b a>b | Chọn việc nhỏ, viết test.
s c b>c | Chạy: phải **đỏ**. Nếu xanh ngay thì test chưa kiểm được gì mới.
s d c>d | Cài đặt tối thiểu.
s c d>c | Chạy lại đến khi xanh.
s a c>a | Sang chức năng kế tiếp.
:::
::::tabs Ví dụ: hàm fizz(n)
== 1. Đỏ
```java
@Test void boi3() { assertEquals("Fizz", fizz(3)); }
// lỗi biên dịch: chưa có fizz()
```
== 2. Xanh
```java
String fizz(int n) { return "Fizz"; }   // ít mã nhất có thể!
```
Trông ngớ ngẩn, nhưng nó cho thấy bộ test còn thiếu.
== 3. Đỏ tiếp
```java
@Test void soThuong() { assertEquals("4", fizz(4)); }
// mong đợi "4", nhận "Fizz"
```
== 4. Xanh
```java
String fizz(int n) { return n % 3 == 0 ? "Fizz" : String.valueOf(n); }
```
== 5. Refactor
Đổi tên, tách hàm… và chạy lại cả hai test. Test xanh cho phép bạn sửa mạnh tay mà không sợ.
::::
## Bốn lợi ích
**Bao phủ mã** (đoạn nào cũng có test) · **Hồi quy** (bộ test lớn dần) · **Dễ tìm lỗi** (hỏng thì lỗi nằm trong vài dòng vừa viết) · **Tài liệu sống** (test mô tả mã phải làm gì).
## Kiểm thử hồi quy
Kiểm rằng thay đổi mới **không phá thứ đang chạy**. Làm tay rất tốn; tự động thì mỗi thay đổi chạy lại toàn bộ, và phải xanh hết mới được chấp nhận.
:::lab choose TDD trong thực tế
? Test mới viết xong, chạy lần đầu đã xanh. Nên làm gì?
- Tốt quá, đi tiếp | Có thể test sai, ví dụ quên assertion.
+ Nghi ngờ test: cố tình làm hỏng mã xem test có đỏ không | Đúng: một test chưa từng đỏ là test chưa được kiểm chứng.
? Người dùng báo một lỗi. Bước đầu tiên?
- Sửa mã ngay | Không có gì ngăn lỗi quay lại.
+ Viết một test tái hiện lỗi (đỏ), rồi sửa cho xanh | Lỗi này từ nay được canh vĩnh viễn.
:::
> TDD khó áp dụng cho giao diện đồ họa, mã đa luồng, và khi tái sử dụng lượng lớn mã cũ không có test. TDD cũng không thay cho kiểm thử hệ thống.
???
Q: Mô tả chu trình TDD.
A: Nhận diện chức năng nhỏ → viết test → chạy test (thất bại) → cài đặt và refactor → chạy lại đến khi mọi test thành công → chức năng tiếp theo.
Q: Kiểm thử hồi quy là gì, vì sao cần tự động?
A: Chạy lại các test cũ để chắc rằng thay đổi không phá chức năng đang có. Lặp lại sau mỗi thay đổi nên làm tay rất tốn kém.

@@ id: release-user
sec: test
title: Kiểm thử release và người dùng
week: T13
short: Hộp đen theo yêu cầu và kịch bản, hiệu năng và stress, alpha/beta/acceptance, V-model.
tags: release testing black box performance stress alpha beta acceptance v-model
src: 09 – Kiểm thử | S/09-Testing.pdf | 51
---
## Kiểm thử bản release
Bản sẽ rời khỏi tay nhóm phát triển. Do **nhóm khác** làm; là **hộp đen** (test chỉ lấy từ đặc tả); mục tiêu là *thuyết phục rằng đủ tốt để dùng*. System testing do nhóm phát triển làm thì nhằm **tìm lỗi**.
### Dựa trên yêu cầu
Yêu cầu Mentcare: *“Nếu bệnh nhân dị ứng một loại thuốc, kê thuốc đó phải hiện cảnh báo. Nếu bác sĩ bỏ qua cảnh báo, phải nêu lý do.”* Một yêu cầu, **nhiều** test:
:::lab cards Bạn nghĩ ra được mấy test? Lật để so
Test 1 | Bệnh nhân **không** dị ứng gì → kê thuốc → **không** có cảnh báo.
Test 2 | Dị ứng một thuốc → kê thuốc đó → có cảnh báo.
Test 3 | Dị ứng hai thuốc → kê **từng** thuốc → cảnh báo đúng cho từng thuốc.
Test 4 | Dị ứng hai thuốc → kê **cả hai cùng lúc** → hiện hai cảnh báo.
Test 5 | Có cảnh báo, bác sĩ bỏ qua → hệ thống **bắt nhập lý do**.
:::
### Dựa trên kịch bản
Một câu chuyện dùng thật đi qua nhiều chức năng: y tá đăng nhập → tải hồ sơ về máy → đi thăm bệnh → ghi chú → tải lên. Một kịch bản kiểm nhiều yêu cầu **và tổ hợp của chúng**.
### Hiệu năng và stress
:::lab load Tăng tải đến khi gãy
:::
**Performance test** tăng dần tải đến mức thiết kế. **Stress test** cố ý vượt quá, để xem hỏng thế nào (không được mất dữ liệu) và làm lộ lỗi chỉ xuất hiện khi tải cao.
## Kiểm thử người dùng
Cần thiết kể cả khi release test đã kỹ, vì môi trường của người dùng **không thể tái tạo** trong phòng lab.
| | Alpha | Beta | Acceptance |
| Ở đâu | Nơi phát triển | Nơi người dùng | Nơi khách hàng |
| Ai | Người dùng chọn lọc + nhóm phát triển | Nhiều người dùng bên ngoài | Khách hàng đặt hàng |
| Để | Phát hiện sớm vấn đề thực tế | Lộ lỗi trong nhiều môi trường | **Quyết định nhận hay không** |
:::lab order Sáu bước acceptance testing
Định nghĩa tiêu chí chấp nhận | Lý tưởng là có trong hợp đồng.
Lập kế hoạch kiểm thử | Tài nguyên, thời gian, độ phủ.
Tạo các acceptance test | Cả chức năng lẫn phi chức năng.
Chạy các test | Lý tưởng là trên môi trường thật.
Thương lượng kết quả | Hiếm khi mọi test đều qua: bàn xem lỗi nào chấp nhận được.
Chấp nhận hoặc từ chối | Có thể nhận kèm điều kiện sửa.
:::
Trong Agile, khách là thành viên nhóm nên acceptance test nằm luôn trong từng vòng lặp, không có pha riêng.
## V-model: mỗi pha thiết kế có một pha test
:::lab graph Bấm từng cặp
size 780 330
n a 10 10 160 44 top | Yêu cầu người dùng | Đẻ ra kế hoạch **acceptance test**.
n b 90 85 160 44 top | Đặc tả hệ thống | Đẻ ra kế hoạch **system test**.
n c 170 160 160 44 top | Thiết kế hệ thống | Đẻ ra kế hoạch **integration test**.
n d 310 270 160 44 sec | Mã + unit test | Đáy của chữ V.
n e 450 160 160 44 box | Integration test | Kiểm các phần ghép theo **thiết kế**.
n f 530 85 160 44 box | System test | Kiểm cả hệ thống theo **đặc tả**.
n g 610 10 160 44 box | Acceptance test | Kiểm theo **nhu cầu** của khách.
e a>b
e b>c
e c>d
e d>e
e e>f
e f>g
e a>g dash | kế hoạch acceptance test
e b>f dash | kế hoạch system test
e c>e dash
s a g a>g | Viết yêu cầu xong là viết được acceptance test, dù chưa có dòng mã nào.
s b f b>f | Đặc tả ↔ system test.
s c e c>e | Thiết kế ↔ integration test.
s d | Lập trình viên tự lo unit test.
:::
???
Q: Release testing khác system testing thế nào?
A: Do nhóm không tham gia phát triển thực hiện; nhằm chứng tỏ hệ thống đáp ứng yêu cầu và đủ tốt để dùng (validation), còn system testing tập trung tìm lỗi (defect testing).
Q: Phân biệt alpha, beta, acceptance testing.
A: Alpha: người dùng thử cùng nhóm phát triển tại nơi phát triển. Beta: phát hành cho người dùng thử trong môi trường của họ. Acceptance: khách hàng test để quyết định có nhận hệ thống không.

@@ id: test-ai
sec: test
title: Kiểm thử với sự hỗ trợ của AI
week: T13
short: Dùng AI sinh test case, viết E2E, so ảnh giao diện, và cách kiểm tra lại thứ AI viết.
tags: AI playwright cypress e2e visual testing robots.txt edge case
src: Kiểm thử với AI (pptx năm nay) | S/Testing With AI Assist.pptx
---
## Bốn chỗ AI giúp được
1. **Sinh test case** từ user story: yêu cầu chia rõ luồng chính, luồng lỗi, trường hợp biên; đưa 1–2 test mẫu để ra đúng định dạng.
2. **Viết test E2E** với Playwright hoặc Cypress từ mô tả luồng; agent có thể tự mở trang, chụp màn hình, đọc console, sửa script khi giao diện đổi.
3. **Visual testing**: so ảnh chụp giữa các bản build để bắt vỡ layout, đè chữ.
4. **Kiểm tra robots.txt** xem có chặn nhầm bot AI (GPTBot, ClaudeBot…) nếu bạn muốn trang được trợ lý AI đọc.
## Prompt tồi và prompt tốt
::::tabs
== Tồi
```text
Viết test cho chức năng đăng nhập.
```
AI phải tự đoán quy tắc, rồi viết test cho quy tắc nó tự đoán.
== Tốt
```text
User story: Là khách, tôi đăng nhập bằng email và mật khẩu.
Tiêu chí chấp nhận:
- Sai 5 lần liên tiếp thì khóa 15 phút.
- Thông báo lỗi không tiết lộ email có tồn tại hay không.
Hãy sinh test case, chia 3 nhóm: positive, negative, edge
(để trống, ký tự đặc biệt, quá độ dài, hết phiên).
Bảng gồm: ID | Điều kiện trước | Bước | Dữ liệu | Mong đợi.
Mẫu: TC-01 | Đã có tài khoản a@x.vn | Nhập đúng | … | Vào trang chủ
Chỗ nào tiêu chí chưa rõ thì HỎI, đừng tự giả định.
```
== Script Playwright
```javascript
test('sai mật khẩu thì báo lỗi chung', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('a@x.vn');
  await page.getByLabel('Mật khẩu').fill('sai-roi');
  await page.getByRole('button', { name: 'Đăng nhập' }).click();
  await expect(page.getByRole('alert'))
    .toHaveText('Email hoặc mật khẩu không đúng');
});
```
::::
## Bẫy lớn nhất: test chép lại mã
Đưa AI đoạn **mã** và bảo “viết test” thì nó dễ khẳng định **những gì mã đang làm**, kể cả khi mã sai. Test xanh, lỗi được đóng dấu thành “đúng”.
> Nguồn của kết quả mong đợi phải là **đặc tả**, không phải mã.
:::lab choose Đánh giá test do AI viết
? AI sinh 40 test cho generate_grading, tất cả xanh. Kiểm tra chất lượng thế nào?
- 40 test là nhiều, chấp nhận | Số lượng không nói lên gì.
+ Cố tình gài lỗi vào mã (đổi ≥ 70 thành > 70) xem có test nào đỏ | Đúng: đây là mutation testing, giống phần săn lỗi ở [bài phân vùng](#/t/phan-vung).
- Nhờ AI chấm | Nên dùng thêm, nhưng cần bằng chứng khách quan.
? AI viết `assertNotNull(result)` cho hàm tính lương.
+ Đòi assertion trên giá trị cụ thể lấy từ quy định lương | Khác null không có nghĩa là đúng.
- Được, vì có assertion | Hàm trả về 0 đồng vẫn qua.
:::
???
Q: Rủi ro khi để AI viết test trực tiếp từ mã nguồn?
A: Test xác nhận hành vi hiện tại của mã, kể cả lỗi, vì kết quả mong đợi không lấy từ đặc tả.
Q: Visual testing bắt được lỗi gì mà test logic bỏ qua?
A: Vỡ bố cục, chữ đè nhau, sai màu, sai kích thước trên các thiết bị.
