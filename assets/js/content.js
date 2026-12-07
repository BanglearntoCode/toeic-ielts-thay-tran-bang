/*
 * NỘI DUNG WEBSITE — sửa tệp này để cập nhật thông tin.
 * Không cần sửa HTML/CSS. Lưu tệp rồi tải lại trang là thấy thay đổi.
 *
 * Lưu ý: tiêu đề trang và mô tả SEO (hiển thị trên Google/Facebook)
 * nằm ở phần <head> của index.html, nếu đổi tên thương hiệu hãy sửa cả ở đó.
 */
window.SITE = {
  brand: {
    name: "IELTS/TOEIC Cùng thầy Trần Bằng 8.0/990",
    shortName: "Thầy Trần Bằng",
    team: "Team IELTS 8.0",
  },

  contact: {
    zaloNumber: "0966 402 807",
    zaloLink: "https://zalo.me/0966402807",
    messengerLink: "https://m.me/61596529148581",
    fanpageLink: "https://www.facebook.com/profile.php?id=61596529148581",
    // Để trống "" nếu không muốn hiện nút gọi điện.
    phoneLink: "",
    address: "274 Lạch Tray, Ngô Quyền, Hải Phòng",
    mapsLink:
      "https://www.google.com/maps/search/?api=1&query=274+L%E1%BA%A1ch+Tray%2C+Ng%C3%B4+Quy%E1%BB%81n%2C+H%E1%BA%A3i+Ph%C3%B2ng",
    mapsEmbed:
      "https://maps.google.com/maps?q=274+L%E1%BA%A1ch+Tray%2C+Ng%C3%B4+Quy%E1%BB%81n%2C+H%E1%BA%A3i+Ph%C3%B2ng&z=16&output=embed",
  },

  hero: {
    eyebrow: "Tuyển sinh các lớp tiếng Anh tại Hải Phòng",
    lead:
      "Team IELTS 8.0 của thầy Trần Bằng nhận học viên các chương trình TOEIC, IELTS, lớp nền tảng, lớp giao tiếp và tiếng Anh chương trình sách giáo khoa.",
    stats: [
      { value: "8.0", label: "IELTS của giáo viên" },
      { value: "7.5+", label: "IELTS của trợ giảng" },
      { value: "150–200k", label: "học phí mỗi buổi" },
    ],
  },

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

  courses: [
    {
      tag: "TOEIC",
      title: "TOEIC 0 – 900+",
      text: "Lộ trình chia theo mục tiêu điểm số, giúp học viên học đúng trình độ và tiến bộ rõ rệt qua từng giai đoạn.",
      levels: [],
      featured: true,
    },
    {
      tag: "IELTS",
      title: "IELTS 0 – 7.0+",
      text: "Các lớp chia theo trình độ rõ ràng:",
      levels: ["0 – 4.0", "4.0 – 5.0", "5.0 – 6.0", "6.0 – 7.0+"],
      featured: true,
    },
    {
      tag: "Nền tảng",
      title: "Lớp nền tảng",
      text: "Xây dựng vững phát âm, ngữ pháp, từ vựng và rèn luyện đều 4 kỹ năng Nghe – Nói – Đọc – Viết, phù hợp cho người mới bắt đầu.",
      levels: [],
    },
    {
      tag: "Giao tiếp",
      title: "Lớp giao tiếp",
      text: "Luyện phản xạ và tự tin sử dụng tiếng Anh trong các tình huống thực tế hằng ngày và công việc.",
      levels: [],
    },
    {
      tag: "Học sinh",
      title: "Tiếng Anh chương trình sách giáo khoa",
      text: "Ôn tập kiến thức bám sát chương trình trên lớp, hỗ trợ học sinh đạt kết quả tốt trong các bài kiểm tra và kỳ thi.",
      levels: [],
    },
  ],

  // Ảnh nằm trong assets/img. "portrait" là ảnh chân dung, "profile" là ảnh hồ sơ đầy đủ.
  teachers: [
    {
      name: "Thầy Trần Bằng",
      ielts: "8.0",
      portrait: "assets/img/portrait-tran-bang.webp",
      profile: "assets/img/profile-tran-bang.webp",
      bio: [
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
  ],

  steps: [
    { title: "Nhắn tin", text: "Nhắn Zalo hoặc Messenger fanpage cho trung tâm." },
    { title: "Trao đổi", text: "Cho biết trình độ hiện tại và mục tiêu học tập." },
    { title: "Chọn lớp", text: "Được tư vấn lớp phù hợp với trình độ và mục tiêu." },
  ],
};
