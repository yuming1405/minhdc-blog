# Template blog Góc Tri Thức

Template blog tĩnh lấy cảm hứng từ cấu trúc trang AI MinhThan bạn gửi: thanh menu, phần giới thiệu, tìm kiếm, bộ lọc chủ đề, thẻ nội dung, mục **Về mình** và chế độ sáng/tối. Nội dung bài viết để trống để bạn tự thêm.

## Tự sửa menu và nội dung

Mở `site-data.js` để thay đổi:

- `site`: tên blog, dòng giới thiệu, tiêu đề lớn, nội dung phần **Về mình** và chân trang.
- `menu`: nhãn và đường dẫn của từng mục menu.
- `categories`: danh sách chủ đề.
- `entries`: các ghi chép của bạn.

Ví dụ một ghi chép để thêm vào mảng `entries`:

```js
{
  title: "Tên ghi chép",
  category: "Sách",
  date: "2026-12-11",
  source: "Tác giả — tên sách hoặc bài viết",
  sourceUrl: "https://example.com",
  excerpt: "Một đến hai câu giới thiệu ý chính.",
  insight: "Ý tưởng quan trọng mình muốn nhớ.",
  reflection: "Mình hiểu hoặc liên hệ ý tưởng này như thế nào.",
  application: "Tình huống hoặc hành động nhỏ mình muốn thử.",
  tags: ["tư duy", "thói quen"]
}
```

Sao chép thêm một khối `{ ... }` và ngăn cách các mục bằng dấu phẩy. `category` cần trùng một tên trong `categories`. `sourceUrl` có thể để `""` nếu nguồn không có liên kết.

## Sửa menu

Trong mảng `menu`, mỗi mục có `label` (tên hiển thị) và `href` (đường dẫn). Ví dụ:

```js
{ label: "Ghi chú công việc", href: "#library" }
```

Các đích đang có là `#top`, `#library`, `#topics`, `#about`. Khi thêm khu vực mới, hãy thêm phần có `id` tương ứng trong `index.html`, rồi dùng `href: "#id-cua-ban"`.

## Cấu trúc

- `index.html`: khung trang và các khu vực nội dung.
- `site-data.js`: menu, chủ đề, giới thiệu và ghi chép của bạn.
- `styles.css`: màu sắc, kiểu chữ và bố cục responsive.
- `app.js`: tìm kiếm, lọc chủ đề, thẻ chi tiết và chế độ tối.

## Đưa lên GitHub Pages

Bộ template này được đặt trong thư mục `goc-tri-thuc-template/` của repo `AI-MINHTHAN`, nên không thay thế website đang có. GitHub Pages sẽ phục vụ trang tại:

`https://yuming1405.github.io/AI-MINHTHAN/goc-tri-thuc-template/`

Sau khi có template trên GitHub, mở `site-data.js` trong thư mục này, chọn biểu tượng sửa, cập nhật nội dung hoặc menu rồi commit thay đổi. Trang sẽ tự cập nhật sau khi GitHub Pages dựng xong.

Không cần backend hay thư viện cài thêm. Chế độ tối chỉ ghi nhớ lựa chọn trên trình duyệt hiện tại.
