// productTexts.js  (SCRIPT THƯỜNG - KHÔNG export)

window.DEMO_PARTS = [
  "EssenViet hiện đang chạy bản demo. Dữ liệu đặc sản cho khu vực này có thể chưa đầy đủ nên nội dung hiển thị chỉ mang tính minh hoạ.",
  "Chúng mình chân thành xin lỗi vì sự bất tiện. Nhóm đang tiếp tục xác minh nguồn gốc và chuẩn hoá mô tả sản phẩm theo từng tỉnh/thành.",
  "Bạn có thể khám phá tạm thời bằng hình ảnh demo. EssenViet sẽ cập nhật sớm để trải nghiệm mua sắm vùng miền được trọn vẹn hơn.",
];

window.PROVINCE_PRIMARY = {
  VN33: "coffee",
  VN72: "coffee",
  VN30: "coffee",
  VN28: "coffee",
  VN57: "coffee",
  VN05: "coffee",
  VN35: "coffee",
  VN69: "tea",
  VN68: "tea",
  VN03: "tea",
  VN06: "tea",
  VN22: "tea",
  VN21: "tea",
  VN47: "rice",
  VN44: "rice",
  VN45: "rice",
  VN41: "rice",
  VN46: "rice",
  VN73: "rice",
  VNCT: "rice",
  VN52: "rice",
  VN49: "rice",
  VNHN: "rice",
  VN20: "rice",
};

window.PRODUCT_PARTS = {
  coffee: {
    VN33: [
      "Cà phê Đắk Lắk (Buôn Ma Thuột) là biểu tượng Robusta Việt Nam. Cao nguyên bazan đất đỏ giàu khoáng, nắng nhiều và mùa khô rõ rệt giúp hạt tích tụ hương vị đậm.",
      "Hạt chắc, vị đắng mạnh, hậu ngọt sâu và hương cacao rõ. Khác nhiều vùng khác ở độ “lì” và lực vị, rất hợp pha phin hoặc cold brew cho người thích cà phê đậm.",
      "Uống điều độ giúp tỉnh táo, tăng tập trung. Với Tây Nguyên, cà phê gắn cùng rẫy nương và niềm tự hào “thủ phủ cà phê”. Thử một ly để cảm nhận chất cao nguyên.",
    ],
    VN35: [
      "Cà phê Lâm Đồng nổi bật ở Đà Lạt và Di Linh, nơi địa hình cao và khí hậu mát quanh năm. Đất bazan màu mỡ giúp hạt chín chậm, giữ trọn hương thơm.",
      "Vị chua thanh, hương hoa quả nhẹ và hậu ngọt dễ chịu. So với cà phê vùng thấp, Lâm Đồng tinh tế hơn, phù hợp gu Arabica/Robusta cân bằng, uống “mượt” và dễ cảm.",
      "Cà phê hỗ trợ tỉnh táo, tăng tập trung. Văn hoá cà phê nơi đây gắn với nhịp sống chậm và những quán nhỏ trong sương. Nhấp một ngụm, bạn sẽ hiểu vì sao Đà Lạt đặc biệt.",
    ],
    VN72: [
      "Cà phê Đắk Nông đến từ cao nguyên bazan trẻ, đất tơi xốp và giàu dinh dưỡng. Nắng nhiều, biên độ nhiệt lớn giúp hạt phát triển đều và chắc tay.",
      "Vị đậm, ít chua, hậu ngọt rõ và mùi hương mạnh. Cà phê Đắk Nông mang nét mộc mạc, khoẻ khoắn—rất hợp gu thích vị “thẳng”, rõ nét, không cầu kỳ.",
      "Cà phê giúp tăng tỉnh táo và duy trì năng lượng. Với người dân, đó là câu chuyện khai phá đất đỏ và sự bền bỉ dựng xây cuộc sống mới. Thử một lần để cảm nhận chất “rắn rỏi” cao nguyên.",
    ],
    VN30: [
      "Cà phê Gia Lai nổi bật ở vùng Pleiku, nơi đất bazan dày và khí hậu khô ráo, gió nhiều. Điều kiện này giúp cây khoẻ, hạt chắc, lên vị ổn định.",
      "Vị đắng vừa, hương gỗ nhẹ và hậu ngọt kéo dài. Cà phê có cá tính rõ, hợp pha phin truyền thống: thơm, đậm nhưng không gắt, càng uống càng “đã”.",
      "Uống điều độ giúp giảm mệt mỏi, tăng tập trung. Với Gia Lai, cà phê gắn cùng rẫy đồi và đời sống cộng đồng Tây Nguyên. Mở phin cà phê là mở cả một nhịp sống cao nguyên.",
    ],
    VN28: [
      "Cà phê Kon Tum được trồng ở độ cao tương đối, khí hậu mát và đất bazan giàu khoáng. Nhờ chín chậm, hạt tích tụ hương vị cân bằng, dễ thưởng thức.",
      "Vị đậm vừa, ít chua, hậu ngọt nhẹ và hương thơm tự nhiên. So với vùng trung tâm Tây Nguyên, Kon Tum dịu hơn, hợp người thích cà phê “êm”, uống lâu không mệt vị.",
      "Cà phê hỗ trợ tỉnh táo tinh thần. Nơi biên viễn này, cà phê gắn với nhịp sống yên bình và sự cần mẫn của người làm nông. Thử một túi, bạn sẽ cảm được chất giản dị mà bền.",
    ],
    VN57: [
      "Cà phê Đồng Nai phổ biến ở các vùng đồi, Robusta là chủ đạo. Khí hậu nóng và nền đất đỏ pha xám tạo nên kiểu vị mạnh, đậm chất “cà phê quen thuộc”.",
      "Hạt vừa, vị đắng rõ, hương rang đậm và hậu ngọt ngắn. So với Tây Nguyên, Đồng Nai thiên về vị truyền thống, dễ pha chế, hợp uống sáng nhanh gọn hoặc phối sữa đá.",
      "Cà phê giúp tỉnh táo, tăng tập trung. Với Đồng Nai, đó là thức uống gắn nhịp sống năng động và người lao động. Một ly cà phê đậm—đủ để bắt đầu ngày mới.",
    ],
    VN05: [
      "Cà phê Sơn La nổi tiếng với Arabica trồng ở độ cao lớn. Khí hậu mát, đất núi giàu khoáng giúp hạt phát triển chậm, tạo hương vị tươi sáng và tinh tế.",
      "Vị chua thanh, hương hoa quả rõ và hậu ngọt nhẹ. So với Arabica Lâm Đồng, Sơn La thường “sáng acid” hơn, hợp pour-over hoặc cold brew để thấy rõ tầng hương.",
      "Cà phê giúp tỉnh táo và tạo cảm giác sảng khoái. Với Sơn La, đó là câu chuyện chuyển đổi cây trồng và khát vọng phát triển bền vững vùng cao. Thử một ly để thấy Bắc cũng có Arabica rất đáng nhớ.",
    ],
  },

  tea: {
    VN69: [
      "Chè Thái Nguyên nổi tiếng bậc nhất Việt Nam với hương cốm non đặc trưng. Vùng đồi thấp, khí hậu mát và sương sớm giúp búp chè nhỏ, xanh đậm, giàu tinh chất.",
      "Vị chát dịu, không gắt và ngọt hậu sâu, kéo dài rất rõ. So với nhiều vùng khác, Thái Nguyên “thanh mà đậm”, uống một ngụm là thấy mùi cốm và độ sạch vị.",
      "Chè giúp tỉnh táo tinh thần, hỗ trợ tiêu hoá khi dùng điều độ. Với người Thái Nguyên, ấm trà là câu chuyện hiếu khách và văn hoá đời thường. Nhấp chén chè, cảm nhận một miền trung du thật gần.",
    ],
    VN68: [
      "Chè Phú Thọ là vùng chè lâu đời miền Bắc với giống chè trung du truyền thống. Đồi thoải, đất đỏ vàng giàu khoáng và khí hậu nóng ẩm giúp cây chè bền bỉ quanh năm.",
      "Nước xanh vàng, vị chát vừa và hậu ngọt nhẹ. Chè Phú Thọ mộc mạc, dễ uống hằng ngày; không quá nồng hương nhưng ổn định, hợp mọi bữa trà gia đình.",
      "Chè giúp tỉnh táo, giảm mệt mỏi. Với Phú Thọ, cây chè gắn lịch sử canh tác vùng đất Tổ và những triền đồi xanh mướt. Uống một chén, thấy sự bình dị mà bền lâu.",
    ],
    VN03: [
      "Chè Hà Giang nổi tiếng với Shan tuyết cổ thụ trên núi cao. Khí hậu lạnh, sương mù dày và đất núi giàu khoáng tạo búp chè phủ lông trắng tự nhiên, hiếm có.",
      "Hương núi rừng rõ, chát mạnh lúc đầu nhưng ngọt sâu và kéo dài rất lâu. So với chè vùng thấp, Shan tuyết đậm vị và “dày” hậu hơn, uống ấm là thấy chất rừng.",
      "Chè giúp làm ấm cơ thể và tỉnh táo tinh thần. Với đồng bào vùng cao, chè gắn với rừng và lao động thủ công bền bỉ. Thử một ấm Shan tuyết để chạm vào khí trời Hà Giang.",
    ],
    VN06: [
      "Chè Yên Bái, đặc biệt Shan tuyết Suối Giàng, nổi tiếng nhờ độ cao và khí hậu mát lạnh. Sương mù dày và đất núi giàu khoáng giúp chè tích tụ hương vị tự nhiên.",
      "Búp to, nước vàng sánh, hương thanh khiết và ngọt hậu rõ. Chè Yên Bái uống êm, ít đắng hơn nhiều vùng khác nhưng vẫn sâu vị—càng uống càng thấy “mượt”.",
      "Chè hỗ trợ tỉnh táo và thư giãn. Với người Suối Giàng, chè là báu vật gắn phong tục và niềm tự hào về cây chè cổ thụ lâu năm. Nhấp một chén, nghe cả tiếng núi rừng.",
    ],
    VN22: [
      "Chè Nghệ An trồng ở vùng đồi núi phía Tây, đất đỏ vàng và khí hậu khắc nghiệt. Chính nắng gió làm nên hương vị mạnh mẽ—một kiểu chè “có lực” rất riêng.",
      "Nước vàng, vị chát rõ và hậu ngọt vừa. So với nhiều vùng khác, chè Nghệ An hợp người thích vị đậm, uống đậm sẽ “đã” và rõ nét, không nhẹ nhàng kiểu trà hoa.",
      "Chè giúp tỉnh táo, giảm mệt mỏi. Với người Nghệ An, cây chè gắn tinh thần chịu khó và khát vọng vươn lên. Một ấm trà đậm—đủ để kéo lại năng lượng cho cả ngày.",
    ],
    VN21: [
      "Chè Thanh Hóa nổi bật ở vùng đồi trung du, đất pha sỏi nhưng giàu khoáng. Khí hậu nóng ẩm giúp chè sinh trưởng mạnh, tạo kiểu vị dễ uống và thân thuộc.",
      "Nước xanh vàng, chát nhẹ và ngọt thanh. So với chè vùng cao, chè Thanh Hóa không quá gắt, hợp uống thường ngày—nhất là những lúc cần một chén trà để “hạ nhiệt” tâm trí.",
      "Chè giúp tỉnh táo, hỗ trợ tiêu hoá khi dùng điều độ. Với người dân, trà gắn buổi sum họp gia đình và nhịp sống giản dị. Mời bạn một chén chè—nhẹ mà ấm tình.",
    ],
  },

  rice: {
    VN47: [
      "Gạo Kiên Giang nổi tiếng với giống lúa thơm chất lượng cao và gạo trắng hạt dài xuất khẩu. Vùng Tây Nam Bộ có đồng bằng xen kẽ ven biển, đất phù sa pha mặn được cải tạo hợp lý.",
      "Hạt dài, trắng trong; cơm dẻo vừa và ngọt tự nhiên, không bở. So với nhiều vùng khác, gạo Kiên Giang cân bằng tốt: ăn cơm gia đình hay nấu cơm chiên đều hợp.",
      "Gạo cung cấp năng lượng ổn định cho lao động. Với người dân Kiên Giang, hạt gạo gắn cuộc sống sông nước và mùa gặt rộn ràng. Thử một bữa cơm thơm—để nhớ vị miền biển Tây.",
    ],
    VN44: [
      "Gạo An Giang là đại diện nổi bật của Đồng bằng sông Cửu Long. Đất phù sa dồi dào, địa hình bằng phẳng và nước ngọt quanh năm giúp lúa chín đều, hạt chắc.",
      "Hạt thon dài, cơm mềm dẻo và vị ngọt nhẹ. So với nhiều nơi khác, gạo ít bạc bụng và giữ hương lâu sau khi nấu, hợp bữa cơm hằng ngày lẫn nấu suất ăn.",
      "Gạo là nguồn năng lượng chính của gia đình Việt. Với An Giang, hạt gạo gắn mùa nước nổi và người nông dân cần mẫn giữa đồng lúa mênh mông. Mỗi hạt là một mùa vụ.",
    ],
    VN45: [
      "Gạo Đồng Tháp nổi tiếng từ vùng Đồng Tháp Mười, nơi đất phèn được cải tạo qua nhiều năm và nhận phù sa sông Tiền. Nắng nhiều, ít bão giúp lúa sinh trưởng ổn định.",
      "Hạt dài, đều; cơm dẻo mềm và ngọt hậu. So với nơi khác, gạo ít nát, hợp bữa cơm gia đình và cả kinh doanh quán ăn vì độ ổn định sau khi nấu.",
      "Gạo cung cấp tinh bột giúp no lâu và duy trì sức khoẻ. Với Đồng Tháp, hạt gạo là kết tinh kiên trì, gắn hình ảnh sen nở và đồng lúa xanh. Một chén cơm—một miền hiền hoà.",
    ],
    VN41: [
      "Gạo Long An được biết đến nhờ chất lượng ổn định và sản lượng lớn. Vùng đất giữa Đông và Tây Nam Bộ có phù sa pha phèn, được cải tạo hiệu quả để lúa phát triển quanh năm.",
      "Hạt thon, ít gãy; cơm dẻo vừa và vị thanh. So với nhiều vùng khác, gạo Long An không quá mềm nên rất hợp ăn hằng ngày: chan canh, ăn khô hay làm cơm hộp đều ổn.",
      "Gạo cung cấp năng lượng bền cho người lao động. Với Long An, hạt gạo gắn ruộng đồng và những ngày mùa bận rộn. Chọn gạo “ổn định” để bữa cơm nhà luôn ngon.",
    ],
    VN46: [
      "Gạo Tiền Giang nhờ đất phù sa ven sông Tiền nên hạt chắc và ngon. Khí hậu ấm áp, mưa vừa phải giúp lúa chín đều, tạo chất gạo phù hợp thị trường trong nước.",
      "Hạt dài, trắng; cơm mềm và ngọt. Độ dẻo cân bằng, dễ kết hợp nhiều món: kho, xào, canh chua hay cá kho đều hợp. So với nhiều nơi khác, gạo dễ ăn, ít kén người.",
      "Gạo là tinh bột quan trọng cung cấp năng lượng mỗi ngày. Với Tiền Giang, hạt gạo gắn đời sống miệt vườn và bữa cơm giản dị. Một bát cơm thơm—là thấy miền Tây gần ngay.",
    ],
    VN73: [
      "Gạo Hậu Giang tiêu biểu của vùng Tây sông Hậu. Địa hình thấp, đất phù sa pha phèn nhưng được cải tạo tốt, cộng nguồn nước dồi dào giúp lúa phát triển đều và ổn định.",
      "Hạt dài; cơm mềm, không bở và giữ độ dẻo lâu. So với nhiều vùng khác, gạo có vị ngọt rõ và rất dễ ăn, hợp cho cả người già và trẻ nhỏ trong gia đình.",
      "Gạo cung cấp năng lượng, hỗ trợ hoạt động thể chất. Với Hậu Giang, hạt gạo là thành quả cần cù gắn kênh rạch và ruộng lúa. Chọn gạo dẻo ngọt—để bữa cơm ấm hơn.",
    ],
    VNCT: [
      "Gạo Cần Thơ nổi bật nhờ đất phù sa sông Hậu và hệ thống thuỷ lợi phát triển. Khí hậu ôn hoà giúp lúa sinh trưởng tốt, phục vụ cả tiêu dùng lẫn xuất khẩu ổn định.",
      "Hạt đều, trắng; cơm dẻo mềm và thơm nhẹ. So với nhiều nơi khác, gạo ít tạp chất và dễ bảo quản, phù hợp gia đình mua dự trữ mà vẫn giữ chất lượng sau nhiều lần nấu.",
      "Gạo là nguồn năng lượng chính của bữa ăn Việt. Với Cần Thơ, hạt gạo gắn chợ nổi và sự trù phú miền Tây. Thử một bữa cơm thơm—nghe cả vị sông nước.",
    ],
    VN52: [
      "Gạo Sóc Trăng nổi tiếng với các giống ST24, ST25. Vùng ven biển có đất phù sa pha mặn và nắng gió đặc trưng—chính điều kiện này tạo hạt gạo thơm tự nhiên, trắng và dài.",
      "Cơm dẻo mềm, vị ngọt rõ và mùi thơm nổi bật hơn nhiều vùng khác. Gạo dễ tiêu hoá, phù hợp ăn hằng ngày lẫn đãi khách. Đây là kiểu “mở nắp nồi là thơm”.",
      "Gạo cung cấp năng lượng và thân thiện tiêu hoá. Với Sóc Trăng, hạt gạo là niềm tự hào, gắn văn hoá Khmer và cánh đồng thẳng cánh cò bay. Một bát cơm—một câu chuyện vươn ra thế giới.",
    ],
    VN49: [
      "Gạo Vĩnh Long trồng trên vùng phù sa giữa sông Tiền và sông Hậu nên đất rất màu mỡ. Khí hậu ôn hoà, ít thiên tai giúp lúa phát triển ổn định, hạt gạo đều và sạch.",
      "Hạt trắng, cơm mềm và vị ngọt tự nhiên. So với nhiều nơi khác, gạo Vĩnh Long dễ ăn, phù hợp nhiều đối tượng và nhiều cách nấu—từ cơm thường đến cháo đều ngon.",
      "Gạo cung cấp tinh bột giúp no lâu. Với Vĩnh Long, hạt gạo gắn miệt vườn và nếp sống hiền hoà. Thử một bữa cơm “ngọt hậu”—để nhớ vị quê chân chất.",
    ],
    VNHN: [
      "Gạo Hà Nội nổi tiếng với gạo tám thơm—hạt nhỏ, trắng và thơm tinh tế. Vùng phù sa sông Hồng cùng khí hậu bốn mùa tạo nên chất gạo thanh, hợp khẩu vị người thích vị nhẹ.",
      "Cơm mềm dẻo, mùi thơm dịu; để nguội vẫn ngon. So với nhiều nơi khác, gạo tám thơm có “độ thanh lịch” riêng: thơm vừa đủ, không nồng, ăn cùng món Việt rất hợp.",
      "Gạo dễ tiêu hoá, phù hợp bữa cơm gia đình. Với Hà Nội, hạt gạo gắn văn hoá ẩm thực tinh tế và nếp sống thanh lịch. Một bát cơm thơm—là thấy chất Tràng An.",
    ],
    VN20: [
      "Gạo Thái Bình là biểu tượng của “quê lúa” miền Bắc. Đất phù sa màu mỡ và khí hậu ôn hoà giúp lúa phát triển tốt, tạo hạt gạo đều và chất lượng ổn định.",
      "Hạt gạo chắc; cơm dẻo và vị ngọt. So với nhiều vùng khác, Thái Bình nổi bật ở sự “bền chất”: nấu nồi nào cũng ổn, hợp bữa cơm gia đình, cơm suất và cả bếp ăn tập thể.",
      "Gạo cung cấp năng lượng ổn định mỗi ngày. Với người Thái Bình, hạt gạo gắn truyền thống cần cù và niềm tự hào quê hương. Chọn gạo quê lúa—để bữa cơm luôn yên tâm.",
    ],
  },
};
