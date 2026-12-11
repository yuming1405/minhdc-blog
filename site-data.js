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
    ,
    {
      "title": "New Orleans siết quy định với dự án trung tâm dữ liệu",
      "category": "Công việc",
      "date": "2026-12-10",
      "source": "Axios — New Orleans proposed data center regulations to further tighten",
      "sourceUrl": "https://www.axios.com/local/new-orleans/2026/12/10/new-orleans-data-center-regulations-jp-morrell",
      "excerpt": "Hội đồng thành phố New Orleans dự kiến thắt chặt thêm quy định đối với các dự án trung tâm dữ liệu trước cuộc bỏ phiếu ngày 17/12.",
      "insight": "Địa điểm xây dựng và sự đồng thuận của cộng đồng đang trở thành ràng buộc thực tế bên cạnh chip và điện năng.",
      "reflection": "",
      "application": "Theo dõi các điều kiện cấp phép, tiếng ồn, nước và nguồn điện tại địa phương trước khi đánh giá tính khả thi của một dự án.",
      "tags": [
        "AI",
        "Data center",
        "Quy định",
        "Cộng đồng"
      ]
    },
    {
      "title": "Nscale tạm dừng xây trung tâm dữ liệu phục vụ Anthropic",
      "category": "Công việc",
      "date": "2026-12-09",
      "source": "Bloomberg — Nscale Pauses Construction of a Major Data Center for Anthropic",
      "sourceUrl": "https://www.bloomberg.com/news/articles/2026-12-09/nscale-pauses-construction-of-a-major-data-center-for-anthropic",
      "excerpt": "Nscale cho biết sẽ tạm dừng một phần công việc tại khu Monarch, West Virginia, trong lúc thu xếp tài chính; dự án dự kiến hỗ trợ năng lực tính toán cho Anthropic.",
      "insight": "Nhu cầu AI lớn chưa đủ bảo đảm dự án sẽ hoàn thành: vốn, bảo lãnh tín dụng và tiến độ xây dựng cũng quyết định nguồn cung compute.",
      "reflection": "",
      "application": "Khi xem một cam kết năng lực AI, hãy kiểm tra cả nguồn vốn, mốc vận hành và điều khoản nếu nhà cung cấp chậm giao.",
      "tags": [
        "AI",
        "Data center",
        "Tài chính",
        "Nscale"
      ]
    },
    {
      "title": "Samsung mua công ty công nghệ làm mát trung tâm dữ liệu",
      "category": "Công việc",
      "date": "2026-12-09",
      "source": "Associated Press — Samsung Electronics to acquire data center cooling tech company Modexus for $14.5B",
      "sourceUrl": "https://apnews.com/article/6f897850e8d41fbd6f91d18fe3371768",
      "excerpt": "AP đưa tin Samsung dự định mua Modexus Solutions, nhà cung cấp hệ thống làm mát thương mại và trung tâm dữ liệu, trong chiến lược mở rộng vào hạ tầng AI.",
      "insight": "Làn sóng AI đang kéo đầu tư xuống các lớp hạ tầng phụ trợ như HVAC và tản nhiệt, nơi mật độ máy chủ cao làm bài toán nhiệt trở nên cấp thiết.",
      "reflection": "",
      "application": "Khi khảo sát một cơ sở AI, hãy xem công suất làm mát, hiệu suất sử dụng điện và khả năng nâng cấp cùng với cấu hình máy chủ.",
      "tags": [
        "AI",
        "Data center",
        "Làm mát",
        "Hạ tầng"
      ]
    },
    {
      "title": "Dự báo chi tiêu của các nhà cung cấp neocloud bị hạ mạnh",
      "category": "Công việc",
      "date": "2026-12-07",
      "source": "Bloomberg — Data Center Fears Spur 40% Cut to Neocloud Spending Outlook",
      "sourceUrl": "https://www.bloomberg.com/news/articles/2026-12-07/ai-computing-neoclouds-set-to-spend-40-less-on-data-center-woes",
      "excerpt": "Bloomberg Intelligence giảm dự báo tổng chi tiêu vốn của nhóm neocloud giai đoạn 2027–2030 xuống 754,8 tỷ USD, từ mức dự báo trước 1,27 nghìn tỷ USD, với các trở ngại về vốn, cấp phép và xây dựng.",
      "insight": "Kỳ vọng tăng trưởng AI có thể rất cao nhưng kế hoạch đầu tư hạ tầng vẫn nhạy cảm với khả năng huy động vốn và thời gian triển khai.",
      "reflection": "",
      "application": "Đối chiếu dự báo nhu cầu AI với công suất đã vận hành thực tế và các nguồn tài chính đã cam kết.",
      "tags": [
        "AI",
        "Neocloud",
        "Data center",
        "Đầu tư"
      ]
    },
    {
      "title": "Koç mua cổ phần chi phối hãng làm mát Güntner",
      "category": "Công việc",
      "date": "2026-12-07",
      "source": "Bloomberg — Koc to Acquire Güntner in $1.8 Billion Data Center Cooling Bet",
      "sourceUrl": "https://www.bloomberg.com/news/articles/2026-12-07/koc-to-acquire-guntner-in-1-8-billion-data-center-cooling-bet",
      "excerpt": "Koç Holding đồng ý mua 75% Güntner, nhà sản xuất hệ thống trao đổi nhiệt của Đức; thương vụ định giá doanh nghiệp khoảng 1,69 tỷ euro.",
      "insight": "Nhu cầu trung tâm dữ liệu đang khiến năng lực tản nhiệt và quản lý nước trở thành tài sản chiến lược trong chuỗi cung ứng.",
      "reflection": "",
      "application": "Tìm hiểu sự khác nhau giữa làm mát khô, làm mát bay hơi và làm mát chất lỏng khi đánh giá lựa chọn thiết kế cơ sở.",
      "tags": [
        "Data center",
        "Làm mát",
        "M&A",
        "Năng lượng"
      ]
    },
    {
      "title": "AirTrunk dự kiến đầu tư khoảng 19 tỷ USD vào trung tâm dữ liệu tại Nhật",
      "category": "Công việc",
      "date": "2026-12-03",
      "source": "Bloomberg — AirTrunk Plans About $20 Billion for Japan Data Center Buildout",
      "sourceUrl": "https://www.bloomberg.com/news/articles/2026-12-04/airtrunk-plans-about-20-billion-for-japan-data-center-buildout",
      "excerpt": "Nhà vận hành AirTrunk dự kiến đầu tư khoảng 3 nghìn tỷ yen vào các trung tâm dữ liệu mới tại Nhật Bản, bổ sung khoảng 900 MW năng lực tính toán.",
      "insight": "Đầu tư colocation quy mô lớn đang lan rộng ở châu Á để đáp ứng nhu cầu đám mây và AI; nguồn điện và tiến độ kết nối lưới sẽ định hình tốc độ mở rộng.",
      "reflection": "",
      "application": "Khi so sánh thị trường colocation, hãy theo dõi công suất MW, vị trí, khách thuê mục tiêu và khả năng cấp điện theo giai đoạn.",
      "tags": [
        "Colocation",
        "Data center",
        "Nhật Bản",
        "AI"
      ]
    },
    {
      "title": "Các nhà lập pháp Arkansas đề xuất trung tâm dữ liệu trả thêm chi phí điện",
      "category": "Công việc",
      "date": "2026-12-04",
      "source": "Axios — Lawmakers float new data center power pay",
      "sourceUrl": "https://www.axios.com/local/nw-arkansas/2026/12/04/lawmakers-float-new-data-center-power-pay",
      "excerpt": "Các nhà lập pháp Arkansas đang bàn về cơ chế buộc dự án trung tâm dữ liệu đóng góp chi phí điện và hạ tầng mà dự án gây ra.",
      "insight": "Tranh luận về ai trả tiền cho nâng cấp lưới điện có thể dẫn tới thay đổi trong chi phí vận hành và mô hình hợp đồng của các trung tâm dữ liệu.",
      "reflection": "",
      "application": "Khi phân tích một thị trường, hãy xem biểu giá cho khách hàng công suất lớn, quy định phân bổ chi phí lưới và cam kết với cộng đồng.",
      "tags": [
        "Năng lượng",
        "Data center",
        "Chính sách",
        "Chi phí"
      ]
    },
    {
      "title": "Nước trở thành tài nguyên chiến lược trong làn sóng AI",
      "category": "Công việc",
      "date": "2026-12-02",
      "source": "Bloomberg — Water Has Become as Important as Oil in AI Boom, Veolia CEO Says",
      "sourceUrl": "https://www.bloomberg.com/news/articles/2026-12-02/water-has-become-as-important-as-oil-in-ai-boom-veolia-ceo-says",
      "excerpt": "Lãnh đạo Veolia cảnh báo nhu cầu làm mát trung tâm dữ liệu làm tăng cạnh tranh nguồn nước tại các khu vực khan hiếm; công nghệ tiết kiệm nước có thể mở ra cơ hội mới.",
      "insight": "Khả năng tiếp cận nước, cùng với điện, có thể quyết định nơi đặt cơ sở và công nghệ làm mát nào phù hợp.",
      "reflection": "",
      "application": "Bổ sung rủi ro nước vào đánh giá địa điểm: nguồn cấp, mức tiêu thụ, mùa khô và phương án tái sử dụng nhiệt/nước.",
      "tags": [
        "AI",
        "Data center",
        "Nước",
        "Bền vững"
      ]
    },
    {
      "title": "Nhu cầu điện Malaysia có thể tăng hơn gấp đôi đến năm 2050",
      "category": "Công việc",
      "date": "2026-11-27",
      "source": "Bloomberg — Data Centers to Double Malaysian Electricity Demand by 2050",
      "sourceUrl": "https://www.bloomberg.com/news/articles/2026-11-27/data-centers-to-double-malaysian-electricity-demand-by-2050",
      "excerpt": "Dự báo của Malaysia cho thấy nhu cầu điện toàn quốc có thể tăng mạnh đến năm 2050, trong đó mở rộng trung tâm dữ liệu là một động lực lớn.",
      "insight": "Tăng trưởng hạ tầng số có thể định hình quy hoạch điện quốc gia trong nhiều thập kỷ, vượt khỏi phạm vi riêng của ngành công nghệ.",
      "reflection": "",
      "application": "Theo dõi quy hoạch lưới, nguồn phát mới và cơ chế thị trường điện dành cho khách hàng tiêu thụ công suất lớn ở Đông Nam Á.",
      "tags": [
        "Năng lượng",
        "Malaysia",
        "Data center",
        "AI"
      ]
    },
    {
      "title": "Làn sóng trung tâm dữ liệu AI ở vùng Paris tạo sức ép năng lượng và môi trường",
      "category": "Công việc",
      "date": "2026-12-01",
      "source": "Le Monde — Boom of AI data-centers in Paris region poses energy and environmental challenges",
      "sourceUrl": "https://www.lemonde.fr/en/economy/article/2026/12/01/boom-of-ai-data-centers-in-paris-region-poses-energy-and-environmental-challenges_6792403_19.html",
      "excerpt": "Le Monde ghi nhận các dự án trung tâm dữ liệu lớn tại vùng Paris, trong đó có dự án được đề xuất lên tới 1,4 GW, làm nổi bật bài toán điện năng và tác động môi trường.",
      "insight": "Ngay cả khi vốn và nhu cầu sẵn có, tính khả thi của trung tâm dữ liệu còn gắn với quy hoạch địa phương, năng lực lưới và đánh giá môi trường.",
      "reflection": "",
      "application": "Khi đọc thông tin về một dự án, phân biệt công suất được đề xuất, được cấp phép, đang xây và đã vận hành.",
      "tags": [
        "AI",
        "Data center",
        "Năng lượng",
        "Pháp"
      ]
    }
  ]
};

