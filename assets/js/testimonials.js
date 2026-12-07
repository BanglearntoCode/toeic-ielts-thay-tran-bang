/*
 * PHẢN HỒI HỌC VIÊN
 *
 * Chỉ những phản hồi có  verified: true  mới hiện công khai trên website.
 * Nếu chưa có phản hồi nào verified, cả mục "Phản hồi học viên" sẽ tự ẩn.
 *
 * 5 phản hồi dưới đây là BẢN NHÁP MẪU, CHƯA XÁC MINH, do Claude soạn để bạn duyệt.
 * Chúng KHÔNG phải lời của học viên thật. Để dùng:
 *   1. Thay [Tên học viên], điểm số và lời nhận xét bằng thông tin thật
 *      (nên có sự đồng ý của học viên, kèm ảnh bảng điểm nếu có).
 *   2. Thêm ảnh vào assets/img/ và điền đường dẫn vào "photo" (có thể để trống "").
 *   3. Đổi  verified: false  thành  verified: true.
 *
 * Xem trước bản nháp (có dấu "Nội dung mẫu"): mở trang với đuôi  ?xem-mau=1
 * ví dụ http://localhost:8000/?xem-mau=1
 */
window.TESTIMONIALS = [
  {
    verified: false,
    name: "[Tên học viên]",
    school: "Sinh viên Trường Đại học Hàng hải Việt Nam",
    result: "TOEIC [điểm thật]",
    goal: "Mục tiêu TOEIC 700+",
    photo: "",
    quote:
      "[Mẫu] Lớp chia theo trình độ nên em học đúng sức mình. Lịch học buổi tối 20:00–22:00 rất hợp với sinh viên đi học cả ngày như em.",
  },
  {
    verified: false,
    name: "[Tên học viên]",
    school: "Sinh viên Trường Đại học Y Dược Hải Phòng",
    result: "IELTS [điểm thật]",
    goal: "Mục tiêu IELTS 6.5+",
    photo: "",
    quote:
      "[Mẫu] Phần Speaking được giáo viên nước ngoài kiểm tra định kỳ nên em biết rõ mình còn yếu ở đâu để sửa.",
  },
  {
    verified: false,
    name: "[Tên học viên]",
    school: "Sinh viên Trường Đại học Hàng hải Việt Nam",
    result: "TOEIC [điểm thật]",
    goal: "Mục tiêu TOEIC 700+",
    photo: "",
    quote:
      "[Mẫu] Lộ trình 35 buổi rõ ràng từ đầu, em biết mỗi giai đoạn cần đạt gì. Thầy cô hướng dẫn rất kỹ phần Listening và Reading.",
  },
  {
    verified: false,
    name: "[Tên học viên]",
    school: "Sinh viên Trường Đại học Y Dược Hải Phòng",
    result: "TOEIC [điểm thật]",
    goal: "Mục tiêu TOEIC 700+",
    photo: "",
    quote:
      "[Mẫu] Em học song song với lịch học trên trường mà vẫn theo kịp, vì lớp học buổi tối và có hai lịch để chọn cho hợp thời gian biểu.",
  },
  {
    verified: false,
    name: "[Tên học viên]",
    school: "Sinh viên Trường Đại học Hàng hải Việt Nam",
    result: "IELTS [điểm thật]",
    goal: "Mục tiêu IELTS 6.5+",
    photo: "",
    quote:
      "[Mẫu] Em được xếp vào lớp đúng trình độ ngay từ đầu, thầy cô sửa bài kỹ và góp ý cụ thể cho từng kỹ năng.",
  },
];
