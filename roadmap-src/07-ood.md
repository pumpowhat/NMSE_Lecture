@@ id: quy-trinh-ood
sec: ood
title: Quy trình thiết kế hướng đối tượng
week: T10
short: Năm giai đoạn đi qua cùng một ví dụ: trạm thời tiết; OOA khác OOD ở đâu.
tags: OOD OOA weather station class identification interface subsystem
src: 07 – Thiết kế hướng đối tượng | S/07-OODesign.pdf | 5
src: Sommerville, chương 7 | D/SE10_IS_chapter7.pdf
src: Thành phần thiết kế phần mềm (pptx) | D/Architecture/Software Design.pptx | 2
---
## Vì sao hướng đối tượng dễ thay đổi?
Đối tượng gói **trạng thái và thao tác trên trạng thái đó** vào một chỗ. Đổi cách cài đặt bên trong không ảnh hưởng nơi khác, miễn giao diện giữ nguyên. Lớp thường ứng với thứ có thật nên dễ hiểu.
| | OOA (phân tích) | OOD (thiết kế) |
| Hỏi | Bài toán là gì (WHAT) | Giải thế nào (HOW) |
| Lớp | Khái niệm miền: Bệnh nhân, Đơn thuốc | Thêm lớp kỹ thuật: Repository, Controller |
| Phụ thuộc công nghệ | Không | Có |

## Năm giai đoạn trên trạm thời tiết
::::tabs Đi lần lượt từng tab
== 1. Ngữ cảnh
:::lab graph Ai nói chuyện với trạm thời tiết?
size 640 220
n w 400 85 180 54 sec | Trạm thời tiết | Có rất nhiều trạm, đặt nơi hẻo lánh.
n i 40 10 200 50 box | Hệ thống thông tin thời tiết | Xin báo cáo thời tiết và trạng thái.
n c 40 85 200 50 box | Hệ thống điều khiển | Khởi động lại, tắt, cấu hình, tiết kiệm điện từ xa.
n s 40 160 200 50 box | Vệ tinh | Đường truyền, vì ở nơi hẻo lánh không có mạng.
e i>w none m1=1 m2=1..n
e c>w none m1=1 m2=1..n
e s>w none m1=1 m2=1..n
:::
Use case: Report weather, Report status, Restart, Shutdown, Reconfigure, Powersave, Remote control.
== 2. Kiến trúc
Sáu hệ thống con: Fault manager, Configuration manager, Power manager, Communications, Data collection, Instruments. Chúng **phát thông điệp lên một đường truyền chung**; hệ thống con nào quan tâm thì nhận. Thêm hệ thống con mới mà không sửa cái cũ.
== 3. Tìm lớp
:::lab graph Các lớp chính
size 760 330
n w 60 10 270 158 class | WeatherStation\n--\nidentifier\n--\nreportWeather()\nreportStatus()\npowerSave(instruments)\nreconfigure(commands)\nrestart() / shutdown() | Mặt tiền của cả trạm. Các thao tác lấy **thẳng từ use case**.
n d 430 10 250 146 class | WeatherData\n--\nairTemperatures\nwindSpeeds, windDirections\npressures, rainfall\n--\ncollect()\nsummarize() | Gom số liệu và tóm tắt trước khi gửi.
n t 30 225 200 96 class | GroundThermometer\n--\ngt_Ident, temperature\n--\nget() / test() | Lớp phần cứng, tìm từ danh từ hữu hình.
n a 280 225 200 96 class | Anemometer\n--\nan_Ident, windSpeed\n--\nget() / test() | Đo gió.
n b 530 225 200 96 class | Barometer\n--\nbar_Ident, pressure\n--\nget() / test() | Đo áp suất. Ba lớp có chung `get()`, `test()` và mã định danh → nên có lớp cha **Instrument**.
:::
== 4. Mô hình thiết kế
- Mô hình **hệ thống con** (tĩnh): gom đối tượng liên quan.
- Mô hình **tuần tự** (động): thứ tự tương tác.
- Mô hình **trạng thái** (động): một đối tượng đổi trạng thái theo sự kiện.
== 5. Giao diện
Định nghĩa rõ để các nhóm làm song song, **không lộ cách biểu diễn dữ liệu**. Một đối tượng có thể có nhiều giao diện:
```java
interface Reporting {
    WReport weatherReport(WSIdent id);
    SReport statusReport(WSIdent id);
}
interface RemoteControl {
    IStatus startInstrument(Instrument i);
    IStatus stopInstrument(Instrument i);
    IStatus collectData(Instrument i);
    String  provideData(Instrument i);
}
```
::::
## Tìm lớp: ba cách
1. **Phân tích ngữ pháp**: danh từ → lớp/thuộc tính; động từ → thao tác.
2. **Vật hữu hình** trong miền: nhiệt kế, trạm.
3. **Theo kịch bản**: ai cần có mặt để kịch bản chạy?
:::lab sort “Thư viện cho độc giả mượn sách. Mỗi phiếu mượn ghi ngày mượn. Hệ thống gửi email nhắc trả.”
C: Lớp
A: Thuộc tính
M: Thao tác
- độc giả | C | Có dữ liệu và hành vi riêng.
- phiếu mượn | C | Nối độc giả với sách và giữ ngày mượn.
- ngày mượn | A | Một giá trị thuộc phiếu mượn.
- mượn | M | Động từ.
- gửi nhắc trả | M | Hành động.
- sách | C | Thực thể trung tâm. Để ý: “đầu sách” và “cuốn sách cụ thể” nên là hai lớp.
:::
> Không có công thức đúng ngay lần đầu. Phân tích ngữ pháp chỉ cho danh sách ứng viên; bạn sẽ bỏ bớt và thêm vào sau.
???
Q: Năm giai đoạn thiết kế hướng đối tượng?
A: Định nghĩa ngữ cảnh và tương tác; thiết kế kiến trúc; nhận diện đối tượng chính; phát triển mô hình thiết kế; đặc tả giao diện.
Q: Vì sao không để cách biểu diễn dữ liệu trong đặc tả giao diện?
A: Để có thể đổi cách biểu diễn bên trong mà không ảnh hưởng đối tượng đang sử dụng (che giấu thông tin).

@@ id: solid
sec: ood
title: Năm nguyên lý SOLID
week: T10
short: Mỗi nguyên lý một ví dụ mã sai và đúng, cùng cách nhận ra vi phạm.
tags: SOLID SRP OCP LSP ISP DIP dependency inversion
src: Thành phần thiết kế phần mềm (pptx) | D/Architecture/Software Design.pptx | 4
---
## Mục tiêu chung
Khi yêu cầu đổi, **sửa ít chỗ nhất và không làm hỏng chỗ khác**. Mỗi nguyên lý chặn một kiểu “kéo theo”.
### S – Single Responsibility: một lớp, một lý do để thay đổi
::::tabs
== Sai
```java
class Invoice {
    double total() { /* tính tiền */ }
    void print()   { /* định dạng in */ }
    void save()    { /* ghi SQL */ }
}
```
Ba người có thể bắt sửa lớp này: kế toán, thiết kế, quản trị CSDL.
== Đúng
```java
class Invoice           { double total() { /* … */ } }
class InvoicePrinter    { void print(Invoice i) { /* … */ } }
class InvoiceRepository { void save(Invoice i)  { /* … */ } }
```
::::
### O – Open/Closed: mở để mở rộng, đóng để sửa đổi
::::tabs
== Sai
```java
double area(Object s) {
    if (s instanceof Circle c) return Math.PI * c.r * c.r;
    if (s instanceof Square q) return q.a * q.a;
    throw new IllegalArgumentException();   // thêm hình = sửa hàm này
}
```
== Đúng
```java
interface Shape { double area(); }
record Circle(double r) implements Shape { public double area() { return Math.PI * r * r; } }
record Square(double a) implements Shape { public double area() { return a * a; } }
// thêm Triangle: viết lớp mới, không đụng mã cũ
```
::::
### L – Liskov Substitution: con thay được cho cha
::::tabs
== Sai
```java
class Bird { void fly() { /* … */ } }
class Penguin extends Bird {
    void fly() { throw new UnsupportedOperationException(); }
}
```
Mã nào nhận `Bird` rồi gọi `fly()` sẽ sập khi gặp chim cánh cụt.
== Đúng
```java
interface Bird { void eat(); }
interface FlyingBird extends Bird { void fly(); }
class Penguin implements Bird       { public void eat() { } }
class Sparrow implements FlyingBird { public void eat() { } public void fly() { } }
```
::::
### I – Interface Segregation: đừng ép cài thứ không dùng
::::tabs
== Sai
```java
interface Machine { void print(); void scan(); void fax(); }
class OldPrinter implements Machine {
    public void print() { }
    public void scan() { throw new RuntimeException(); }
    public void fax()  { throw new RuntimeException(); }
}
```
== Đúng
```java
interface Printer { void print(); }
interface Scanner { void scan(); }
class OldPrinter implements Printer { public void print() { } }
```
Hai giao diện Reporting và RemoteControl của trạm thời tiết chính là nguyên lý này.
::::
### D – Dependency Inversion: phụ thuộc vào trừu tượng
::::tabs
== Sai
```java
class UserService {
    private MySqlRepository repo = new MySqlRepository();   // dính chặt
}
```
== Đúng
```java
class UserService {
    private final UserRepository repo;                      // interface
    UserService(UserRepository repo) { this.repo = repo; }  // tiêm từ ngoài
}
```
Test được với repository giả, đổi CSDL không sửa service. Xem [demo 3 tầng](#/t/mvc-layer).
::::
:::lab sort Vi phạm nguyên lý nào?
S: S
O: O
L: L
I: I
D: D
- Thêm phương thức thanh toán mới phải thêm một nhánh `if` trong hàm `pay()` | O | Phải sửa mã cũ để mở rộng.
- `ReadOnlyList` kế thừa `List` nhưng `add()` ném ngoại lệ | L | Không thay được cho lớp cha.
- Lớp `Controller` tự `new SmtpMailer()` | D | Phụ thuộc lớp cụ thể.
- Lớp `User` vừa kiểm tra mật khẩu vừa gửi email vừa vẽ avatar | S | Nhiều lý do để thay đổi.
- Muốn làm `Worker` phải cài cả `eat()` cho robot | I | Interface quá béo.
:::
! SOLID là công cụ, không phải luật. Áp dụng cả năm cho script 50 dòng thì vi phạm KISS (bài sau).
???
Q: Phát biểu nguyên lý D và lợi ích khi kiểm thử.
A: Module cấp cao không phụ thuộc module cấp thấp; cả hai phụ thuộc vào trừu tượng. Khi test có thể thay phần phụ thuộc bằng đối tượng giả qua interface.
Q: Vì sao Square kế thừa Rectangle thường bị coi là vi phạm Liskov?
A: Rectangle cho phép đặt chiều rộng, cao độc lập; Square không giữ được hành vi đó nên mã dùng Rectangle có thể sai khi nhận Square.

@@ id: nguyen-ly
sec: ood
title: DRY, KISS, YAGNI và composition
week: T10
short: Những nguyên tắc giữ mã đơn giản, và khi nào chúng kéo ngược nhau.
tags: DRY KISS YAGNI composition over inheritance law of demeter GRASP convention
src: Thành phần thiết kế phần mềm (pptx) | D/Architecture/Software Design.pptx | 7
---
::::tabs Bốn nguyên tắc
== DRY
**Don't Repeat Yourself**: mỗi *kiến thức* chỉ nằm ở một chỗ.
```java
// Sai: mức VAT nằm ở 2 nơi, đổi luật là sót một
double a = price * 1.08;
double b = shipping * 1.08;
// Đúng
double withVat(double x) { return x * (1 + VAT); }
```
Hai đoạn mã giống nhau **tình cờ** (tuổi tối thiểu 18, số cột 18) thì đừng gộp.
== KISS
**Keep It Simple**: cách đơn giản nhất thường tốt nhất.
```java
// Rối
boolean isEven(int n) {
    String s = Integer.toBinaryString(n);
    return s.charAt(s.length() - 1) == '0' ? true : false;
}
// Đơn giản
boolean isEven(int n) { return n % 2 == 0; }
```
== YAGNI
**You Aren't Gonna Need It**: chưa cần thì chưa làm. Game mới có một nhân vật đi bộ thì đừng viết sẵn hệ thống lên cấp, kỹ năng, bang hội. Khi cần, refactor rồi thêm.
Cái giá của làm trước: tốn công viết, tốn công bảo trì, và thường đoán sai nhu cầu.
== Composition over Inheritance
Ghép đối tượng thay vì xếp cây kế thừa.
```java
interface MoveStyle { void move(); }
class Duck {
    private MoveStyle style;                 // có một cách di chuyển
    Duck(MoveStyle s) { style = s; }
    void setStyle(MoveStyle s) { style = s; } // đổi lúc đang chạy
    void move() { style.move(); }
}
```
Với kế thừa, “vịt bơi, vịt bay, vịt vừa bơi vừa bay, vịt đồ chơi” cần cả rừng lớp con. Với composition chỉ cần đổi phần ghép.
::::
## Vài nguyên tắc nữa
:::lab cards Lật thẻ
Law of Demeter | “Chỉ nói chuyện với bạn thân.” `order.getCustomer().getAddress().getCity()` khiến Order biết quá nhiều; nên có `order.shippingCity()`.
Convention over Configuration | Theo quy ước có sẵn thì khỏi cấu hình: `UsersController` tự ứng với `/api/users`.
GRASP: Information Expert | Giao việc cho lớp **có đủ thông tin**: `Order` tính tổng tiền vì nó giữ các dòng hàng.
GRASP: Low coupling, High cohesion | Ít phụ thuộc giữa các lớp; mỗi lớp tập trung vào việc liên quan chặt với nhau.
:::
:::lab choose Khi các nguyên tắc kéo ngược nhau
? Hai màn hình có đoạn kiểm tra email giống hệt nhau.
+ Tách thành một hàm dùng chung | Cùng một kiến thức (“email hợp lệ là gì”): DRY áp dụng đúng.
- Để nguyên, vì KISS | Khi quy tắc đổi sẽ phải nhớ sửa hai nơi.
? Khách nói “biết đâu sau này bán ra nước ngoài”. Có làm đa tiền tệ ngay không?
- Có, làm luôn cho trọn | YAGNI: chưa có yêu cầu thật.
+ Chưa, nhưng gom việc xử lý tiền vào một lớp Money | Vừa đủ: đơn giản hiện tại mà không tự chặn đường sau này.
:::
???
Q: DRY nói về mã giống nhau hay kiến thức giống nhau?
A: Kiến thức. Hai đoạn mã trùng nhưng thay đổi vì lý do khác nhau thì không nên gộp.
Q: Ưu điểm của composition so với kế thừa?
A: Linh hoạt, đổi hành vi được lúc chạy, tránh cây kế thừa sâu và lớp con mong manh khi lớp cha thay đổi.

@@ id: pattern
sec: ood
title: Mẫu thiết kế
week: T10
short: Bốn phần của một mẫu; Observer chạy thật; Façade, Iterator, Decorator.
tags: design pattern observer facade iterator decorator subject
src: 07 – Thiết kế hướng đối tượng | S/07-OODesign.pdf | 34
---
## Mẫu là gì?
Mô tả một **vấn đề hay gặp** và **điểm cốt lõi của giải pháp**, đủ trừu tượng để dùng lại. Không phải đoạn mã chép vào. Một mẫu gồm bốn phần: **tên, mô tả vấn đề, mô tả giải pháp, hệ quả** (được gì, mất gì).

## Observer
**Vấn đề**: nhiều nơi hiển thị cùng một trạng thái; trạng thái đổi thì mọi nơi phải cập nhật.
:::lab observer Kéo giá trị, xem ai được báo
:::
:::lab graph Cấu trúc UML
size 740 300
n s 60 10 230 110 class | Subject\n--\nattach(Observer)\ndetach(Observer)\nnotify() | `notify()`: với mỗi observer, gọi `update()`. Chỉ biết Observer, không biết lớp cụ thể.
n o 470 30 200 70 class | «interface» Observer\n--\nupdate() | Hợp đồng duy nhất giữa hai phía.
n cs 60 190 230 90 class | ConcreteSubject\n--\nsubjectState\n--\ngetState() | Giữ trạng thái thật (40, 25, 15, 20).
n co 460 190 220 90 class | ConcreteObserver\n--\nobserverState\n--\nupdate() | `update()`: gọi `subject.getState()` rồi vẽ lại.
e s>o | observers *
e cs>s tri
e co>o tri dash
e co>cs | subject
:::
**Hệ quả**: ít phụ thuộc (tốt); nhưng Subject không biết gì về observer nên **khó tối ưu**, và một thay đổi có thể kéo theo chuỗi cập nhật thừa. Hãy để ý log bên trên khi kéo thanh.
## Ba mẫu khác trong slide
::::tabs
== Façade
Một giao diện đơn giản che cả hệ thống con phức tạp.
```java
class CheckoutFacade {
    void buy(Cart c) { stock.reserve(c); payment.charge(c); shipping.book(c); }
}
```
Dấu hiệu cần dùng: nơi gọi phải nhớ gọi 5 lớp theo đúng thứ tự.
== Iterator
Duyệt tập hợp mà không cần biết bên trong là mảng, danh sách hay cây.
```java
for (Student s : studentClass) { … }   // nhờ Iterable/Iterator
```
== Decorator
Thêm khả năng cho đối tượng **lúc đang chạy**, bằng cách bọc nó lại.
```java
Coffee c = new Sugar(new Milk(new Espresso()));
c.cost();   // Sugar cộng thêm vào Milk cộng thêm vào Espresso
```
Khác kế thừa: 3 topping tạo mọi tổ hợp chỉ với 3 lớp, thay vì 8 lớp con.
::::
:::lab sort Tình huống nào, mẫu nào?
O: Observer
F: Façade
I: Iterator
D: Decorator
- Giá cổ phiếu đổi, biểu đồ và bảng giá cùng cập nhật | O | Nhiều hiển thị cho một trạng thái.
- Thêm nén rồi thêm mã hóa cho luồng ghi file, tùy cấu hình | D | Bọc thêm tính năng lúc chạy.
- Thư viện xử lý video có 30 lớp, bạn chỉ cần `convert(file)` | F | Giao diện đơn giản cho hệ thống con.
- Duyệt cây thư mục như duyệt danh sách | I | Che cách cài đặt tập hợp.
:::
???
Q: Bốn thành phần mô tả một mẫu thiết kế?
A: Tên, mô tả vấn đề, mô tả giải pháp, hệ quả.
Q: Nêu một nhược điểm của Observer.
A: Có thể gây chuỗi cập nhật không cần thiết; khó tối ưu hiệu năng hiển thị vì Subject không biết chi tiết các Observer.

@@ id: cai-dat
sec: ood
title: Các vấn đề khi cài đặt
week: T10
short: Bốn mức tái sử dụng và cái giá, quản lý cấu hình với Git, phát triển host–target.
tags: reuse configuration management version control host target git
src: 07 – Thiết kế hướng đối tượng | S/07-OODesign.pdf | 43
---
## Tái sử dụng ở bốn mức
| Mức | Dùng lại gì | Ví dụ |
| Trừu tượng | Kiến thức | Mẫu thiết kế, mẫu kiến trúc |
| Đối tượng | Lớp trong thư viện | Thư viện xử lý ngày giờ, JSON |
| Component | Nhóm lớp hoạt động cùng nhau | Framework giao diện |
| Hệ thống | Cả ứng dụng, thường cần cấu hình | ERP, CMS |
**Cái giá**: thời gian tìm và đánh giá; tiền mua; công sửa đổi, cấu hình; công tích hợp với phần còn lại.
:::lab choose Có nên dùng thư viện này?
? Cần đệm chuỗi bên trái cho đủ 5 ký tự. Có thư viện 1 hàm trên mạng.
+ Tự viết hoặc dùng hàm có sẵn của ngôn ngữ | Mỗi phụ thuộc là một rủi ro. Năm 2016, một gói nhỏ tên left-pad bị gỡ khỏi npm làm hỏng hàng nghìn bản build.
- Cài thư viện | Lợi ích quá nhỏ so với phụ thuộc thêm vào.
? Cần mã hóa mật khẩu người dùng.
- Tự viết thuật toán để khỏi phụ thuộc | Rất dễ tạo lỗ hổng.
+ Dùng thư viện chuẩn, được cộng đồng kiểm chứng | Đúng: chỗ khó và rủi ro cao là chỗ tái sử dụng có lợi nhất.
:::
## Quản lý cấu hình
Mục tiêu: ai cũng lấy được đúng mã và tài liệu, biết ai đổi gì, build được hệ thống.
:::lab sort Hoạt động nào?
V: Quản lý phiên bản
T: Tích hợp hệ thống
B: Theo dõi vấn đề
- Hai người cùng sửa một file, Git báo xung đột | V | Điều phối nhiều người cùng làm.
- Định nghĩa phiên bản component nào tạo nên bản 2.1, build tự động | T | Ghép các component thành hệ thống.
- Người dùng báo lỗi, giao cho người sửa, đóng khi xong | B | Ai đang sửa lỗi gì, sửa khi nào.
- Xem ai đã đổi dòng này tháng trước | V | Lịch sử thay đổi.
:::
## Phát triển host–target
Viết trên máy này (**host**), chạy trên máy khác (**target**): viết trên laptop, chạy trên điện thoại hoặc vi điều khiển. Hai môi trường khác nhau nên cần **mô phỏng** (emulator) và cuối cùng vẫn phải test trên thiết bị thật.
Khi quyết định triển khai component lên đâu, xét: yêu cầu phần cứng và phần mềm của component; yêu cầu sẵn sàng (đặt nhiều nơi); lượng giao tiếp giữa các component (đặt gần nhau).
> Emulator chạy tốt mà máy thật hỏng: cùng một họ lỗi với [Ariane 5](#/t/cnpm).
???
Q: Bốn mức tái sử dụng?
A: Trừu tượng, đối tượng, component, hệ thống.
Q: Ba hoạt động cơ bản của quản lý cấu hình?
A: Quản lý phiên bản, tích hợp hệ thống, theo dõi vấn đề.
