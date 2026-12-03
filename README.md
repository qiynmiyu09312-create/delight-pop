# DELIGHT POP

Website lưu trữ POP fan-made về Delight, chạy bằng GitHub Pages.

## Đưa website lên GitHub

1. Đăng nhập GitHub bằng tài khoản `qiynmiyu09312-create`.
2. Tạo repository mới tên **delight-pop**.
3. Chọn **Public** và tạo repository.
4. Giải nén ZIP này trên máy tính.
5. Tải toàn bộ file bên trong thư mục `delight-pop` lên repository (không tải riêng file ZIP).
6. Vào **Settings → Pages**.
7. Ở **Build and deployment**, chọn **Deploy from a branch**.
8. Chọn branch **main**, folder **/(root)** rồi nhấn **Save**.
9. Đợi GitHub triển khai. Địa chỉ dự kiến:
   https://qiynmiyu09312-create.github.io/delight-pop/

## Thêm POP mới

Mở `pops.js` và thêm một object vào mảng `POPS`:

```js
{
  date: "2026-12-03",
  type: "image",
  title: "Tên POP",
  description: "Mô tả ngắn",
  image: "images/pop-01.jpg",
  url: "https://link-bai-goc"
}
```

Các loại `type` hợp lệ: `image`, `video`, `post`.

Nếu dùng ảnh:
- Tạo thư mục `images` trong repository.
- Tải ảnh vào thư mục đó.
- Ghi đúng đường dẫn vào trường `image`.

## Lưu ý

- Đây là phiên bản website tĩnh: chức năng tìm kiếm và lọc hoạt động ngay trên trình duyệt.
- Chưa có trang quản trị đăng bài trực tiếp. Muốn thêm POP, chỉnh `pops.js` rồi tải thay đổi lên GitHub.
- Chỉ đăng tải nội dung bạn có quyền sử dụng hoặc nội dung công khai phù hợp; ghi nguồn khi có thể.
