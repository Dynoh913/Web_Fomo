import type { CategoryItem, Product } from '../types';

export const DEFAULT_CATEGORIES: CategoryItem[] = [
  {
    id: 'my-pham',
    name: 'Mỹ phẩm',
    icon: '💄',
    description: 'Son, skincare, máy rửa mặt & đồ làm đẹp hot trend',
  },
  {
    id: 'quan-ao',
    name: 'Quần áo',
    icon: '👕',
    description: 'Áo khoác, quần ống rộng, giày sneaker đi học',
  },
  {
    id: 'gia-dung',
    name: 'Đồ gia dụng',
    icon: '🍳',
    description: 'Nồi lẩu mini, máy ép, đèn decor phòng trọ',
  },
  {
    id: 'hoc-tap',
    name: 'Đồ dùng học tập',
    icon: '📚',
    description: 'Bút highlight, bảng ghi chú, dụng cụ bàn học',
  },
  {
    id: 'do-an',
    name: 'Đồ ăn & Ăn vặt',
    icon: '🧋',
    description: 'Combo trà sữa tự pha, đồ ăn vặt hot TikTok',
  },
  {
    id: 'phu-kien',
    name: 'Phụ kiện',
    icon: '🎧',
    description: 'Tai nghe, bình giữ nhiệt, giá đỡ laptop',
  },
];

export const MOCK_PRODUCTS: Product[] = [
  // === ĐỒ GIA DỤNG (3 món) ===
  {
    id: 'gd-01',
    name: 'Nồi lẩu điện mini đa năng 1.5L chống dính',
    category: 'gia-dung',
    price: 249000,
    image:
      'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=600&q=80',
    trendTag: 'Hot TikTok',
    hypeScore: 84,
    actualUsageRate: 76,
    regretRate: 18,
    avgUsagePerMonth: 12,
    shortRealityNote:
      'Khá đáng tiền nếu ở trọ không có bếp từ, nhưng lớp chống dính hàng rẻ hay bong sau 4-5 tháng.',
    reviews: [
      {
        id: 'r-gd01-1',
        author: 'Minh Anh (K64 NEU)',
        usageDuration: 'Mới mua 3 ngày',
        stillUsing: true,
        rating: 5,
        comment:
          'Xinh xỉu luôn mọi người ơi, nấu mì với luộc trứng siêu nhanh, màu pastel hợp góc trọ.',
        isFomoPurchase: true,
      },
      {
        id: 'r-gd01-2',
        author: 'Hoàng Nam (Bách Khoa)',
        usageDuration: 'Sau 3 tháng',
        stillUsing: true,
        rating: 4,
        comment:
          'Dùng nấu mì, hấp đồ ăn tối ổn áp. Chỉ có điều lúc rửa phải cẩn thận kẻo nước vào ổ cắm dưới đáy.',
        isFomoPurchase: false,
      },
      {
        id: 'r-gd01-3',
        author: 'Thảo Vy (ĐH Mở)',
        usageDuration: 'Sau 5 tháng',
        stillUsing: false,
        rating: 2,
        comment:
          'Chống dính bong hết sau 4 tháng, chiên trứng dính chảo nên mình chuyển sang mua bếp hồng ngoại luôn.',
        isFomoPurchase: true,
      },
    ],
  },
  {
    id: 'gd-02',
    name: 'Máy ép trái cây cầm tay mini sạc USB',
    category: 'gia-dung',
    price: 320000,
    image:
      'https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=600&q=80',
    trendTag: 'Viral TikTok',
    hypeScore: 91,
    actualUsageRate: 28,
    regretRate: 68,
    avgUsagePerMonth: 2,
    shortRealityNote:
      'Đa số sinh viên dùng được 1 tuần đầu rồi lười rửa cối + sạc pin, cuối cùng vẫn ra quán mua trà sữa.',
    reviews: [
      {
        id: 'r-gd02-1',
        author: 'Khánh Linh (RMIT)',
        usageDuration: 'Mới mua 1 tuần',
        stillUsing: true,
        rating: 5,
        comment:
          'Nhìn aesthetic cực, xay bơ sữa yến mạch mang lên thư viện chill hết nấc!',
        isFomoPurchase: true,
      },
      {
        id: 'r-gd02-2',
        author: 'Đức Thịnh (UEH)',
        usageDuration: 'Sau 3 tháng',
        stillUsing: false,
        rating: 2,
        comment:
          'Pin yếu xìu, xay trái cây cứng chút là đứng máy. Rửa lưỡi dao lại lách cách nên cất tủ luôn rồi.',
        isFomoPurchase: true,
      },
      {
        id: 'r-gd02-3',
        author: 'Ngọc Hân (AJC)',
        usageDuration: 'Sau 4 tháng',
        stillUsing: false,
        rating: 1,
        comment:
          'Mua vì tưởng mình sẽ sống healthy, thực tế đóng bụi ở góc kệ từ tháng thứ 2.',
        isFomoPurchase: true,
      },
    ],
  },
  {
    id: 'gd-03',
    name: 'Đèn hoàng hôn sống ảo 16 màu kèm remote',
    category: 'gia-dung',
    price: 165000,
    image:
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=600&q=80',
    trendTag: 'Trending Decor',
    hypeScore: 93,
    actualUsageRate: 19,
    regretRate: 76,
    avgUsagePerMonth: 1,
    shortRealityNote:
      'Chụp đúng 2 bộ ảnh up story rồi bỏ xó vì ánh sáng quá gắt, không dùng để học bài được.',
    reviews: [
      {
        id: 'r-gd03-1',
        author: 'Phương Nhi (HUFLIT)',
        usageDuration: 'Mới mua 2 ngày',
        stillUsing: true,
        rating: 5,
        comment:
          'Chiếu lên tường phòng trọ nhìn như studio luôn, quay TikTok cực kỳ lung linh.',
        isFomoPurchase: true,
      },
      {
        id: 'r-gd03-2',
        author: 'Gia Bảo (KHTN)',
        usageDuration: 'Sau 3 tháng',
        stillUsing: false,
        rating: 2,
        comment:
          'Bật đúng 2 lần chụp ảnh xong chói mắt quá tắt luôn, giờ mất cả remote.',
        isFomoPurchase: true,
      },
    ],
  },

  // === MỸ PHẨM (3 món) ===
  {
    id: 'mp-01',
    name: 'Son kem lì màu cam đất hot trend Douyin',
    category: 'my-pham',
    price: 265000,
    image:
      'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80',
    trendTag: 'Hot Douyin',
    hypeScore: 89,
    actualUsageRate: 46,
    regretRate: 48,
    avgUsagePerMonth: 5,
    shortRealityNote:
      'Màu lên filter rất đẹp nhưng ngoài đời dễ xỉn da nếu không makeup kỹ, chất son hơi khô môi.',
    reviews: [
      {
        id: 'r-mp01-1',
        author: 'Thanh Trúc (ULIS)',
        usageDuration: 'Mới nhận hàng',
        stillUsing: true,
        rating: 5,
        comment: 'Vỏ son sang xịn mịn, swatch ra tay giống y hệt clip review!',
        isFomoPurchase: true,
      },
      {
        id: 'r-mp01-2',
        author: 'Mai Phương (FTU)',
        usageDuration: 'Sau 3 tháng',
        stillUsing: false,
        rating: 3,
        comment:
          'Hôm nào đi học vội mặt mộc đánh màu này bị bợt hẳn đi. Giờ quay lại dùng màu đỏ đất cũ.',
        isFomoPurchase: true,
      },
      {
        id: 'r-mp01-3',
        author: 'Lan Anh (HUST)',
        usageDuration: 'Sau 3 tháng',
        stillUsing: true,
        rating: 4,
        comment:
          'Phải dưỡng môi kỹ trước khi đánh, hợp đi chụp kỷ yếu hoặc đi chơi tối có makeup.',
        isFomoPurchase: false,
      },
    ],
  },
  {
    id: 'mp-02',
    name: 'Máy rửa mặt sóng âm mini đầu silicon',
    category: 'my-pham',
    price: 390000,
    image:
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80',
    trendTag: 'Livestream Deal',
    hypeScore: 82,
    actualUsageRate: 34,
    regretRate: 61,
    avgUsagePerMonth: 3,
    shortRealityNote:
      'Dùng sai tần suất dễ làm rát da nhạy cảm; phần lớn sinh viên thấy rửa bằng tay vẫn nhanh và sạch hơn.',
    reviews: [
      {
        id: 'r-mp02-1',
        author: 'Quỳnh Như (IUH)',
        usageDuration: 'Mới mua 5 ngày',
        stillUsing: true,
        rating: 5,
        comment: 'Rung êm, cảm giác rửa mặt chuyên nghiệp như đi spa.',
        isFomoPurchase: true,
      },
      {
        id: 'r-mp02-2',
        author: 'Bảo Trâm (Y Dược)',
        usageDuration: 'Sau 3 tháng',
        stillUsing: false,
        rating: 2,
        comment:
          'Da mình hơi mỏng, dùng tuần 3 lần bị nổi mụn ẩn nhẹ nên bác sĩ da liễu khuyên ngưng. Phí tiền ghê.',
        isFomoPurchase: true,
      },
    ],
  },
  {
    id: 'mp-03',
    name: 'Sữa rửa mặt dịu nhẹ pH 5.5 cho da nhạy cảm',
    category: 'my-pham',
    price: 195000,
    image:
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=600&q=80',
    trendTag: 'Best Seller',
    hypeScore: 68,
    actualUsageRate: 92,
    regretRate: 6,
    avgUsagePerMonth: 58,
    shortRealityNote:
      'Món thiết yếu dùng sáng tối mỗi ngày, ít rủi ro FOMO và chi phí mỗi lần dùng cực thấp.',
    reviews: [
      {
        id: 'r-mp03-1',
        author: 'Tuấn Kiệt (HCMUS)',
        usageDuration: 'Sau 3 tháng',
        stillUsing: true,
        rating: 5,
        comment:
          'Rửa xong không bị căng kít da, chai to dùng gần 4 tháng chưa hết, siêu tiết kiệm.',
        isFomoPurchase: false,
      },
      {
        id: 'r-mp03-2',
        author: 'Hải Yến (TMU)',
        usageDuration: 'Sau 6 tháng',
        stillUsing: true,
        rating: 5,
        comment:
          'Đã mua lại chai thứ 2. Không quá thơm nhưng lành tính, dùng hàng ngày rất ổn.',
        isFomoPurchase: false,
      },
    ],
  },

  // === QUẦN ÁO (3 món) ===
  {
    id: 'qa-01',
    name: 'Áo khoác Bomber Local Brand form rộng unisex',
    category: 'quan-ao',
    price: 490000,
    image:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80',
    trendTag: 'Viral Threads',
    hypeScore: 87,
    actualUsageRate: 58,
    regretRate: 35,
    avgUsagePerMonth: 6,
    shortRealityNote:
      'Form đẹp nhưng vải dù dày khá nóng ở miền Nam; cân nhắc nếu tủ đồ đã có 2-3 áo khoác.',
    reviews: [
      {
        id: 'r-qa01-1',
        author: 'Hoàng Long (PTIT)',
        usageDuration: 'Mới mua 1 tuần',
        stillUsing: true,
        rating: 5,
        comment: 'Mặc lên form boxy cháy phố cực kỳ, phối quần jean bao ngầu.',
        isFomoPurchase: true,
      },
      {
        id: 'r-qa01-2',
        author: 'Trung Hiếu (UFM)',
        usageDuration: 'Sau 3 tháng',
        stillUsing: false,
        rating: 3,
        comment:
          'Ở Sài Gòn nóng quá mặc được đúng mấy hôm mưa bão, còn lại toàn treo tủ cho đẹp.',
        isFomoPurchase: true,
      },
      {
        id: 'r-qa01-3',
        author: 'Minh Đức (HANU)',
        usageDuration: 'Sau 3 tháng',
        stillUsing: true,
        rating: 4,
        comment:
          'Ngoài Hà Nội mùa thu đông mặc đi học khá ổn, chắn gió tốt, khóa kéo chắc chắn.',
        isFomoPurchase: false,
      },
    ],
  },
  {
    id: 'qa-02',
    name: 'Quần ống rộng vải tuyết mưa basic đi học',
    category: 'quan-ao',
    price: 210000,
    image:
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&q=80',
    trendTag: 'Basic Must-Have',
    hypeScore: 64,
    actualUsageRate: 88,
    regretRate: 9,
    avgUsagePerMonth: 16,
    shortRealityNote:
      'Dễ phối với mọi áo thun/sơ mi đi học lẫn đi làm thêm, không lo lỗi mốt.',
    reviews: [
      {
        id: 'r-qa02-1',
        author: 'Thu Hà (SGU)',
        usageDuration: 'Sau 3 tháng',
        stillUsing: true,
        rating: 5,
        comment:
          'Tuần nào cũng mặc ít nhất 3 buổi đi học, vải ít nhăn nên sáng dậy mặc đi luôn không cần ủi.',
        isFomoPurchase: false,
      },
      {
        id: 'r-qa02-2',
        author: 'Kiều My (NEU)',
        usageDuration: 'Sau 4 tháng',
        stillUsing: true,
        rating: 4,
        comment:
          'Giặt máy nhiều lần vẫn giữ form ổn, giá 210k quá hời cho sinh viên.',
        isFomoPurchase: false,
      },
    ],
  },
  {
    id: 'qa-03',
    name: 'Giày sneaker độn đế 6cm phong cách Hàn Quốc',
    category: 'quan-ao',
    price: 450000,
    image:
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80',
    trendTag: 'Hot TikTok',
    hypeScore: 88,
    actualUsageRate: 32,
    regretRate: 64,
    avgUsagePerMonth: 2,
    shortRealityNote:
      'Hack dáng tốt khi đứng chụp ảnh nhưng đế nặng và cứng, đi bộ từ bãi xe lên giảng đường rất đau gót.',
    reviews: [
      {
        id: 'r-qa03-1',
        author: 'Yến Nhi (HUTECH)',
        usageDuration: 'Mới mua 4 ngày',
        stillUsing: true,
        rating: 5,
        comment: 'Mang vào cao hẳn lên, lên hình chân dài miên man luôn!',
        isFomoPurchase: true,
      },
      {
        id: 'r-qa03-2',
        author: 'Mỹ Duyên (UEL)',
        usageDuration: 'Sau 3 tháng',
        stillUsing: false,
        rating: 2,
        comment:
          'Đôi này nặng gần 1kg, đi bộ quanh sân trường 15 phút là phồng rộp gót chân. Giờ toàn đi dép lê hoặc sneaker nhẹ.',
        isFomoPurchase: true,
      },
    ],
  },

  // === PHỤ KIỆN / KHÁC (3 món) ===
  {
    id: 'pk-01',
    name: 'Tai nghe chụp tai retro decor bàn học Bluetooth',
    category: 'phu-kien',
    price: 380000,
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    trendTag: 'Study Aesthetic',
    hypeScore: 86,
    actualUsageRate: 41,
    regretRate: 54,
    avgUsagePerMonth: 4,
    shortRealityNote:
      'Chủ yếu để đeo chụp ảnh quán cafe và đặt decor bàn; đeo học quá 45 phút bị đau vành tai.',
    reviews: [
      {
        id: 'r-pk01-1',
        author: 'Gia Huy (FPT)',
        usageDuration: 'Mới mua 1 tuần',
        stillUsing: true,
        rating: 5,
        comment: 'Màu kem vintage đẹp xuất sắc, để cạnh laptop nhìn góc học tập xịn hẳn.',
        isFomoPurchase: true,
      },
      {
        id: 'r-pk01-2',
        author: 'Nhật Minh (VLU)',
        usageDuration: 'Sau 3 tháng',
        stillUsing: false,
        rating: 2,
        comment:
          'Âm thanh tầm trung, đệm tai hơi bí và kẹp chặt đầu. Mình quay lại dùng tai nghe dây nhét tai cũ cho nhẹ.',
        isFomoPurchase: true,
      },
    ],
  },
  {
    id: 'pk-02',
    name: 'Bình giữ nhiệt 1L kèm ống hút phong cách Mỹ',
    category: 'phu-kien',
    price: 279000,
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
    trendTag: 'Viral TikTok',
    hypeScore: 83,
    actualUsageRate: 67,
    regretRate: 28,
    avgUsagePerMonth: 18,
    shortRealityNote:
      'Giữ đá rất lâu nếu để cố định ở bàn học, nhưng khá cồng kềnh và nặng nếu nhét balo đi xe buýt.',
    reviews: [
      {
        id: 'r-pk02-1',
        author: 'Thúy An (Kinh tế TP.HCM)',
        usageDuration: 'Sau 3 tháng',
        stillUsing: true,
        rating: 4,
        comment:
          'Nhờ bình to nên uống đủ 2L nước mỗi ngày, tiết kiệm tiền mua nước đóng chai ở căn tin.',
        isFomoPurchase: false,
      },
      {
        id: 'r-pk02-2',
        author: 'Văn Toàn (Gò Vấp)',
        usageDuration: 'Sau 3 tháng',
        stillUsing: false,
        rating: 3,
        comment:
          'Đổ đầy nước nặng cả ký, mang đi học bằng xe buýt bất tiện nên toàn để ở nhà.',
        isFomoPurchase: true,
      },
    ],
  },
  {
    id: 'pk-03',
    name: 'Giá đỡ laptop hợp kim nhôm gấp gọn tản nhiệt',
    category: 'phu-kien',
    price: 145000,
    image:
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80',
    trendTag: 'Thực dụng cao',
    hypeScore: 55,
    actualUsageRate: 90,
    regretRate: 7,
    avgUsagePerMonth: 26,
    shortRealityNote:
      'Giá rẻ bằng 4 ly trà sữa nhưng cứu cổ vai gáy sinh viên chạy deadline mỗi ngày.',
    reviews: [
      {
        id: 'r-pk03-1',
        author: 'Quốc Bảo (CNTT)',
        usageDuration: 'Sau 3 tháng',
        stillUsing: true,
        rating: 5,
        comment:
          'Gọn nhẹ bỏ vừa ngăn chống sốc balo, nâng màn hình lên đỡ mỏi cổ hẳn khi code khuya.',
        isFomoPurchase: false,
      },
      {
        id: 'r-pk03-2',
        author: 'Lan Phương (Báo chí)',
        usageDuration: 'Sau 6 tháng',
        stillUsing: true,
        rating: 5,
        comment:
          'Dùng mỗi ngày 6-8 tiếng vẫn chắc chắn, không bị rung lắc khi gõ phím.',
        isFomoPurchase: false,
      },
    ],
  },

  // === ĐỒ DÙNG HỌC TẬP (2 món) ===
  {
    id: 'ht-01',
    name: 'Bảng ghi chú mica trong suốt phát sáng đèn LED bàn học',
    category: 'hoc-tap',
    price: 139000,
    image:
      'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=600&q=80',
    trendTag: 'Study Aesthetic',
    hypeScore: 85,
    actualUsageRate: 36,
    regretRate: 59,
    avgUsagePerMonth: 3,
    shortRealityNote:
      'Tuần đầu viết to-do list rất chăm nhưng mực bút dạ hay lem và khó lau sạch, sau đó toàn dùng app điện thoại.',
    reviews: [
      {
        id: 'r-ht01-1',
        author: 'Ngọc Mai (UEH)',
        usageDuration: 'Mới mua 3 ngày',
        stillUsing: true,
        rating: 5,
        comment: 'Bật đèn lên ban đêm nhìn góc học tập chill như vlog Hàn Quốc.',
        isFomoPurchase: true,
      },
      {
        id: 'r-ht01-2',
        author: 'Minh Quân (Bách Khoa)',
        usageDuration: 'Sau 3 tháng',
        stillUsing: false,
        rating: 2,
        comment: 'Viết vài lần là mặt mica bị trầy, lau không sạch hẳn nên cất luôn.',
        isFomoPurchase: true,
      },
    ],
  },
  {
    id: 'ht-02',
    name: 'Bộ 6 bút highlight màu pastel không lem mực vở',
    category: 'hoc-tap',
    price: 55000,
    image:
      'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=600&q=80',
    trendTag: 'Best Seller',
    hypeScore: 72,
    actualUsageRate: 91,
    regretRate: 5,
    avgUsagePerMonth: 22,
    shortRealityNote:
      'Giá chỉ bằng 1.5 ly trà sữa nhưng dùng xuyên suốt cả học kỳ ôn thi rất đáng tiền.',
    reviews: [
      {
        id: 'r-ht02-1',
        author: 'Thảo Nguyên (FTU)',
        usageDuration: 'Sau 3 tháng',
        stillUsing: true,
        rating: 5,
        comment: 'Màu dịu mắt, không bị chói khi đọc giáo trình buổi tối.',
        isFomoPurchase: false,
      },
      {
        id: 'r-ht02-2',
        author: 'Quốc Anh (Kinh tế Luật)',
        usageDuration: 'Sau 4 tháng',
        stillUsing: true,
        rating: 5,
        comment: 'Mực ra đều, tô lên chữ bút bi không bị nhòe.',
        isFomoPurchase: false,
      },
    ],
  },

  // === ĐỒ ĂN & ĂN VẶT (2 món) ===
  {
    id: 'da-01',
    name: 'Set nguyên liệu trà sữa trân châu đường đen tự nấu 15 ly',
    category: 'do-an',
    price: 125000,
    image:
      'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=600&q=80',
    trendTag: 'Hot TikTok',
    hypeScore: 88,
    actualUsageRate: 44,
    regretRate: 52,
    avgUsagePerMonth: 2,
    shortRealityNote:
      'Tiết kiệm so với mua ngoài nếu chịu khó luộc trân châu 40 phút, nhưng nhiều bạn nấu 1-2 lần rồi lười bỏ dở cả túi.',
    reviews: [
      {
        id: 'r-da01-1',
        author: 'Bích Ngọc (SGU)',
        usageDuration: 'Mới mua 5 ngày',
        stillUsing: true,
        rating: 4,
        comment: 'Nấu cùng bạn cùng phòng vui lắm, vị cũng khá giống ngoài quán.',
        isFomoPurchase: true,
      },
      {
        id: 'r-da01-2',
        author: 'Hữu Phước (Nông Lâm)',
        usageDuration: 'Sau 2 tháng',
        stillUsing: false,
        rating: 2,
        comment: 'Luộc trân châu mất công quá, nửa bịch còn lại để cứng ngắc trong tủ.',
        isFomoPurchase: true,
      },
    ],
  },
  {
    id: 'da-02',
    name: 'Hộp khô gà lá chanh bơ tỏi 500g ăn vặt ký túc xá',
    category: 'do-an',
    price: 110000,
    image:
      'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80',
    trendTag: 'Ăn vặt KTX',
    hypeScore: 76,
    actualUsageRate: 86,
    regretRate: 12,
    avgUsagePerMonth: 10,
    shortRealityNote:
      'Dễ ăn khi chạy deadline đêm, nhớ xem kỹ hạn sử dụng và nơi bán uy tín.',
    reviews: [
      {
        id: 'r-da02-1',
        author: 'Thanh Tùng (Bách Khoa)',
        usageDuration: 'Sau 1 tháng',
        stillUsing: true,
        rating: 5,
        comment: 'Hộp đầy đặn, ăn kèm mì gói buổi tối hết sạch trong 2 tuần.',
        isFomoPurchase: false,
      },
      {
        id: 'r-da02-2',
        author: 'Diệu Linh (ĐH Mở)',
        usageDuration: 'Sau 2 tháng',
        stillUsing: true,
        rating: 4,
        comment: 'Giòn thơm, hơi cay nhẹ, mua chung với bạn phòng trọ rất kinh tế.',
        isFomoPurchase: false,
      },
    ],
  },
];
