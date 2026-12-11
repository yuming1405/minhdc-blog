window.BLOG_DATA = {
  // Tên, phần giới thiệu và nội dung chân trang có thể sửa tại đây.
  site: {
    name: "Góc Tri Thức",
    mark: "G",
    tagline: "Kho tri thức cá nhân",
    title: "Gom điều hay.\nNối thành hiểu biết.",
    highlight: "Nối thành hiểu biết.",
    description: "Những điều mình đọc được, học được và đúc kết qua công việc — được lưu lại để tìm lại, suy nghĩ tiếp và áp dụng.",
    aboutTitle: "Một nơi để nhớ điều mình đã học.",
    aboutText: "Mình ghi lại những ý tưởng từ sách, Internet, công việc và học tập. Mỗi ghi chú giữ lại nguồn tham khảo, suy nghĩ của riêng mình và một cách thử áp dụng.",
    footer: "Một thư viện nhỏ, được viết và tuyển chọn bởi chính mình."
  },

  // Tự sửa nhãn và đường dẫn của menu tại đây. href có thể trỏ tới #top, #library, #topics hoặc #about.
  menu: [
    { label: "Khám phá", href: "#top" },
    { label: "Chủ đề", href: "#topics" },
    { label: "Về mình", href: "#about" }
  ],

  // Sửa tên, thêm hoặc xóa chủ đề ở đây. Mỗi thẻ ghi chú chọn một category bên dưới.
  categories: ["Sách", "Internet", "Công việc", "Học tập", "Đời sống"],

  // 10 đầu sách khởi đầu: 5 kinh tế và 5 công nghệ.
  entries: [
    {
      title: "The Undercover Economist",
      category: "Sách",
      date: "2026-12-11",
      source: "Tim Harford — The Undercover Economist",
      sourceUrl: "https://timharford.com/books/undercovereconomist/",
      excerpt: "Dùng những tình huống quen thuộc như cà phê, nhà ở và xe cũ để giải thích cách giá cả, thông tin và quyền thương lượng định hình thị trường.",
      insight: "Đằng sau nhiều mức giá là một cơ chế khan hiếm và một bên có lợi thế thương lượng. Nhìn ra cơ chế đó giúp ta hiểu vì sao cùng một món hàng có thể có giá rất khác nhau.",
      reflection: "",
      application: "Gợi ý: chọn một sản phẩm hoặc dịch vụ bạn thường mua, rồi thử xác định điều gì đang khan hiếm và bên nào có quyền định giá.",
      tags: ["Kinh tế", "Thị trường", "Giá cả"]
    },
    {
      title: "Poor Economics",
      category: "Sách",
      date: "2026-12-11",
      source: "Abhijit V. Banerjee và Esther Duflo — Poor Economics",
      sourceUrl: "https://www.hachettebookgroup.com/titles/abhijit-v-banerjee/poor-economics/9781541706194/",
      excerpt: "Dựa trên nghiên cứu thực địa để xem xét đời sống, lựa chọn và chính sách giảm nghèo thay vì dựa vào những giả định chung về người nghèo.",
      insight: "Muốn hiểu một vấn đề kinh tế xã hội, cần xem xét ràng buộc cụ thể mà con người đối mặt và kiểm tra giải pháp bằng bằng chứng. Những chương trình có ý tốt vẫn có thể thất bại nếu giả định sai.",
      reflection: "",
      application: "Gợi ý: khi đánh giá một chính sách, hãy hỏi bằng chứng nào cho thấy nó tạo ra tác động, nhóm nào được nghiên cứu và kết quả có thể áp dụng ở đâu.",
      tags: ["Kinh tế", "Phát triển", "Bằng chứng"]
    },
    {
      title: "Why Nations Fail",
      category: "Sách",
      date: "2026-12-11",
      source: "Daron Acemoglu và James A. Robinson — Why Nations Fail",
      sourceUrl: "https://www.penguinrandomhouse.com/books/205014/why-nations-fail-by-daron-acemoglu-and-james-a-robinson/",
      excerpt: "Khảo sát vì sao một số quốc gia thịnh vượng còn những quốc gia khác nghèo đói, tập trung vào vai trò của thể chế chính trị và kinh tế.",
      insight: "Luận điểm trung tâm của hai tác giả là thể chế bao trùm có thể mở rộng cơ hội và khuyến khích đổi mới, trong khi thể chế khai thác tập trung quyền lực và lợi ích. Đây là một khung giải thích quan trọng để suy nghĩ về phát triển, không phải lời giải duy nhất cho mọi trường hợp.",
      reflection: "",
      application: "Gợi ý: khi so sánh hai nền kinh tế, hãy nhìn vào luật lệ, quyền tiếp cận cơ hội và cách quyền lực được kiểm soát — bên cạnh địa lý hay văn hóa.",
      tags: ["Kinh tế", "Thể chế", "Phát triển"]
    },
    {
      title: "Doughnut Economics",
      category: "Sách",
      date: "2026-12-11",
      source: "Kate Raworth — Doughnut Economics",
      sourceUrl: "https://www.penguinrandomhouse.com/books/800774/doughnut-economics-by-kate-raworth/",
      excerpt: "Đề xuất nhìn thành công kinh tế qua khả năng đáp ứng nhu cầu căn bản của con người mà vẫn nằm trong giới hạn sinh thái của hành tinh.",
      insight: "Thay vì xem tăng trưởng GDP là mục tiêu duy nhất, mô hình chiếc bánh vòng đặt một nền tảng xã hội tối thiểu và một trần sinh thái. Khoảng giữa hai giới hạn là không gian để con người có thể sống tốt một cách bền vững.",
      reflection: "",
      application: "Gợi ý: khi đánh giá một kế hoạch tăng trưởng, hãy hỏi ai được hưởng lợi, nhu cầu nào còn thiếu và chi phí môi trường nào đang bị bỏ ngoài phép tính.",
      tags: ["Kinh tế", "Phát triển bền vững", "Môi trường"]
    },
    {
      title: "Good Economics for Hard Times",
      category: "Sách",
      date: "2026-12-11",
      source: "Abhijit V. Banerjee và Esther Duflo — Good Economics for Hard Times",
      sourceUrl: "https://www.hachettebookgroup.com/titles/abhijit-v-banerjee/good-economics-for-hard-times/9781541762879/",
      excerpt: "Dùng nghiên cứu kinh tế để xem xét những câu hỏi lớn như nhập cư, thương mại, bất bình đẳng, khí hậu và việc làm trong nền kinh tế toàn cầu hóa.",
      insight: "Các vấn đề kinh tế thường bị đơn giản hóa thành khẩu hiệu. Cách tiếp cận hữu ích hơn là kiểm tra dữ liệu, nêu rõ giả định và thừa nhận rằng chính sách có thể tạo lợi ích cho nhóm này nhưng chi phí cho nhóm khác.",
      reflection: "",
      application: "Gợi ý: với một nhận định kinh tế bạn gặp trên mạng, hãy tách riêng dữ kiện, giả định và giá trị mà người phát biểu đang ưu tiên.",
      tags: ["Kinh tế", "Chính sách", "Bằng chứng"]
    },
    {
      title: "The Innovators",
      category: "Sách",
      date: "2026-12-11",
      source: "Walter Isaacson — The Innovators",
      sourceUrl: "https://www.simonandschuster.com/books/The-Innovators/Walter-Isaacson/9781476708706",
      excerpt: "Kể lịch sử máy tính và Internet qua nhiều thế hệ nhà phát minh, kỹ sư, doanh nhân và những nhóm cộng tác đứng sau các bước ngoặt số.",
      insight: "Đổi mới số thường hình thành qua chuỗi đóng góp và sự hợp tác giữa những người có kỹ năng khác nhau. Ý tưởng cá nhân quan trọng, nhưng môi trường và nhóm thực hiện giúp biến ý tưởng thành công nghệ được dùng rộng rãi.",
      reflection: "",
      application: "Gợi ý: khi nhìn vào một sản phẩm công nghệ thành công, hãy tìm cả những thành phần, nhóm cộng tác và thế hệ công nghệ đã khiến nó khả thi.",
      tags: ["Công nghệ", "Lịch sử số", "Đổi mới"]
    },
    {
      title: "Chip War",
      category: "Sách",
      date: "2026-12-11",
      source: "Chris Miller — Chip War",
      sourceUrl: "https://www.simonandschuster.com/books/Chip-War/Chris-Miller/9781982172015",
      excerpt: "Giải thích cách chất bán dẫn trở thành nền tảng của thiết bị hiện đại và một mắt xích chiến lược trong cạnh tranh kinh tế, công nghệ và địa chính trị.",
      insight: "Chip không chỉ là linh kiện: chúng phụ thuộc vào chuỗi cung ứng chuyên môn hóa, thiết bị sản xuất hiếm và các trung tâm chế tạo tập trung. Vì vậy, năng lực công nghệ gắn chặt với thương mại và an ninh quốc gia.",
      reflection: "",
      application: "Gợi ý: chọn một thiết bị bạn dùng hằng ngày và lần theo một vài mắt xích của chuỗi cung ứng phía sau nó.",
      tags: ["Công nghệ", "Bán dẫn", "Địa chính trị"]
    },
    {
      title: "Power and Progress",
      category: "Sách",
      date: "2026-12-11",
      source: "Daron Acemoglu và Simon Johnson — Power and Progress",
      sourceUrl: "https://www.hachettebookgroup.com/titles/daron-acemoglu/power-and-progress/9781541702554/?lens=publicaffairs",
      excerpt: "Khảo sát mối liên hệ lịch sử giữa công nghệ, quyền lực và thịnh vượng, đặt câu hỏi ai nhận được lợi ích từ những phát minh mới.",
      insight: "Tiến bộ công nghệ không tự động tạo ra thịnh vượng chung. Kết quả phụ thuộc vào lựa chọn thiết kế, quyền thương lượng của người lao động và cách tổ chức phân phối lợi ích.",
      reflection: "",
      application: "Gợi ý: khi đánh giá một công nghệ mới tại nơi làm việc, hãy xem nó tăng năng suất cho ai, thay đổi nhiệm vụ của ai và cách lợi ích được chia sẻ.",
      tags: ["Công nghệ", "Kinh tế", "Lao động"]
    },
    {
      title: "The Coming Wave",
      category: "Sách",
      date: "2026-12-11",
      source: "Mustafa Suleyman và Michael Bhaskar — The Coming Wave",
      sourceUrl: "https://www.penguinrandomhouse.com/books/722674/the-coming-wave-by-mustafa-suleyman-with-michael-bhaskar/",
      excerpt: "Bàn về làn sóng công nghệ như trí tuệ nhân tạo và sinh học tổng hợp, cùng tiềm năng rộng lớn và bài toán kiểm soát khi năng lực lan rộng.",
      insight: "Tác giả xem việc quản trị công nghệ có khả năng nhân rộng nhanh là một thách thức trọng tâm: xã hội cần giữ được lợi ích trong khi giảm nguy cơ lạm dụng và thất thoát kiểm soát. Đây là góc nhìn cảnh báo của tác giả, nên đọc cùng các quan điểm khác về AI.",
      reflection: "",
      application: "Gợi ý: khi xem xét một công nghệ mới, hãy cân nhắc lợi ích, mức độ dễ phổ cập, khả năng gây hại và trách nhiệm của đơn vị triển khai.",
      tags: ["Công nghệ", "AI", "Quản trị"]
    },
    {
      title: "Co-Intelligence",
      category: "Sách",
      date: "2026-12-11",
      source: "Ethan Mollick — Co-Intelligence: Living and Working with AI",
      sourceUrl: "https://www.penguinrandomhouse.com/books/741805/co-intelligence-by-ethan-mollick/",
      excerpt: "Một hướng dẫn thực hành về cách làm việc và học tập cùng AI tạo sinh, với trọng tâm là thử nghiệm có chủ đích và giữ vai trò phán đoán của con người.",
      insight: "AI có thể hỗ trợ nhiều nhiệm vụ nhưng năng lực không đồng đều: công cụ có thể làm tốt việc phức tạp rồi lại sai ở việc tưởng như đơn giản. Vì vậy, người dùng cần thử trong nhiều tình huống, kiểm tra kết quả và chịu trách nhiệm cho quyết định cuối cùng.",
      reflection: "",
      application: "Gợi ý: chọn một tác vụ lặp lại, thử AI như cộng sự nháp, rồi ghi lại phần nào hữu ích, phần nào cần kiểm tra và điều gì vẫn cần con người quyết định.",
      tags: ["Công nghệ", "AI", "Công việc"]
    }
  ]
};

