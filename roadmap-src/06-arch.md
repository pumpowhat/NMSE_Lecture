@@ id: kien-truc
sec: arch
title: Kiến trúc phần mềm và các đánh đổi
week: T9
short: Vì sao kiến trúc quyết định NFR, năm chiến thuật theo chất lượng và chỗ chúng xung đột.
tags: architecture performance security safety availability maintainability trade-off
src: 06 – Thiết kế kiến trúc | S/06-Architectural Design.pdf | 3
src: Sommerville, chương 6 | D/SE10_IS_chapter6.pdf
src: Liên kết đọc thêm về kiến trúc | S/Architecture Documents.pdf
---
## Kiến trúc trả lời câu hỏi gì?
Thiết kế kiến trúc xác định **các component chính và cách chúng giao tiếp**. Nó là cầu nối giữa yêu cầu và thiết kế chi tiết. Sửa một hàm tốn vài phút; đổi kiến trúc khi đã có 200.000 dòng mã tốn vài tháng. Vì vậy có người định nghĩa kiến trúc là *những quyết định khó đổi*.
Ba lợi ích khi viết kiến trúc ra: giao tiếp với stakeholder, phân tích NFR sớm, tái sử dụng ở quy mô lớn.

## Chức năng nằm ở component, chất lượng nằm ở kiến trúc
:::lab cards Muốn chất lượng này thì cấu trúc thế nào?
Hiệu năng (Performance) | Gom thao tác quan trọng vào **ít component lớn**, đặt cùng máy, giảm giao tiếp.
Bảo mật (Security) | **Phân tầng**, tài sản quan trọng nhất ở tầng trong cùng.
An toàn (Safety) | Gom thao tác liên quan an toàn vào **một hoặc vài** hệ thống con, dễ kiểm chứng.
Tính sẵn sàng (Availability) | Component **dư thừa** để thay thế, cập nhật mà không dừng hệ thống.
Bảo trì (Maintainability) | Component **nhỏ, độc lập**, dễ thay thế.
:::
:::lab choose Những mong muốn đánh nhau
? Khách muốn vừa nhanh tối đa vừa dễ bảo trì. Xung đột ở đâu?
+ Hiệu năng muốn ít component lớn, bảo trì muốn nhiều component nhỏ | Đúng. Cách thoát: dùng kiểu khác nhau cho các phần khác nhau; chỉ gom phần thật sự cần nhanh.
- Không xung đột, cứ viết mã tốt | Mỗi lần gọi qua ranh giới component đều có chi phí.
? Thêm máy chủ dự phòng để sẵn sàng cao ảnh hưởng gì tới bảo mật?
+ Nhiều bản sao dữ liệu hơn nên nhiều chỗ phải bảo vệ hơn | Đúng: dư thừa làm tăng bề mặt tấn công.
- Tăng bảo mật vì có dự phòng | Dự phòng giúp chống sập, không giúp chống lộ.
:::
## Các câu hỏi khi quyết định
Thiết kế kiến trúc là **chuỗi quyết định**, không phải chuỗi bước. Vài câu trong tám câu của slide 12: có kiến trúc mẫu nào dùng được? phân tán ra sao? phân rã thành module thế nào? cấu trúc nào đáp ứng NFR tốt nhất? viết tài liệu thế nào?

## Biểu đồ khối: đơn giản và gây tranh cãi
Chỉ hộp và đường nối. Dễ hiểu với mọi người, nhưng thiếu ngữ nghĩa: đường nối nghĩa là gọi hàm, gửi dữ liệu hay phụ thuộc? Dùng tốt để **thảo luận**; khi làm tài liệu, hãy ghi chú rõ loại quan hệ.
???
Q: Vì sao NFR quyết định kiến trúc nhiều hơn FR?
A: Chức năng cài được trên hầu hết cấu trúc, còn hiệu năng, bảo mật, sẵn sàng… phụ thuộc cách phân chia và giao tiếp giữa các component.
Q: Hệ thống cần sẵn sàng 99,99%. Đề xuất kiến trúc và nêu cái giá.
A: Component dư thừa, cân bằng tải, cập nhật từng phần. Giá: chi phí hạ tầng, đồng bộ dữ liệu phức tạp, bề mặt tấn công rộng hơn.

@@ id: goc-nhin
sec: arch
title: Mô hình 4+1 góc nhìn
week: T9
short: Logical, process, development, physical và scenarios: mỗi góc nhìn cho ai, dùng biểu đồ gì.
tags: 4+1 view kruchten logical process development physical deployment
src: 06 – Thiết kế kiến trúc | S/06-Architectural Design.pdf | 15
src: Kiến trúc (pptx năm nay) | S/thiet ke kien truc.pptx | 3
---
## Một hình không đủ
Bản vẽ điện, bản vẽ nước, bản phối cảnh của cùng một ngôi nhà. Phần mềm cũng vậy.
:::lab graph 4+1: bấm từng góc nhìn
size 740 290
n u 290 110 160 70 sec | +1: Scenarios\n(use case) | Vài use case quan trọng **nối và kiểm chứng** bốn góc nhìn: đi theo use case này qua cả bốn hình có thông không?
n l 40 20 220 70 top | Logical view | Cho **người dùng cuối, nhà phân tích**: các lớp, đối tượng chính. Biểu đồ: class.
n d 480 20 220 70 top | Development view | Cho **lập trình viên**: tổ chức mã nguồn, module. Biểu đồ: package, component.
n p 40 205 220 70 top | Process view | Cho **người tích hợp**: tiến trình lúc chạy, đồng thời, hiệu năng. Biểu đồ: sequence, activity, state, communication.
n h 480 205 220 70 top | Physical view | Cho **kỹ sư hệ thống**: phần mềm nằm trên máy nào. Biểu đồ: deployment.
e l>d
e l>p
e p>h
e d>h
e u>l dash none
e u>d dash none
e u>p dash none
e u>h dash none
:::
:::lab sort Câu hỏi này thuộc góc nhìn nào?
L: Logical
P: Process
D: Development
H: Physical
- Lớp Order liên quan thế nào với Book? | L | Cấu trúc khái niệm.
- Hai nhóm sửa mã có đụng nhau không? | D | Tổ chức module mã nguồn.
- CSDL chạy trên máy riêng hay chung với web server? | H | Triển khai.
- Hai yêu cầu đặt cùng cuốn sách cuối cùng đến đồng thời thì sao? | P | Hành vi lúc chạy, đồng thời.
- Thư viện dùng chung nằm ở package nào? | D | Cấu trúc mã.
:::
> Đồ án PA#3 thường yêu cầu trình bày kiến trúc. Chọn hai use case quan trọng nhất rồi lần chúng qua cả bốn góc nhìn: đó là cách nhanh nhất để lộ chỗ mâu thuẫn.
???
Q: “+1” trong 4+1 là gì, vai trò?
A: Scenarios/use case: liên kết và kiểm chứng bốn góc nhìn còn lại.
Q: Góc nhìn nào cho thấy máy chủ và mạng?
A: Physical (deployment) view.

@@ id: mvc-layer
sec: arch
title: MVC và kiến trúc phân tầng
week: T9
short: Luồng một cú bấm trong MVC, luật của phân tầng, và demo 3 tầng C# trong tài liệu môn học.
tags: MVC layered 3-layer repository dependency injection controller service C#
src: 06 – Thiết kế kiến trúc | S/06-Architectural Design.pdf | 21
src: Mã nguồn demo 3 tầng (C#) | D/3 layer demo.zip
---
## MVC: tách dữ liệu khỏi cách hiển thị
:::lab graph Một cú bấm đi qua MVC
size 700 300
n c 40 30 200 80 top | Controller | Nhận hành động người dùng, đổi thành cập nhật model, chọn view.
n v 460 30 200 80 top | View | Hiển thị model, gửi sự kiện người dùng cho controller.
n m 250 200 200 80 sec | Model | Trạng thái và nghiệp vụ. **Không biết** view nào đang hiển thị mình.
e c>v bend=-14 | chọn view
e v>c bend=-14 | sự kiện người dùng
e c>m | thay đổi trạng thái
e v>m bend=14 | truy vấn trạng thái
e m>v bend=14 dash | báo thay đổi
s v c v>c | Người dùng bấm “Thêm vào giỏ”. View chuyển sự kiện cho controller.
s c m c>m | Controller kiểm tra và yêu cầu model thêm hàng.
s m v m>v | Model đổi, thông báo cho các view (mẫu Observer).
s v m v>m | View hỏi lại dữ liệu và vẽ lại.
s c v c>v | Nếu cần, controller chuyển sang view khác, ví dụ trang giỏ hàng.
:::
- **Dùng khi**: có nhiều cách xem và tương tác với cùng dữ liệu, hoặc chưa biết tương lai cần gì.
- **Được**: dữ liệu và hiển thị thay đổi độc lập.
- **Mất**: thêm mã, phức tạp không cần thiết khi ứng dụng đơn giản.

## Phân tầng: mỗi tầng chỉ dựa vào tầng dưới
:::lab graph Kiến trúc phân tầng tổng quát
size 640 280
trace on
n a 60 10 520 46 top | Giao diện người dùng | Đổi giao diện web sang mobile: các tầng dưới không đổi.
n b 60 76 520 46 top | Quản lý giao diện, xác thực, phân quyền | Chặn người không có quyền trước khi vào nghiệp vụ.
n c 60 142 520 46 top | Nghiệp vụ, chức năng ứng dụng, tiện ích | Phần lõi, giá trị nhất.
n d 60 208 520 46 box | Hỗ trợ hệ thống: OS, CSDL | Dịch vụ nền.
e a>b
e b>c
e c>d
:::
- **Dùng khi**: xây trên hệ thống có sẵn; nhiều nhóm, mỗi nhóm một tầng; cần bảo mật nhiều mức.
- **Được**: thay cả tầng miễn giữ nguyên interface.
- **Mất**: khó tách tầng sạch; tầng trên đôi khi phải “nhảy cóc”; hiệu năng giảm vì đi qua nhiều tầng.

## Demo 3 tầng trong tài liệu môn học
:::seq PUT /api/users/5
Client | UsersController | UserService | MemoryRepository
Client -> UsersController: PUT /api/users/5 {…}
UsersController -> UsersController: map sang User, gán Id = 5
UsersController -> UserService: UpdateUser(user)
UserService -> MemoryRepository: Update(user)
MemoryRepository --> UserService: false (không tìm thấy)
UserService --> UsersController: false
UsersController --> Client: 404 Not Found
:::
::::tabs Mã thật của demo (rút gọn)
== Controller
```csharp
public class UsersController : ControllerBase {
    private readonly IUserService _userService;
    public UsersController(IUserService userService) { _userService = userService; }

    [HttpPut("{id}")]
    public IActionResult Put(int id, [FromBody] UserUpdateModel m) {
        var user = Mapper.Map<User>(m);
        user.Id = id;
        return _userService.UpdateUser(user) ? NoContent() : (IActionResult)NotFound();
    }
}
```
Chỉ lo chuyện HTTP: đọc đầu vào, chọn mã trạng thái.
== Service
```csharp
public class UserService : IUserService {
    private IRepository<User> _userRepository;
    public UserService(IRepository<User> r) { _userRepository = r; }
    public bool UpdateUser(User user) { return _userRepository.Update(user); }
}
```
Nơi đặt nghiệp vụ. Trong demo nó chỉ chuyển tiếp vì chưa có quy tắc nào; quy tắc như “không cho trùng email” sẽ nằm ở đây.
== Repository
```csharp
public interface IRepository<T> {
    IEnumerable<T> GetAll();
    T GetById(int id);
    bool Add(T entity);
    bool Update(T entity);
    bool Delete(int id);
}
```
`MemoryRepository<T>` lưu trong bộ nhớ. Muốn dùng SQL thì viết lớp khác cùng interface, đổi một dòng đăng ký ở `Startup`.
::::
Điểm đáng học: tầng trên phụ thuộc vào **interface** chứ không vào lớp cụ thể (nguyên lý D trong [SOLID](#/t/solid)), nên test service được bằng repository giả.
! **Repository** ở đây là mẫu truy cập dữ liệu của một lớp. Đừng lẫn với **kiến trúc repository** ở bài sau: kho dữ liệu trung tâm cho nhiều hệ thống con.
???
Q: Trong MVC, vì sao Model không nên biết về View?
A: Để thêm, bỏ, thay view mà không sửa model; cùng dữ liệu hiển thị nhiều cách.
Q: Nêu hai nhược điểm của phân tầng.
A: Khó phân chia tầng rõ ràng (tầng trên có khi phải gọi thẳng tầng thấp hơn); hiệu năng giảm vì yêu cầu đi qua nhiều tầng.

@@ id: mau-khac
sec: arch
title: Repository, client–server, pipe & filter
week: T9
short: Ba mẫu còn lại: khi nào dùng, hỏng kiểu gì; tự lắp một đường ống xử lý văn bản.
tags: repository client-server pipe filter IDE single point of failure
src: 06 – Thiết kế kiến trúc | S/06-Architectural Design.pdf | 29
---
## Repository: mọi người nói chuyện qua kho chung
:::lab graph Một IDE: bấm vào kho để thấy ai phụ thuộc nó
size 720 280
n r 280 110 160 66 db | Project\nrepository | Nếu kho hỏng, **mọi công cụ** ngừng theo.
n a 20 10 150 46 box | UML editor | Không biết công cụ khác tồn tại.
n b 285 10 150 46 box | Code generator | Đọc mô hình từ kho, ghi mã vào kho.
n c 550 10 150 46 box | Java editor | Thêm editor mới không cần sửa công cụ cũ.
n d 20 222 150 46 box | Design analyzer | Đọc và kiểm tra thiết kế.
n e 285 222 150 46 box | Report generator | Đọc toàn bộ để làm báo cáo.
n f 550 222 150 46 box | Python editor | Có thể gỡ bỏ mà không ảnh hưởng ai.
e a>r
e b>r
e c>r
e d>r
e e>r
e f>r
:::
**Dùng khi** có nhiều dữ liệu cần chia sẻ, lưu lâu. **Được**: component độc lập, sao lưu tập trung. **Mất**: kho là điểm hỏng chung; mọi bên phải theo cùng cấu trúc dữ liệu; khó phân tán.

## Client–server: chức năng thành dịch vụ
:::lab graph Thư viện phim
size 720 250
n a 30 15 120 46 round | Client 1 | Chỉ cần biết tên dịch vụ.
n b 30 100 120 46 round | Client 2 | Không cần cài đủ mọi chức năng.
n c 30 185 120 46 round | Client 3 | 
n i 260 80 150 86 sec | Internet | Độ trễ và mất kết nối: hiệu năng **khó đoán trước**.
n s1 530 8 170 46 box | Server danh mục | Tra cứu.
n s2 530 70 170 46 box | Server video | Tải nặng nhất: nhân bản riêng server này được.
n s3 530 132 170 46 box | Server hình ảnh | 
n s4 530 194 170 46 box | Server web | Hỏng thì **dịch vụ đó** mất, các dịch vụ khác còn chạy.
e a>i none
e b>i none
e c>i none
e i>s1 none
e i>s2 none
e i>s3 none
e i>s4 none
:::
**Dùng khi** dữ liệu chung được truy cập từ nhiều nơi, tải thay đổi. **Mất**: mỗi dịch vụ là một điểm lỗi đơn, dễ bị tấn công từ chối dịch vụ; hiệu năng phụ thuộc mạng; quản lý khó nếu server thuộc nhiều tổ chức.

## Pipe & filter: dây chuyền biến đổi dữ liệu
Mỗi **filter** làm một phép biến đổi; dữ liệu chảy qua **pipe**. Quen thuộc nhất: `cat log | grep ERROR | sort | uniq -c`.
:::lab pipes Lắp đường ống đếm từ
:::
**Dùng khi** xử lý dữ liệu theo khối hoặc giao dịch, nhiều bước tách rời. **Được**: dễ hiểu, tái sử dụng filter, chạy tuần tự hay song song đều được. **Mất**: các filter phải thống nhất định dạng; mỗi bước phải phân tích và đóng gói lại dữ liệu; không hợp với hệ thống tương tác.

:::lab choose Chọn mẫu
? Hệ thống nhận file hóa đơn cuối ngày, kiểm tra, tính thuế, in biên lai.
+ Pipe & filter | Đúng: xử lý theo khối, các bước nối đuôi.
- MVC | Không có tương tác người dùng.
- Client–server | Không phải vấn đề phân phối dịch vụ.
? Bộ công cụ thiết kế, mỗi công cụ do một nhóm làm, cùng dùng một bản thiết kế lớn.
+ Repository | Đúng: dữ liệu lớn dùng chung, công cụ độc lập.
- Pipe & filter | Các công cụ không chạy theo thứ tự cố định.
- Phân tầng | Các công cụ ngang hàng, không tầng nào phục vụ tầng nào.
:::
???
Q: So sánh repository và client–server về cách chia sẻ.
A: Repository chia sẻ **dữ liệu** qua kho trung tâm, các component không gọi nhau. Client–server chia sẻ **dịch vụ**, client gọi server qua mạng.
Q: Vì sao pipe & filter không hợp ứng dụng tương tác?
A: Dữ liệu chảy một chiều theo luồng; giao diện đồ họa cần xử lý sự kiện hai chiều, khó đưa về luồng dữ liệu đơn giản.

@@ id: ung-dung-kt
sec: arch
title: Kiến trúc ứng dụng tổng quát
week: T9
short: Hệ thống giao dịch, hệ thống thông tin và xử lý ngôn ngữ; đi qua từng bước của một trình biên dịch.
tags: application architecture transaction information system compiler language processing
src: 06 – Thiết kế kiến trúc | S/06-Architectural Design.pdf | 38
---
## Vì sao có “khuôn” theo loại ứng dụng?
Các doanh nghiệp cùng loại có nhu cầu giống nhau, nên ứng dụng của họ có kiến trúc giống nhau. Khuôn này dùng làm điểm khởi đầu, checklist, cách chia việc, tiêu chí đánh giá component tái sử dụng, và từ vựng chung.

## 1. Xử lý giao dịch
~ Nhập/xuất > Logic ứng dụng > Quản lý giao dịch > Cơ sở dữ liệu
**Giao dịch**: với người dùng, là chuỗi thao tác đạt một mục tiêu. Với CSDL, là khối **hoặc làm hết, hoặc không làm gì**.
:::lab choose Vì sao cần bộ quản lý giao dịch?
? ATM đã trừ 500.000 đồng trong CSDL nhưng kẹt tiền không nhả được. Hệ thống phải làm gì?
- Ghi log rồi thôi | Khách mất tiền.
+ Hoàn tác việc trừ tiền (rollback hoặc giao dịch bù) | Đúng: trạng thái cuối phải nhất quán. Đây là nhiệm vụ của bộ quản lý giao dịch.
- Yêu cầu khách rút lại | Bị trừ hai lần.
:::
## 2. Hệ thống thông tin
Thường là **phân tầng** quanh một CSDL chung:
:::stack Hệ thống thông tin tổng quát → MHC-PMS
Giao diện người dùng | Trình duyệt web
Giao tiếp, xác thực, phân quyền | Đăng nhập, kiểm tra vai trò, form và menu, kiểm tra dữ liệu
Truy xuất và cập nhật thông tin | Bảo mật, quản lý thông tin bệnh nhân, nhập/xuất dữ liệu, tạo báo cáo
Quản lý giao dịch và CSDL | CSDL bệnh nhân
:::
Trên web, thường cài thành nhiều tầng máy chủ: web server (giao tiếp người dùng) → application server (nghiệp vụ) → database server.

## 3. Xử lý ngôn ngữ
Nhận ngôn ngữ này, sinh ra biểu diễn khác: trình biên dịch, thông dịch lệnh, truy vấn SQL.
:::lab graph Trình biên dịch xử lý `x = a + 2`
size 780 250
n a 10 20 140 54 top | Phân tích\ntừ vựng | Cắt thành token: `ID(x)  =  ID(a)  +  NUM(2)`
n b 215 20 140 54 top | Phân tích\ncú pháp | Dựng cây: gán( x, cộng( a, 2 ) ). `x = + 2 a` sẽ bị báo lỗi ở đây.
n c 420 20 140 54 top | Phân tích\nngữ nghĩa | `a` đã khai báo chưa? Cộng chuỗi với số được không?
n d 625 20 140 54 top | Sinh mã | LOAD a; ADD 2; STORE x
n s 215 160 140 60 db | Bảng ký hiệu | x: int, a: int. Thông tin tên, kiểu.
n t 420 160 140 60 db | Cây cú pháp | Biểu diễn trong của chương trình.
e a>b
e b>c
e c>d
e a>s dash
e b>t dash
e c>s dash
e c>t dash
e d>t dash
s a s a>s | Từ vựng: tìm token, ghi tên vào bảng ký hiệu.
s b t a>b b>t | Cú pháp: dựng cây.
s c s t b>c c>s c>t | Ngữ nghĩa: kiểm tra kiểu dựa vào bảng ký hiệu.
s d t c>d d>t | Sinh mã từ cây.
:::
> Cùng trình biên dịch đó, nhìn theo hai mẫu: dây chuyền các bước là **pipe & filter**; bảng ký hiệu và cây dùng chung là **repository**. Thực tế các mẫu hay kết hợp.
???
Q: Kể bốn loại kiến trúc ứng dụng tổng quát trong slide.
A: Xử lý dữ liệu, xử lý giao dịch, xử lý sự kiện, xử lý ngôn ngữ.
Q: Lỗi “biến chưa khai báo” được phát hiện ở bước nào của trình biên dịch?
A: Phân tích ngữ nghĩa, dựa vào bảng ký hiệu.

@@ id: microservices
sec: arch
title: Monolith và microservices
week: T9
short: Chia theo kỹ thuật hay theo miền, bên trong một hệ microservices, và khi nào không nên dùng.
tags: monolith microservices api gateway domain partitioning message queue load balancer cache cdn
src: Kiến trúc (pptx năm nay) | S/thiet ke kien truc.pptx | 5
src: Thành phần thiết kế phần mềm (pptx) | D/Architecture/Software Design.pptx | 16
---
## Hai cách cắt chiếc bánh
| | Technical partitioning | Domain partitioning |
| Cắt theo | Vai trò kỹ thuật: UI, nghiệp vụ, dữ liệu | Miền nghiệp vụ: đơn hàng, kho, khách |
| Đổi “thêm mã giảm giá” | Chạm **mọi** tầng | Chủ yếu nằm trong miền Đơn hàng |
| Nhóm phát triển | Nhóm UI, nhóm backend, nhóm DB | Mỗi nhóm trọn một miền |
| Dẫn tới | Phân tầng | Modular monolith, microservices |

## Hai kiến trúc
::::tabs Cùng một cửa hàng online
== Monolith
:::lab graph Một khối triển khai duy nhất
size 700 250
n g 170 10 360 180 group | Một tiến trình, một lần deploy | 
n w 20 80 110 50 round | Client | Gọi vào một địa chỉ.
n a 200 45 140 50 top | Đơn hàng | Gọi module khác bằng **lời gọi hàm**: nhanh, không lỗi mạng.
n b 370 45 140 50 top | Kho | Rò rỉ bộ nhớ ở đây làm sập **cả** ứng dụng.
n c 200 120 140 50 top | Khách hàng | Sửa một dòng cũng phải deploy lại toàn bộ.
n d 370 120 140 50 top | Thanh toán | 
n e 570 75 110 60 db | Một CSDL | Giao dịch ACID dễ dàng.
e w>a
e a>b
e a>d
e a>c
e b>e
e d>e
:::
== Microservices
:::lab graph Nhiều dịch vụ độc lập
size 780 330
n w 5 135 90 50 round | Client | Chỉ biết gateway.
n g 130 125 110 70 sec | API Gateway | Điểm vào duy nhất: định tuyến, xác thực, giới hạn tần suất.
n a 300 15 130 50 top | Đơn hàng | Có nhóm, repo, lịch deploy riêng.
n b 300 100 130 50 top | Kho | Có thể chạy 10 bản trong mùa sale.
n c 300 185 130 50 top | Khách hàng | 
n d 300 270 130 50 top | Thanh toán | Sập thì vẫn xem hàng được, nếu các dịch vụ khác biết chịu lỗi.
n da 480 12 90 54 db | DB | Mỗi dịch vụ **một CSDL riêng**. Không JOIN chéo được.
n db 480 98 90 54 db | DB | 
n dc 480 183 90 54 db | DB | 
n dd 480 268 90 54 db | DB | 
n q 640 125 130 70 box | Message queue | Giao tiếp bất đồng bộ: “đơn đã tạo” → Kho trừ hàng, Thanh toán thu tiền.
e w>g
e g>a
e g>b
e g>c
e g>d
e a>da
e b>db
e c>dc
e d>dd
e a>q dash via=450,82;620,82 at=535,79 | OrderCreated
e q>b dash via=620,167;450,167
e q>d dash via=620,252;450,252
s w g w>g | Client gọi gateway.
s g a g>a | Gateway chuyển tới dịch vụ Đơn hàng.
s a da a>da | Lưu đơn vào CSDL **của mình**.
s a q a>q | Phát sự kiện rồi trả lời client ngay, không chờ.
s q b d q>b q>d | Kho và Thanh toán xử lý khi rảnh. Trong khoảnh khắc đó dữ liệu **chưa nhất quán**: “nhất quán sau cùng”.
:::
::::
| | Monolith | Microservices |
| Bắt đầu | Nhanh | Chậm: cần hạ tầng, giám sát, CI/CD |
| Mở rộng | Nhân bản cả khối | Nhân bản đúng dịch vụ cần |
| Lỗi | Một chỗ hỏng có thể sập hết | Cô lập được, nhưng thêm lỗi mạng |
| Dữ liệu | Giao dịch đơn giản | Nhất quán sau cùng, phức tạp |
| Gỡ lỗi | Một log, một debugger | Phải lần vết qua nhiều dịch vụ |
:::lab choose Khuyên khách hàng
? Startup 4 người, chưa có người dùng, hỏi: “Netflix dùng microservices, mình có nên?”
- Có, để sau này đỡ sửa | YAGNI. Bốn người sẽ dành thời gian vận hành hạ tầng thay vì tìm khách.
+ Bắt đầu bằng monolith chia module rõ theo miền | Đúng: khi cần thì tách dần từng module.
? Công ty 150 lập trình viên, một monolith, mỗi lần deploy phải chờ nhau hai tuần.
+ Tách dần các miền thay đổi nhiều nhất thành dịch vụ riêng | Đúng: vấn đề chính là tổ chức và nhịp phát hành, thứ microservices giải quyết tốt.
- Viết lại toàn bộ thành microservices trong một lần | Rủi ro rất cao, giống thác nước quy mô lớn.
:::
## Các linh kiện thường gặp
:::lab cards Linh kiện này giải quyết vấn đề gì?
Load balancer | Chia yêu cầu cho nhiều máy chủ; máy hỏng thì bỏ qua.
Cache | Giữ kết quả hay dùng trong bộ nhớ. Khó nhất: khi nào dữ liệu cũ phải bỏ.
CDN | Đặt ảnh, video gần người dùng để tải nhanh.
Stateless server | Không giữ phiên trên máy chủ, nên máy nào phục vụ cũng được và dễ nhân bản.
Message queue | Tách bên gửi khỏi bên xử lý; hấp thụ lúc tải tăng đột ngột.
Logging, metrics | Không đo thì không biết hỏng ở đâu.
:::
???
Q: Nêu hai lợi ích và hai cái giá của microservices.
A: Lợi: triển khai và mở rộng độc lập từng dịch vụ; cô lập lỗi, nhóm tự chủ. Giá: phức tạp vận hành, giao tiếp mạng; dữ liệu phân tán nên khó giữ nhất quán và khó gỡ lỗi.
Q: API Gateway làm gì?
A: Là điểm vào duy nhất cho client: định tuyến tới dịch vụ, xác thực, giới hạn tần suất, che cấu trúc bên trong.
