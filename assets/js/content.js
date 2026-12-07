/*
 * NỘI DUNG WEBSITE — sửa tệp này để cập nhật thông tin.
 * Không cần sửa HTML/CSS. Lưu tệp rồi tải lại trang là thấy thay đổi.
 *
 * Lưu ý: tiêu đề trang và mô tả SEO (hiển thị trên Google/Facebook)
 * nằm ở phần <head> của index.html, nếu đổi tên thương hiệu hãy sửa cả ở đó.
 * Phản hồi học viên nằm riêng trong assets/js/testimonials.js.
 */
window.SITE = {
  brand: {
    name: "IELTS/TOEIC Cùng thầy Trần Bằng 8.0/990",
    shortName: "Thầy Trần Bằng",
    team: "Team IELTS 8.0 cùng thầy Trần Bằng",
  },

  contact: {
    // Tất cả nút "Tư vấn / Đăng ký" trên trang đều dẫn tới fanpage này.
    fanpageLink: "https://www.facebook.com/profile.php?id=61596529148581",
    // Zalo chỉ hiện dưới dạng thông tin liên hệ ở mục "Liên hệ".
    zaloNumber: "0966 402 807",
    zaloLink: "https://zalo.me/0966402807",
    // Để trống "" nếu không muốn hiện nút gọi điện.
    phoneLink: "",
    address: "Số 5/274A Lạch Tray, Ngô Quyền, Hải Phòng",
    mapsLink:
      "https://www.google.com/maps/search/?api=1&query=5%2F274A+L%E1%BA%A1ch+Tray%2C+Ng%C3%B4+Quy%E1%BB%81n%2C+H%E1%BA%A3i+Ph%C3%B2ng",
    mapsEmbed:
      "https://maps.google.com/maps?q=5%2F274A+L%E1%BA%A1ch+Tray%2C+Ng%C3%B4+Quy%E1%BB%81n%2C+H%E1%BA%A3i+Ph%C3%B2ng&z=16&output=embed",
  },

  // Phần đầu trang: thầy Trần Bằng là nhân vật chính.
  hero: {
    // Dòng xác định đối tượng học viên, hiện ngay trên tên thầy
    audience: "Tiếng Anh dành cho sinh viên và học sinh tại Hải Phòng",
    teacherName: "Thầy Trần Bằng",
    // Ảnh chính ở đầu trang. Thay đường dẫn này khi có ảnh mới.
    photo: "assets/img/hero-tran-bang-2.webp",
    photoWidth: 800,
    photoHeight: 1000,
    lead:
      "Team IELTS 8.0 cùng thầy Trần Bằng nhận học viên các chương trình TOEIC, IELTS, lớp nền tảng, lớp giao tiếp và tiếng Anh chương trình sách giáo khoa.",
    achievements: [
      { value: "8.0", label: "IELTS Overall" },
      { value: "990", label: "TOEIC" },
      { value: "9.0", label: "IELTS Listening" },
      { value: "9.0", label: "IELTS Reading" },
    ],
  },

  /*
   * ƯU ĐÃI — trang tự ẩn giá ưu đãi sau ngày endDate (theo giờ trên máy người xem).
   * Hết hạn: chỉ còn hiện học phí gốc. Muốn tắt ngay: đặt enabled: false.
   * Muốn chạy ưu đãi mới: sửa label, price, endDate.
   */
  promo: {
    enabled: true,
    label: "Ưu đãi đăng ký trong tháng 12",
    endDate: "2026-12-31", // ngày cuối cùng còn ưu đãi (YYYY-MM-DD)
    price: "1.500.000đ",
    saving: "Giảm 1.000.000đ",
  },

  // Khóa TOEIC (hiển thị nổi bật)
  toeic: {
    tag: "Phù hợp cho sinh viên",
    title: "Khóa TOEIC 0 – 900+",
    commitment: "Cam kết đầu ra",
    originalPrice: "2.500.000đ",
    facts: [
      { label: "Lộ trình", value: "35 buổi, mỗi buổi 2 tiếng" },
      { label: "Sĩ số lớp", value: "20–30 học viên" },
      { label: "Địa điểm học trực tiếp", value: "Số 5/274A Lạch Tray, Ngô Quyền, Hải Phòng" },
    ],
    schedules: [
      { name: "Lịch 1", days: "Thứ 2 – 4 – 6", time: "20:00–22:00" },
      { name: "Lịch 2", days: "Thứ 3 – 5 – 7", time: "20:00–22:00" },
    ],
    teamNote:
      "Đội ngũ giáo viên nhiều năm kinh nghiệm, có giáo viên đạt IELTS 8.0, TOEIC 990 và IELTS Listening/Reading 9.0.",
  },

  // Khóa IELTS (hiển thị nổi bật)
  ielts: {
    tag: "IELTS",
    title: "Khóa IELTS 0 – 7.0+",
    text: "Các lớp chia theo trình độ rõ ràng:",
    levels: ["0 – 4.0", "4.0 – 5.0", "5.0 – 6.0", "6.0 – 7.0+"],
    price: "150.000–200.000đ/buổi",
  },

  // Các lớp khác
  courses: [
    {
      tag: "Nền tảng",
      title: "Lớp nền tảng",
      text: "Xây dựng vững phát âm, ngữ pháp, từ vựng và rèn luyện đều 4 kỹ năng Nghe – Nói – Đọc – Viết, phù hợp cho người mới bắt đầu.",
    },
    {
      tag: "Giao tiếp",
      title: "Lớp giao tiếp",
      text: "Luyện phản xạ và tự tin sử dụng tiếng Anh trong các tình huống thực tế hằng ngày và công việc.",
    },
    {
      tag: "Học sinh",
      title: "Tiếng Anh chương trình sách giáo khoa",
      text: "Ôn tập kiến thức bám sát chương trình trên lớp, hỗ trợ học sinh đạt kết quả tốt trong các bài kiểm tra và kỳ thi.",
    },
  ],

  highlights: [
    {
      icon: "award",
      title: "Giáo viên IELTS 8.0",
      text: "Giáo viên đều đạt IELTS 8.0; trợ giảng đạt IELTS 7.5+.",
    },
    {
      icon: "mic",
      title: "Speaking kiểm tra định kỳ",
      text: "Kỹ năng Speaking được giáo viên nước ngoài kiểm tra định kỳ.",
    },
    {
      icon: "user",
      title: "Có lớp kèm 1–1",
      text: "Học sinh cần kèm sát có thể đăng ký thêm lớp 1–1 với học phí tương đương học theo lớp.",
    },
    {
      icon: "wallet",
      title: "Học phí ưu đãi",
      text: "Chỉ từ 150.000 – 200.000đ/buổi, cam kết không phụ thu.",
    },
  ],

  // Ảnh nằm trong assets/img. "portrait" là ảnh chân dung, "profile" là ảnh hồ sơ đầy đủ.
  teachers: [
    {
      name: "Thầy Trần Bằng",
      ielts: "8.0",
      extra: "TOEIC 990",
      portrait: "assets/img/portrait-tran-bang.webp",
      profile: "assets/img/profile-tran-bang.webp",
      bio: [
        "IELTS Listening 9.0, Reading 9.0",
        "Chuyên ngành Tiếng Anh thương mại, Đại học Hàng hải Việt Nam",
        "Trường Đại học Sư phạm Hà Nội 2",
      ],
    },
    {
      name: "Cô Duyên Việt",
      ielts: "8.0",
      portrait: "assets/img/portrait-duyen-viet.webp",
      profile: "assets/img/profile-duyen-viet.webp",
      bio: [
        "Cựu học sinh THPT Chuyên Ngoại ngữ – ĐHQGHN",
        "Ngành Ngôn ngữ Anh – Trường Đại học Hà Nội",
        "Đạt 10 điểm môn Tiếng Anh trong kỳ thi tuyển sinh vào lớp 10 tại Hà Nội",
        "Đại học Kinh tế Quốc dân",
      ],
    },
    {
      name: "Cô Linh Chi",
      ielts: "7.5",
      portrait: "assets/img/portrait-linh-chi.webp",
      profile: "assets/img/profile-linh-chi.webp",
      bio: [
        "Cựu học sinh THPT Chuyên Trần Phú, Hải Phòng",
        "Chuyên ngành Logistics, Đại học Hàng hải Việt Nam",
        "Giải Ba Cuộc thi Sáng kiến Đổi mới sáng tạo về Đại dương AMFUF, dự thi bằng tiếng Anh",
        "Cựu Chủ nhiệm CLB Tiếng Anh Khoa Kinh tế, Trường Đại học Hàng hải Việt Nam",
      ],
    },
    {
      name: "Thầy Gia Khánh",
      ielts: "7.5",
      portrait: "assets/img/portrait-gia-khanh.webp",
      profile: "assets/img/profile-gia-khanh.webp",
      bio: ["Chuyên ngành Logistics, Đại học Hàng hải Việt Nam"],
    },
    {
      name: "Thầy Quốc An",
      ielts: "7.5",
      portrait: "assets/img/portrait-quoc-an.webp",
      profile: "assets/img/profile-quoc-an.webp",
      bio: ["Chuyên ngành Ngôn ngữ Anh, Đại học Hàng hải Việt Nam"],
    },
    {
      name: "Cô Thu Phương",
      role: "Trợ giảng",
      extra: "A+ Tiếng Anh",
      portrait: "assets/img/portrait-thu-phuong.webp",
      profile: "assets/img/profile-thu-phuong.webp",
      bio: [
        "Chuyên ngành Quản trị Kinh doanh – Trường Đại học Hàng hải Việt Nam",
        "Đạt học bổng ở tất cả các kỳ học",
        "Đạt A+ ở tất cả các học phần Tiếng Anh trong chương trình học",
      ],
    },
  ],

  steps: [
    { title: "Nhắn tin", text: "Nhắn tin cho fanpage Facebook của trung tâm." },
    { title: "Trao đổi", text: "Cho biết trình độ hiện tại và mục tiêu học tập." },
    { title: "Chọn lớp", text: "Được tư vấn lớp phù hợp với trình độ và mục tiêu." },
  ],
};
