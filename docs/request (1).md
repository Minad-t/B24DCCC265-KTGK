Yêu cầu chung:
- Sử dụng project “base-web-umi”, code typescript, có tổ chức theo folder (pages,
models, services), tách components hợp lý;
- Giao diện trực quan dễ sử dụng, có thông báo các thao tác thành công/thất bại;
- Sử dụng các components sẵn có trong project hoặc của AntDesign: Table, Chart,
TinyEditor, MyDatepicker, Descriptions...
- Khi thêm mới/chỉnh sửa/xóa, cập nhật dữ liệu vào localStorage.

ĐỀ1: QUẢN LÝ KHÓA HỌC ONLINEYêu cầu: Xây dựng ứng dụng quản lý khóa học trực tuyến với các chức năng:
1. Hiển thịdanh sách khóa học với các thông tin:-ID khóa học, Tên khóa học, Giảng viên, Sốlượng học viên, Trạng thái (Đang mở, Đã kết thúc, Tạm dừng)-Tìm kiếm theo tên khóa học-Bộlọc theo giảng viên và trạng thái-Sắp xếp khóa học theo sốlượng học viên
2.Thêm mới & chỉnh sửa khóa học-Tên khóa học (Tối đa 100 ký tự)-Giảng viên (Dropdown danh sách giảng viên có sẵn)-Sốlượnghọc viên-Mô tảkhóa học(Nhập Html)-Trạng thái khóa học(Chọn từenum)...Kiểm tra dữliệu: Không đểtrống, kiểm tra tên khóa học không trùng
3.Xóa khóa học có xác nhận & kiểm tra điều kiện-Chỉcho phép xóa khóa học chưa có học viên-Người dùng cần xác nhận trước khi xóa

yêu cầu đọc source code rõ ràng, mockdata ở folder mock, các typing được khai báo ở service, logic viết trong useModel, useEffect và quản lý thay đổi ở trong pages
phân bố components một cách hợp lý:
page -index.tsx
     -styles.less
     -components
          -*.tsx
          -styles.less

service - api.ts (nếu có hoặc mockapi giả)
        - typing.d.ts
        - constant.ts
        nếu 1 folder chứa nhiều sub bên tron thì typing.d.ts và constant.ts nằm trong sub folder đó

