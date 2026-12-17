/* Tran Tu portfolio v3: language (EN/VI), scroll effects, services rail, archive, viewer, case sheets.
   English sits in index.html; Vietnamese in VI below (same keys as data-i / data-ia). Built by _work/build.js. */
(function () {
  'use strict';
  var ITEMS = [{"g":"hd","src":"img/kv-tong-ket-quy-iii.webp","w":1125,"h":1500,"en":"Q3/2024 results conference","vi":"Hội nghị tổng kết quý III/2024"},{"g":"hd","src":"img/king-queen-2025.webp","w":1125,"h":1500,"en":"King & Queen 2025 · event key visual","vi":"King & Queen 2025 · key visual sự kiện"},{"g":"hd","src":"img/vuon-hong-chien-cong.webp","w":1070,"h":1500,"en":"“Vườn hồng chiến công” · sales contest poster","vi":"“Vườn hồng chiến công” · poster thi đua bán hàng"},{"g":"hd","src":"img/bao-cao-thanh-tich-2024.webp","w":1125,"h":1500,"en":"2024 results report · infographic post","vi":"Báo cáo thành tích 2024 · bài đăng infographic"},{"g":"hd","src":"img/thi-dua-sinh-nhat.webp","w":1073,"h":1500,"en":"Company birthday sales contest · poster","vi":"Thi đua đón sinh nhật công ty · poster"},{"g":"hd","src":"img/top5-doanh-so.webp","w":1000,"h":1500,"en":"Top 5 sales stars Q1/2025 · leaderboard post","vi":"Top 5 siêu sao doanh số quý 1/2025 · bài vinh danh"},{"g":"hd","src":"img/thang-10.webp","w":1125,"h":1500,"en":"October · monthly motivation key visual","vi":"Tháng 10 · key visual tạo động lực"},{"g":"hd","src":"img/timeline-da-nang.webp","w":1125,"h":1500,"en":"Office expansion timeline · infographic","vi":"Timeline mở văn phòng · infographic"},{"g":"hd","src":"img/ngay-gia-dinh.webp","w":1125,"h":1500,"en":"Vietnamese Family Day 28/06 · post","vi":"Ngày Gia đình Việt Nam 28/06 · bài đăng"},{"g":"hd","src":"img/giang-sinh-hdhomes.webp","w":1125,"h":1500,"en":"Christmas greeting · post","vi":"Thiệp chúc Giáng sinh · bài đăng"},{"g":"hd","src":"img/dao-tao-ai.webp","w":1125,"h":1500,"en":"AI training session · invitation","vi":"Đào tạo ứng dụng AI · thư mời"},{"g":"hd","src":"img/dao-tao-ads-fb.webp","w":1125,"h":1500,"en":"Facebook Ads training · invitation","vi":"Đào tạo Facebook Ads · thư mời"},{"g":"hd","src":"img/tuyen-dung-gioi-han.webp","w":1500,"h":1500,"en":"Recruitment · “No limit on income”","vi":"Tuyển dụng · “Thu nhập không giới hạn”"},{"g":"hd","src":"img/quy-dinh-trang-phuc-1.webp","w":1500,"h":1000,"en":"Dress code · internal infographic (1)","vi":"Quy định trang phục · infographic nội bộ (1)"},{"g":"hd","src":"img/quy-dinh-trang-phuc-2.webp","w":1500,"h":1000,"en":"Dress code · internal infographic (2)","vi":"Quy định trang phục · infographic nội bộ (2)"},{"g":"hd","src":"img/kv-pickleball.webp","w":1079,"h":1500,"en":"Pickleball Championships 2025 · key visual","vi":"Pickleball Championships 2025 · key visual"},{"g":"hd","src":"img/decal-huy-chuong-1.webp","w":1500,"h":1500,"en":"Champion medal decal","vi":"Decal huy chương Vô địch"},{"g":"hd","src":"img/decal-huy-chuong2.webp","w":1500,"h":1500,"en":"Runner-up medal decal","vi":"Decal huy chương Giải Nhì"},{"g":"hd","src":"img/decal-huy-chuong3.webp","w":1500,"h":1500,"en":"Third-place medal decal","vi":"Decal huy chương Giải Ba"},{"g":"hd","src":"img/decal-dan-pb-1.webp","w":1500,"h":600,"en":"Pickleball decal · Champion","vi":"Decal dán Pickleball · Vô địch"},{"g":"hd","src":"img/decal-dan-pb-2.webp","w":1500,"h":600,"en":"Pickleball decal · Runner-up","vi":"Decal dán Pickleball · Giải Nhì"},{"g":"hd","src":"img/decal-dan-pb-3.webp","w":1500,"h":600,"en":"Pickleball decal · Third place","vi":"Decal dán Pickleball · Giải Ba"},{"g":"hd","src":"img/backdrop-khai-truong-6x3m.webp","w":1500,"h":750,"en":"Opening backdrop 6 × 3 m","vi":"Backdrop khai trương 6 × 3 m"},{"g":"hd","src":"img/kv-16x9.webp","w":1500,"h":843,"en":"16:9 key visual · HDHomes people for HDHomes","vi":"Key visual 16:9 · Người HDHomes vì HDHomes"},{"g":"hd","src":"img/cs-thuong-cho-khach.webp","w":999,"h":1500,"en":"Customer reward policy","vi":"Chính sách thưởng cho khách"},{"g":"hd","src":"img/thong-bao-khan.webp","w":1201,"h":1500,"en":"30-day countdown","vi":"Đếm ngược 30 ngày"},{"g":"hd","src":"img/chuc-t4.webp","w":1500,"h":843,"en":"Welcome April · holiday poster","vi":"Chào tháng 4 · poster ngày lễ"},{"g":"hd","src":"img/giao-luu-bong-a.webp","w":1125,"h":1500,"en":"Friendly football match","vi":"Trận giao hữu bóng đá"},{"g":"hd","src":"img/lich-su-kien-t6.webp","w":1252,"h":1500,"en":"June event calendar","vi":"Lịch sự kiện tháng 6"},{"g":"hd","src":"img/ban-do-duong-chay.webp","w":1500,"h":890,"en":"Running route map","vi":"Bản đồ đường chạy"},{"g":"hd","src":"img/tuyen-dung-hdh1.webp","w":1200,"h":1200,"en":"Recruitment","vi":"Tuyển dụng"},{"g":"hd","src":"img/tuyen-dung-o2.webp","w":1500,"h":1125,"en":"Recruitment · sales warriors","vi":"Tuyển dụng · chiến binh kinh doanh"},{"g":"hd","src":"img/tuyen-dung-ocp23.webp","w":1500,"h":1500,"en":"Recruitment · Ocean Park 3","vi":"Tuyển dụng · Ocean Park 3"},{"g":"hd","src":"img/2.webp","w":1148,"h":1500,"en":"Recruitment · build a career","vi":"Tuyển dụng · kiến tạo sự nghiệp"},{"g":"sale","src":"img/chinh-thuc-bk-nothern-square.webp","w":1000,"h":1397,"en":"Northern Square booking","vi":"Booking Northern Square"},{"g":"sale","src":"img/k3-1313.webp","w":1500,"h":1500,"en":"Kyoto · unit K3-1313","vi":"Kyoto · căn K3-1313"},{"g":"sale","src":"img/km3-70.webp","w":1121,"h":1500,"en":"Royal Island · KM3-70","vi":"Royal Island · KM3-70"},{"g":"sale","src":"img/0902.webp","w":1121,"h":1500,"en":"Capital Square · C4-0902","vi":"Capital Square · C4-0902"},{"g":"sale","src":"img/tla-743-frame-video.webp","w":1500,"h":1500,"en":"Video frame TLA-743","vi":"Khung video TLA-743"},{"g":"sale","src":"img/quy-cach-gap.webp","w":979,"h":1500,"en":"K-Park Avenue · fold spec","vi":"K-Park Avenue · quy cách gập"},{"g":"sale","src":"img/to-gap-imperia-signature.webp","w":1434,"h":3822,"en":"Imperia Signature · folded flyer","vi":"Imperia Signature · tờ gập"},{"g":"sale","src":"img/booking-global-gate.webp","w":1125,"h":1500,"en":"Masterise Global Gate booking · launch poster","vi":"Booking Masterise Global Gate · poster ra mắt"},{"g":"sale","src":"img/quy-can-lumiere.webp","w":1125,"h":1500,"en":"Lumiere Prime Hills · unit inventory sheet","vi":"Lumiere Prime Hills · bảng quỹ căn"},{"g":"sale","src":"img/p0211.webp","w":886,"h":1500,"en":"Unit P.0211 · information sheet","vi":"Căn P.0211 · thông tin căn"},{"g":"sale","src":"img/thu-moi-toa-a1.webp","w":1048,"h":1500,"en":"Tower A1 launch · event invitation","vi":"Giới thiệu toà A1 · thư mời sự kiện"},{"g":"tmr","src":"img/branding.webp","w":1500,"h":1500,"en":"Meptech · brand identity","vi":"Meptech · nhận diện thương hiệu"},{"g":"tmr","src":"img/interior-work.webp","w":1500,"h":1500,"en":"Meptech · Interior Works","vi":"Meptech · Interior Works"},{"g":"tmr","src":"img/our-work-processs.webp","w":1500,"h":1500,"en":"Meptech · work process","vi":"Meptech · quy trình làm việc"},{"g":"tmr","src":"img/not-your-typical-drawer.webp","w":1500,"h":1500,"en":"Meptech · Not Your Typical Drawer","vi":"Meptech · Not Your Typical Drawer"},{"g":"tmr","src":"img/reinstatement-works.webp","w":1500,"h":1500,"en":"Meptech · Reinstatement Works","vi":"Meptech · Reinstatement Works"},{"g":"tmr","src":"img/artboard-1.webp","w":1500,"h":1500,"en":"Meptech · Painting Trends 2022","vi":"Meptech · Painting Trends 2022"},{"g":"tmr","src":"img/aerial-wshop.webp","w":1080,"h":1080,"en":"Trium Fitness · Aerial Teacher Training","vi":"Trium Fitness · Aerial Teacher Training"},{"g":"tmr","src":"img/aerial-wshop-1.webp","w":1080,"h":1080,"en":"Trium Fitness · Aerial Teacher Training (2)","vi":"Trium Fitness · Aerial Teacher Training (2)"},{"g":"tmr","src":"img/aerial-yoga.webp","w":1080,"h":1080,"en":"Trium Fitness · Aerial Yoga tips","vi":"Trium Fitness · Aerial Yoga tips"},{"g":"tmr","src":"img/benefits-of-whell-yoga.webp","w":1080,"h":1080,"en":"Trium Fitness · Wheel Yoga","vi":"Trium Fitness · Wheel Yoga"},{"g":"tmr","src":"img/trium-1x1.webp","w":1080,"h":1080,"en":"Trium Fitness · 50% offer","vi":"Trium Fitness · ưu đãi 50%"},{"g":"tmr","src":"img/edm-trium.webp","w":719,"h":1500,"en":"Trium Fitness · EDM","vi":"Trium Fitness · EDM"},{"g":"tmr","src":"img/newwebsiteedm.webp","w":906,"h":1500,"en":"Trium Fitness · EDM new website","vi":"Trium Fitness · EDM website mới"},{"g":"tmr","src":"img/30-moduspace-1.webp","w":1080,"h":1080,"en":"Moduspace · Great Sale","vi":"Moduspace · Great Sale"},{"g":"tmr","src":"img/banner-fb-modu.webp","w":1500,"h":570,"en":"Moduspace · banner Facebook","vi":"Moduspace · banner Facebook"},{"g":"tmr","src":"img/giveaway-results.webp","w":1500,"h":1500,"en":"Moduspace · giveaway results","vi":"Moduspace · kết quả giveaway"},{"g":"tmr","src":"img/5-reasons-why.webp","w":1500,"h":1500,"en":"SuisseBase · 5 reasons why","vi":"SuisseBase · 5 reasons why"},{"g":"tmr","src":"img/suissebase-got-you-covered.webp","w":1500,"h":1500,"en":"SuisseBase · We got you covered","vi":"SuisseBase · We got you covered"},{"g":"tmr","src":"img/register-5-minutes.webp","w":1500,"h":1500,"en":"SuisseBase · sign up in 5 minutes","vi":"SuisseBase · đăng ký trong 5 phút"},{"g":"tmr","src":"img/elontechx-bookfest.webp","w":1500,"h":1500,"en":"ELONTECH · BookFest","vi":"ELONTECH · BookFest"},{"g":"tmr","src":"img/techshow-2022-1.webp","w":1500,"h":1500,"en":"ELONTECH · Singapore Tech Show 2022","vi":"ELONTECH · Singapore Tech Show 2022"},{"g":"tmr","src":"img/edm-1.webp","w":1500,"h":4384,"en":"TMR Media · EDM Top 8 Grants","vi":"TMR Media · EDM Top 8 Grants"},{"g":"tmr","src":"img/grill-chill.webp","w":1500,"h":1500,"en":"Grill & Chill","vi":"Grill & Chill"},{"g":"tmr","src":"img/ready-set-grill.webp","w":1500,"h":1500,"en":"Ready, Set, Grill","vi":"Ready, Set, Grill"},{"g":"tmr","src":"img/sound-bath.webp","w":1080,"h":1080,"en":"Trium Fitness · Sound Bath workshop","vi":"Trium Fitness · Sound Bath workshop"},{"g":"tmr","src":"img/edm-8th.webp","w":722,"h":1500,"en":"Trium Fitness · EDM healthy habits","vi":"Trium Fitness · EDM thói quen lành mạnh"},{"g":"tmr","src":"img/edm-10th.webp","w":667,"h":1500,"en":"Trium Fitness · EDM rewards challenge","vi":"Trium Fitness · EDM thử thách nhận quà"},{"g":"tmr","src":"img/edm-11th.webp","w":768,"h":1500,"en":"Trium Fitness · EDM yoga poses","vi":"Trium Fitness · EDM tư thế yoga"},{"g":"tmr","src":"img/welcome-moduspace.webp","w":1080,"h":1080,"en":"Moduspace · welcome offer 20%","vi":"Moduspace · ưu đãi chào mừng 20%"},{"g":"tmr","src":"img/new-corner.webp","w":1080,"h":1080,"en":"Moduspace · new corner unit giveaway","vi":"Moduspace · giveaway tủ góc mới"},{"g":"tmr","src":"img/new-corner-2.webp","w":1080,"h":1080,"en":"Moduspace · corner unit giveaway (2)","vi":"Moduspace · giveaway tủ góc (2)"},{"g":"tmr","src":"img/paint-ss500.webp","w":1080,"h":1080,"en":"Meptech · SS500 exterior paint","vi":"Meptech · sơn ngoại thất SS500"},{"g":"tmr","src":"img/evo-central.webp","w":1500,"h":1500,"en":"EVO Amusement · store locations, Central","vi":"EVO Amusement · điểm máy khu Central"},{"g":"tmr","src":"img/evo-north.webp","w":1500,"h":1500,"en":"EVO Amusement · store locations, North","vi":"EVO Amusement · điểm máy khu North"},{"g":"tmr","src":"img/evo-west.webp","w":1500,"h":1500,"en":"EVO Amusement · store locations, West","vi":"EVO Amusement · điểm máy khu West"},{"g":"tmr","src":"img/the-cat-vet.webp","w":1080,"h":1080,"en":"The Cat Vet · holiday opening hours","vi":"The Cat Vet · lịch nghỉ lễ"},{"g":"tmr","src":"img/meptech-safe.webp","w":720,"h":720,"en":"Meptech · animated post","vi":"Meptech · bài đăng động (GIF)"},{"g":"tmr","src":"img/suissebase-bear-market.webp","w":720,"h":720,"en":"SuisseBase · “Bear market” animated post","vi":"SuisseBase · “Bear market” bài đăng động"},{"g":"tmr","src":"img/spaceweiss-drawer.webp","w":720,"h":720,"en":"Spaceweiss · drawer system animation","vi":"Spaceweiss · animation hệ ngăn kéo"},{"g":"tmr","src":"img/spaceweiss-sliding.webp","w":720,"h":720,"en":"Spaceweiss · sliding system animation","vi":"Spaceweiss · animation hệ cửa trượt"},{"g":"tmr","src":"img/spaceweiss-hpny.webp","w":720,"h":720,"en":"Spaceweiss · New Year animation","vi":"Spaceweiss · animation chúc mừng năm mới"}];
  var HIDE = /decal-huy-chuong|decal-dan-pb/;
  var ARCH = ITEMS.filter(function (it) { return !HIDE.test(it.src); });
  var EXTRA = {
    'img/kv-pickle.webp': ['Pickleball Championships 2025 · registration poster', 'Pickleball Championships 2025 · poster đăng ký'],
    'img/decal1.webp': ['Pickleball Championships 2025 · medal decal', 'Pickleball Championships 2025 · decal huy chương'],
    'img/backdrop.webp': ['Opening backdrop · HDHomes sales office', 'Backdrop khai trương · văn phòng HDHomes'],
    'img/kv16x9.webp': ['“Người HDHomes vì HDHomes” · 16:9 key visual', '“Người HDHomes vì HDHomes” · key visual 16:9'],
    'img/meptech-brand.webp': ['Meptech · signage mockup', 'Meptech · mockup bảng hiệu'],
    'img/meptech-process.webp': ['Meptech · process infographic', 'Meptech · infographic quy trình'],
    'img/meptech-interior.webp': ['Meptech · Interior Works banner', 'Meptech · banner Interior Works'],
    'img/northern.webp': ['Northern Square booking · launch poster', 'Booking Northern Square · poster ra mắt'],
    'img/k3-1313.webp': ['Kyoto · unit K3-1313 · apartment information', 'Kyoto · căn K3-1313 · thông tin căn hộ'],
    'img/km3-70.webp': ['Royal Island · KM3-70 · unit information', 'Royal Island · KM3-70 · thông tin căn'],
    'img/p0902.webp': ['Capital Square · C4-0902 · unit information', 'Capital Square · C4-0902 · thông tin căn'],
    'img/quycach.webp': ['K-Park Avenue · flyer fold spec', 'K-Park Avenue · quy cách gập tờ rơi'],
    'img/imperia.webp': ['Imperia Signature · folded brochure', 'Imperia Signature · tờ gập']
  };
  var GROUPS = { hd: ['HDHomes', 'HDHomes'], sale: ['Sales material', 'Tài liệu bán hàng'], tmr: ['TMR Media clients', 'Khách hàng TMR Media'] };
  var LISTS = {
    intro: ['kv-pickleball', 'kv-tong-ket-quy-iii', 'chinh-thuc-bk-nothern-square'],
    kv: ['kv-pickleball', 'kv-16x9', 'kv-tong-ket-quy-iii', 'thong-bao-khan', 'red-framed-disks2'],
    ev: ['backdrop-khai-truong-6x3m', 'decal-huy-chuong-1', 'decal-dan-pb-1', 'ban-do-duong-chay', 'giao-luu-bong-a', 'lich-su-kien-t6'],
    sale: ['chinh-thuc-bk-nothern-square', 'k3-1313', 'km3-70', '0902', 'quy-cach-gap', 'to-gap-imperia-signature', 'tla-743-frame-video'],
    soc: ['cs-thuong-cho-khach', '30-moduspace-1', 'trium-1x1', 'grill-chill', '5-reasons-why', 'techshow-2022-1', 'tuyen-dung-o2'],
    br: ['branding', 'our-work-processs', 'interior-work', 'not-your-typical-drawer', 'reinstatement-works', 'artboard-1'],
    print: ['img/northern.webp', 'img/k3-1313.webp', 'img/km3-70.webp', 'img/p0902.webp', 'img/quycach.webp', 'img/imperia.webp', 'img/tla-743-frame-video.webp', 'img/booking-global-gate.webp', 'img/quy-can-lumiere.webp', 'img/p0211.webp', 'img/thu-moi-toa-a1.webp']
  };
  var CASES = {
    1: { en: { t: 'Pickleball Championships 2025', role: 'Graphic designer · HDHomes', time: '2025 · registration 04–08/07/2025', tools: 'Photoshop, Illustrator', deliv: 'Registration poster, medal decals (1st, 2nd, 3rd), sticker decals',
              ch: 'A tournament with a 10 million VND prize pool had to read as one event, from the call for players to the awards.', goal: 'Keep one visual system across the poster and every print decal, so the event looks consistent and credible.', rat: 'The same characters, green palette and yellow headline type run from the poster to the medal decals, so people know the event at every touchpoint.' },
         vi: { t: 'Pickleball Championships 2025', role: 'Graphic Designer · HDHomes', time: '2025 · đăng ký 04–08/07/2025', tools: 'Photoshop, Illustrator', deliv: 'Poster đăng ký, decal huy chương (Nhất, Nhì, Ba), decal dán',
              ch: 'Giải đấu với tổng giải thưởng 10 triệu cần trông như một sự kiện thống nhất, từ lúc kêu gọi đăng ký đến lễ trao giải.', goal: 'Giữ một hệ thị giác chung cho poster và mọi decal in, để giải đấu nhất quán và đáng tin.', rat: 'Cùng nhân vật, bảng màu xanh lá và chữ tiêu đề vàng đi từ poster sang decal huy chương, giúp nhận ra giải đấu ở mọi điểm chạm.' },
         img: ['img/kv-pickle.webp','img/decal-huy-chuong-1.webp','img/decal-huy-chuong2.webp','img/decal-huy-chuong3.webp','img/decal-dan-pb-1.webp','img/decal-dan-pb-2.webp','img/decal-dan-pb-3.webp'] },
    2: { en: { t: 'Real estate event print', role: 'Graphic designer · HDHomes', time: '2024 · opening 16/04/2024, Sao Biển 170', tools: 'Photoshop, Illustrator, InDesign', deliv: '6 × 3 m opening backdrop, event posters, event calendar',
              ch: 'Each piece has its own spec: the 6 × 3 m backdrop is read from far away, the posters on a phone screen.', goal: 'Set type size, hierarchy and density by real viewing distance and channel, not one shared template.', rat: 'Large type and few elements on the backdrop; a compact, scannable hierarchy on the posters. Shared colour and brand marks hold the set together.' },
         vi: { t: 'Ấn phẩm sự kiện bất động sản', role: 'Graphic Designer · HDHomes', time: '2024 · khai trương 16/04/2024, Sao Biển 170', tools: 'Photoshop, Illustrator, InDesign', deliv: 'Backdrop khai trương 6 × 3 m, poster sự kiện, lịch sự kiện',
              ch: 'Mỗi ấn phẩm có quy cách riêng: backdrop 6 × 3 m đọc từ xa, poster đọc trên màn hình điện thoại.', goal: 'Đặt cỡ chữ, thứ bậc và mật độ theo khoảng cách xem và kênh thực tế, không dùng chung một template.', rat: 'Chữ lớn, ít thành phần cho backdrop; thứ bậc gọn, dễ quét cho poster. Màu và dấu hiệu thương hiệu chung giữ cả bộ nhất quán.' },
         img: ['img/backdrop.webp','img/backdrop-khai-truong-6x3m.webp','img/giao-luu-bong-a.webp','img/lich-su-kien-t6.webp','img/ban-do-duong-chay.webp'] },
    3: { en: { t: 'HDHomes campaign key visual', role: 'Graphic designer · HDHomes', time: '2024 – 2025', tools: 'Photoshop, Illustrator', deliv: '16:9 campaign key visual and its applications',
              ch: 'The internal campaign “Người HDHomes vì HDHomes” needed one image that works across many internal pieces, not a one-off.', goal: 'Build a key visual on one colour set and one icon set that apply the same way everywhere.', rat: 'A single palette and icon language let the key visual extend onto posters, slides and screens.' },
         vi: { t: 'Key visual chiến dịch HDHomes', role: 'Graphic Designer · HDHomes', time: '2024 – 2025', tools: 'Photoshop, Illustrator', deliv: 'Key visual chiến dịch 16:9 và các ứng dụng',
              ch: 'Chiến dịch nội bộ “Người HDHomes vì HDHomes” cần một hình ảnh dùng lại được trên nhiều ấn phẩm, không phải ảnh dùng một lần.', goal: 'Xây dựng key visual với một bộ màu và một bộ biểu tượng áp dụng nhất quán.', rat: 'Một bảng màu và ngôn ngữ biểu tượng duy nhất giúp key visual dễ mở rộng sang poster, slide và màn hình.' },
         img: ['img/kv16x9.webp','img/kv-tong-ket-quy-iii.webp','img/thong-bao-khan.webp','img/chuc-t4.webp'] },
    4: { en: { t: 'Meptech brand identity', role: 'Graphic designer · TMR Media', time: '2022 – 2023', tools: 'Illustrator, Photoshop', deliv: 'Signage mockup, process infographic, service banner',
              ch: 'The client needed collateral that reads as one company across signage, infographics and service banners.', goal: 'Apply one colour system and typeface across very different formats.', rat: 'The same palette and type run through all three pieces; the infographic turns the working process into a readable sequence.' },
         vi: { t: 'Thương hiệu Meptech', role: 'Graphic Designer · TMR Media', time: '2022 – 2023', tools: 'Illustrator, Photoshop', deliv: 'Mockup bảng hiệu, infographic quy trình, banner dịch vụ',
              ch: 'Khách hàng cần bộ ấn phẩm trông như của một doanh nghiệp thống nhất trên bảng hiệu, infographic và banner dịch vụ.', goal: 'Áp dụng một hệ màu và phông chữ chung cho nhiều định dạng khác nhau.', rat: 'Cùng bảng màu và phông chữ chạy xuyên cả ba sản phẩm; infographic biến quy trình làm việc thành chuỗi dễ đọc.' },
         img: ['img/meptech-brand.webp','img/meptech-process.webp','img/meptech-interior.webp','img/branding.webp','img/our-work-processs.webp','img/interior-work.webp'] },
    5: { en: { t: 'Trium Fitness social and email', role: 'Graphic designer · TMR Media', time: '2022 – 2023', tools: 'Photoshop, Illustrator', deliv: 'Social posts, offer cards, email newsletters',
              ch: 'The studio sells classes and teacher training mostly through Instagram, Facebook and email, where people scroll fast.', goal: 'Make each class, offer or course readable in a second and easy to book.', rat: 'Real class photos lead, the offer or date is set large, and the same bright palette runs across posts and newsletters.' },
         vi: { t: 'Social và email cho Trium Fitness', role: 'Graphic Designer · TMR Media', time: '2022 – 2023', tools: 'Photoshop, Illustrator', deliv: 'Bài đăng social, thẻ ưu đãi, email newsletter',
              ch: 'Studio bán lớp học và khóa đào tạo giáo viên chủ yếu qua Instagram, Facebook và email, nơi người xem lướt rất nhanh.', goal: 'Giúp mỗi lớp, ưu đãi hay khóa học đọc được trong một giây và dễ đăng ký.', rat: 'Ảnh lớp học thật đi đầu, ưu đãi hoặc ngày học đặt cỡ lớn, cùng một bảng màu tươi xuyên suốt bài đăng và newsletter.' },
         img: ['img/aerial-yoga.webp','img/aerial-wshop.webp','img/trium-1x1.webp','img/benefits-of-whell-yoga.webp','img/aerial-wshop-1.webp','img/edm-trium.webp','img/newwebsiteedm.webp'] },
    6: { en: { t: 'Animated social posts', role: 'Graphic designer · TMR Media', time: '2022 – 2023', tools: 'After Effects, Photoshop, Illustrator', deliv: 'Looping GIF posts: product demos, brand reveal, New Year greeting',
              ch: 'Furniture hardware and business services are hard to explain in a still image: it cannot show a drawer opening or a door sliding.', goal: 'Show how a product works, or what a brand stands for, in a few silent seconds.', rat: 'Each loop carries one movement and ends on the brand; files are kept short and light so they play straight in the feed.' },
         vi: { t: 'Bài đăng animation', role: 'Graphic Designer · TMR Media', time: '2022 – 2023', tools: 'After Effects, Photoshop, Illustrator', deliv: 'Bài đăng GIF lặp: demo sản phẩm, giới thiệu thương hiệu, chúc mừng năm mới',
              ch: 'Phụ kiện nội thất và dịch vụ doanh nghiệp khó giải thích bằng ảnh tĩnh: ảnh tĩnh không cho thấy ngăn kéo mở ra hay cửa trượt.', goal: 'Cho thấy sản phẩm hoạt động thế nào, hoặc thương hiệu nói gì, trong vài giây không cần âm thanh.', rat: 'Mỗi vòng lặp một chuyển động và kết thúc ở thương hiệu; file ngắn, nhẹ để chạy ngay trên news feed.' },
         img: ['img/spaceweiss-drawer.webp','img/spaceweiss-sliding.webp','img/suissebase-bear-market.webp','img/meptech-safe.webp','img/spaceweiss-hpny.webp'] }
  };
  var UI = {
    en: { role: 'Role', time: 'Timeline', tools: 'Tools', deliv: 'Deliverables', ch: 'Challenge', goal: 'Goal', rat: 'Design rationale', work: 'The work', all: 'All', prev: 'Previous image', next: 'Next image', close: 'Close', viewer: 'Image viewer', more: 'Show all', less: 'Show less', copied: 'Copied ✓' },
    vi: { role: 'Vai trò', time: 'Thời gian', tools: 'Công cụ', deliv: 'Sản phẩm bàn giao', ch: 'Thách thức', goal: 'Mục tiêu', rat: 'Lý do thiết kế', work: 'Sản phẩm', all: 'Tất cả', prev: 'Ảnh trước', next: 'Ảnh sau', close: 'Đóng', viewer: 'Xem ảnh', more: 'Xem tất cả', less: 'Thu gọn', copied: 'Đã chép ✓' }
  };
  var VI = {
    skip: 'Tới nội dung', n1: 'Dự án', n2: 'Dịch vụ', n3: 'Kho thiết kế', n4: 'Kinh nghiệm', n5: 'Liên hệ', cta: 'Thuê tôi',
    h_tag: 'Key visual<br>Social &amp; quảng cáo<br>Animation /', h_where: 'Hà Nội · GMT+7 · nhận việc remote',
    h_name: 'Trần Tú · Portfolio 2020 – 2026',
    h1a: 'Thiết kế', h1b: 'đồ họa', h1c: 'chiến dịch', h1d: '&amp; thương hiệu.',
    h_lead: 'Key visual, quảng cáo social, email newsletter và animation lặp cho thương hiệu tại Việt Nam và Singapore. Mỗi ấn phẩm bắt đầu từ một mục tiêu rõ ràng và được dựng đúng kích thước từng kênh.',
    h_b1: 'Xem dự án', h_b2: 'Gửi email', h_c1k: 'Thiết kế tuyển chọn', h_c2k: 'Làm thiết kế từ',
    p1: 'Key visual', p2: 'Quảng cáo social', p3: 'Email &amp; animation', p4: 'Nhận diện thương hiệu',
    intro_l: 'Giới thiệu', i_corner: 'Từ brief<br>đến bàn giao',
    i_a: 'Tôi biến brief thành', i_b: 'hình ảnh rõ ràng, đúng kích thước từng kênh và đúng hạn.',
    i_link: 'Dự án<br>mới nhất',
    i_p: 'Từ 2020 cho một chủ đầu tư bất động sản, một creative agency và các khách hàng Singapore của agency, làm từ Hà Nội.',
    alt_pb: 'Key visual Pickleball Championships 2025', alt_247: 'Poster hội nghị tổng kết quý III/2024', alt_ns: 'Poster booking Northern Square',
    who_bar: 'Tổng quan', who_h: 'Tôi<br>là ai.',
    who_p: 'Graphic designer tại Hà Nội. Tôi làm key visual chiến dịch, quảng cáo social, email newsletter, animation lặp và ấn phẩm in cho thương hiệu tại Việt Nam, và cho khách Singapore qua một agency ở Hà Nội. Mỗi ấn phẩm bắt đầu từ một mục tiêu và kết thúc bằng file sẵn sàng để đăng hoặc in.',
    tg1: 'Chiến dịch', tg2: 'Quảng cáo social', tg3: 'Thương hiệu', tg4: 'Bất động sản',
    b1k: 'Nơi làm việc', b1v: 'Hà Nội', b2k: 'Làm thiết kế từ', b3k: 'Thiết kế tuyển chọn', b4k: 'Thị trường khách hàng',
    sv_a: 'Mọi ấn phẩm một chiến dịch cần', sv_b: 'để sẵn sàng ra mắt',
    sv_p: 'Năm định dạng tôi làm mỗi tuần. Chạm vào thẻ để xem sản phẩm thật.',
    r1: 'Key visual', r1d: 'Một hình ảnh định hướng cả chiến dịch.',
    r2: 'Ấn phẩm sự kiện', r2d: 'Backdrop, thư mời và decal đúng kích thước thật.',
    r3: 'Tài liệu bán hàng', r3d: 'Thông tin căn, tờ rơi và tờ gập.',
    r4: 'Social &amp; quảng cáo', r4d: 'Bài đăng và ad creative giữ chân người xem.',
    r5: 'Nhận diện thương hiệu', r5d: 'Một hệ màu và chữ cho mọi định dạng.',
    pj_bar: 'Dự án tiêu biểu', pj_h1: 'Dự án', pj_h2: 'tiêu biểu.',
    pj_p: '4 case study từ brief đến bàn giao: mục tiêu, các quyết định thiết kế và sản phẩm hoàn chỉnh.',
    k_goal: 'Mục tiêu', k_sol: 'Giải pháp', see_case: 'Xem case study',
    pj1_bar: 'Dự án 01 · HDHomes · 2025', pj2_bar: 'Dự án 02 · HDHomes · 2024', pj3_bar: 'Dự án 03 · HDHomes · 2024 – 2025', pj4_bar: 'Dự án 02 · TMR Media · 2022 – 2023', pj5_bar: 'Dự án 01 · TMR Media · 2022 – 2023', pj6_bar: 'Dự án 04 · TMR Media · 2022 – 2023',
    c1_s: 'Một nhận diện từ lúc kêu gọi đăng ký đến lễ trao giải: key visual, poster đăng ký và decal huy chương.',
    c1_goal: 'Một hệ thị giác chung cho poster và mọi decal in.', c1_sol: 'Cùng nhân vật, màu xanh lá và chữ tiêu đề vàng từ poster đến huy chương.', c1_num: 'ấn phẩm in trong một hệ thống',
    c2_t: 'Ấn phẩm sự kiện bất động sản', c2_s: 'Backdrop khai trương 6 × 3 m, poster sự kiện và lịch sự kiện, mỗi loại theo đúng nơi được xem.',
    c2_goal: 'Cỡ chữ và mật độ theo khoảng cách xem thật, không dùng chung template.', c2_sol: 'Backdrop chữ lớn, ít thành phần; poster gọn, dễ quét.', c2_num: 'backdrop khai trương, đọc được từ cuối phòng', c2_alt: 'Backdrop khai trương 6 × 3 m cho văn phòng HDHomes',
    c3_t: 'Key visual chiến dịch HDHomes', c3_s: 'Key visual 16:9 cho “Người HDHomes vì HDHomes”, một bảng màu và bộ biểu tượng dùng lại trên ấn phẩm nội bộ.',
    c3_goal: 'Một hình ảnh dùng được cho nhiều ấn phẩm nội bộ, không dùng một lần.', c3_sol: 'Một bảng màu và ngôn ngữ biểu tượng mở rộng sang poster, slide và màn hình.', c3_num: 'key visual gốc, dùng lại trên kênh nội bộ', c3_alt: 'Key visual chiến dịch tông đỏ vàng, logo HDHomes trên hai bàn tay',
    c4_t: 'Thương hiệu Meptech', c4_s: 'Bảng hiệu, infographic quy trình và banner dịch vụ trên cùng hệ màu và phông chữ, cho một khách hàng Singapore của TMR Media.',
    c4_goal: 'Bộ ấn phẩm trông như một doanh nghiệp trên nhiều định dạng khác nhau.', c4_sol: 'Chung bảng màu và chữ; infographic biến quy trình thành chuỗi dễ đọc.', c4_num: 'định dạng trên một hệ màu và chữ', c4_alt: 'Logo Meptech dạng chữ nổi trên mặt tiền văn phòng',
    c5_t: 'Social và email cho Trium Fitness', c5_s: 'Bài đăng social, thẻ ưu đãi và email newsletter cho một studio aerial yoga và fitness tại Singapore, khách hàng của TMR Media.',
    c5_goal: 'Giúp lớp học và khóa đào tạo giáo viên dễ hiểu, dễ đăng ký ngay trên feed hoặc hộp thư.', c5_sol: 'Một bố cục tươi sáng cho bài đăng, ảnh lớp học thật đi đầu, ưu đãi hoặc ngày học đặt cỡ lớn.', c5_num: 'ấn phẩm social và email', c5_alt: 'Bài đăng mẹo tập aerial yoga của Trium Fitness',
    c6_t: 'Bài đăng animation', c6_s: 'Animation lặp ngắn cho Spaceweiss, Meptech và SuisseBase: demo sản phẩm, giới thiệu thương hiệu và lời chúc theo mùa, làm cho news feed.',
    c6_goal: 'Cho thấy sản phẩm hoạt động thế nào trong vài giây, không cần âm thanh.', c6_sol: 'Mỗi vòng lặp một chuyển động rõ: ngăn kéo mở, cửa trượt, nhân vật leo lên, rồi đến thương hiệu.', c6_num: 'animation lặp cho ba thương hiệu', c6_alt: 'Animation hệ ngăn kéo Spaceweiss',
    sl_bar: 'Tài liệu bán hàng bất động sản', sl_h1: 'Tài liệu', sl_h2: 'bán hàng.',
    s1_t: 'Dữ liệu thành bố cục rõ ràng', s1_d: 'Thông số căn, mặt bằng và chính sách sắp xếp để người mua thấy thông tin chính trước.',
    s2_t: 'Đúng quy cách gập và in', s2_d: 'Gập, cắt và kích thước theo đúng thành phẩm.',
    s3_t: 'Phục vụ buổi tư vấn', s3_d: 'Thứ bậc và lời kêu gọi hành động hỗ trợ cuộc trao đổi với khách mua.',
    s_sub: 'Chủ đầu tư cung cấp phối cảnh. Tôi dàn thông tin và làm file in.', s_btn: 'Xem 11 ấn phẩm',
    a_bar: 'Kho thiết kế', a_h1: 'Kho', a_h2: 'thiết kế.', filter: 'Lọc theo nhóm',
    a_sub: '80 thiết kế, 2020 – 2026. Ấn phẩm HDHomes và TMR Media là bố cục của tôi; tài liệu bán hàng dự án dùng phối cảnh do chủ đầu tư cung cấp.',
    e_bar: 'Kinh nghiệm', e_h1: 'Quá trình', e_h2: 'làm việc.',
    now_l: 'Học vấn · 2017 – 2020', now_t: 'Arena Multimedia: chứng chỉ cao cấp thiết kế đa phương tiện.',
    e6r: 'Digital Marketing & Graphic Designer', e6: 'Ad creative và bài đăng social cho xưởng ô tô, chỉnh sau khi xem kết quả quảng cáo; lên kế hoạch và chạy quảng cáo song song với thiết kế.',
    d6: '1 năm 5 tháng', d4: '1 năm 3 tháng', d3: '1 năm 2 tháng', d2: '8 tháng', d5: '6 tháng',
    e4r: 'Graphic Designer · Bất động sản', e4: 'Ấn phẩm truyền thông và hình ảnh sự kiện cho chủ đầu tư bất động sản.',
    e3r: 'Graphic Designer · Agency', e3: 'Ấn phẩm cho agency và khách hàng tại Singapore.',
    e5r: 'Video Editor', e5: 'Dựng video cho YouTube, Spotify và thiết kế thumbnail YouTube.', e2r: 'Graphic Designer', e2: 'Ấn phẩm công ty và quảng cáo mạng xã hội.',
    e1r: 'Học vấn', e1: 'Chứng chỉ cao cấp thiết kế đa phương tiện.',
    w_bar: 'Cách tôi làm việc', w_h: '2 nguyên tắc trong mọi dự án thiết kế', w_l1: 'Nguyên tắc 01', w_l2: 'Nguyên tắc 02',
    w1: 'Chính xác trước, đẹp sau.', w1a: 'Số liệu, tên, ngày và liên hệ khớp với brief.', w1b: 'Hình ảnh thật, có bản quyền, không watermark.', w1c: 'Chất lượng ảnh đủ cho khổ in và nếp gập.', w1d: 'Chữ đọc được ở kích thước thật: poster, backdrop hay điện thoại.',
    w2: 'AI gợi ý, con người quyết định.', w2a: 'Thử nhiều hướng, chọn một rồi hoàn thiện.', w2b: 'AI giúp ra phương án ban đầu nhanh hơn.', w2c: 'Ảnh cuối do tôi chọn, kiểm tra và hoàn thiện bằng tay.',
    t_h: 'Công cụ', t_g1: 'Thiết kế & dàn trang', t_g2: 'Chuyển động & video', t_g3: 'Công cụ hỗ trợ AI', t_g4: 'Liên lạc', t_more: 'Ứng dụng nhóm bạn đang dùng',
    c_bar: 'Liên hệ', c_h1: 'Cùng làm', c_h2: 'chiến dịch', c_h3: 'tiếp theo.',
    c_sub: 'Ở Hà Nội, GMT+7. Làm việc từ xa.',
    v_bar: 'Video ngắn', v_h1: 'Video', v_h2: 'ngắn.', n2: 'Video',
    v_sub: 'Video quảng cáo và video dịch vụ dạng dọc tôi dựng cho TIENDIU Auto, xưởng ô tô ở Hà Nội: từ cảnh quay thô tại xưởng thành video có chữ cho Facebook, TikTok và Reels. Video chỉ tải khi bạn bấm phát.',
    v7: 'Độ đèn & LED nội thất · quảng cáo 30s', v7_play: 'Phát: Độ đèn & LED nội thất',
    v1: 'Nâng cấp nội thất VinFast VF2 · quảng cáo', v2: 'Ghế điện VinFast VF3 · quảng cáo', v3: 'Phục hồi sơn · trước / sau', v4: 'Dọn nội thất Mercedes', v5: 'Nâng cấp âm thanh Ford', v6: 'Dán phim cách nhiệt',
    v1_play: 'Phát: Nâng cấp nội thất VinFast VF2', v2_play: 'Phát: Ghế điện VinFast VF3', v3_play: 'Phát: Phục hồi sơn trước / sau', v4_play: 'Phát: Dọn nội thất Mercedes', v5_play: 'Phát: Nâng cấp âm thanh Ford', v6_play: 'Phát: Dán phim cách nhiệt',
    cv_dl: 'Tải CV', copy: 'Chép email', f_tm: 'Tên, logo thương hiệu và biểu tượng công cụ thuộc về chủ sở hữu.', top: 'Lên đầu trang ↑'
  };

  var lang = 'en';
  try { lang = localStorage.getItem('tt-lang') || lang; } catch (e) {}
  if (/[?&]lang=vi/.test(location.search)) lang = 'vi';
  if (/[?&]lang=en/.test(location.search)) lang = 'en';
  var EN = {};
  var reduce = false; /* effects always on, by request */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function u(k) { return UI[lang][k]; }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- items and captions ---------- */
  var bySrc = {}; ITEMS.forEach(function (it) { bySrc[it.src] = it; });
  function item(src) {
    if (src.indexOf('img/') !== 0) src = 'img/' + src + '.webp';
    if (bySrc[src]) return bySrc[src];
    var x = EXTRA[src] || ['', ''];
    return { src: src, en: x[0], vi: x[1] };
  }
  function cap(it) { return lang === 'vi' ? it.vi : it.en; }
  function list(name) {
    if (/^c\d$/.test(name)) return CASES[name.slice(1)].img.map(item);
    return (LISTS[name] || []).map(item);
  }

  /* ---------- language ---------- */
  function applyLang() {
    var dict = lang === 'vi' ? VI : EN;
    $$('[data-i]').forEach(function (e) {
      var k = e.getAttribute('data-i');
      if (!(k in EN)) EN[k] = e.innerHTML;
      if (dict[k] != null) e.innerHTML = dict[k];
    });
    $$('[data-ia]').forEach(function (e) {
      e.getAttribute('data-ia').split(';').forEach(function (pair) {
        var p = pair.split(':'), a = p[0], k = p[1];
        if (!(('@' + k) in EN)) EN['@' + k] = e.getAttribute(a);
        var v = lang === 'vi' ? VI[k] : EN['@' + k];
        if (v != null) e.setAttribute(a, v);
      });
    });
    document.documentElement.lang = lang;
    document.title = 'Tran Tu: Graphic Design';
    splitWords(); renderChips(); renderMasonry(false);
  }

  /* ---------- statement: words light up while scrolling ---------- */
  var words = [];
  function splitWords() {
    $$('[data-words] [data-i]').forEach(function (span) {
      var txt = span.textContent;
      span.innerHTML = txt.split(/(\s+)/).map(function (w) { return /^\s+$/.test(w) ? w : '<span class="w">' + esc(w) + '</span>'; }).join('');
    });
    words = $$('[data-words] .w');
    onScroll();
  }

  /* ---------- archive ---------- */
  var chipsBox = $('[data-chips]'), mBox = $('[data-masonry]'), moreBtn = $('[data-more]'), cur = 'all', open = false;
  function renderChips() {
    if (!chipsBox) return;
    chipsBox.innerHTML = '';
    [['all', u('all')]].concat(Object.keys(GROUPS).map(function (k) { return [k, GROUPS[k][lang === 'vi' ? 1 : 0]]; })).forEach(function (f) {
      var n = f[0] === 'all' ? ARCH.length : ARCH.filter(function (it) { return it.g === f[0]; }).length;
      var b = el('button', 'chip', esc(f[1]) + '<span>' + n + '</span>'); b.type = 'button';
      b.setAttribute('aria-pressed', String(f[0] === cur));
      b.addEventListener('click', function () { cur = f[0]; renderChips(); renderMasonry(true); });
      chipsBox.appendChild(b);
    });
  }
  function mCols() { var w = window.innerWidth; return w >= 1280 ? 5 : w > 1023 ? 4 : w > 639 ? 3 : 2; }
  window.addEventListener('resize', function () { if (mBox && mBox._nc && mBox._nc !== mCols()) renderMasonry(false); });
  function renderMasonry(anim) {
    if (!mBox) return;
    var nc = mCols();
    var l = ARCH.filter(function (it) { return cur === 'all' || it.g === cur; });
    /* buckets = one list per column, label = small heading over the column */
    var bk = [], lab = [], mid = [];
    var deal = function (list, from, n) { for (var k = 0; k < n; k++) { bk[from + k] = bk[from + k] || []; } list.forEach(function (it, x) { bk[from + (x % n)].push(it); }); };
    if (cur === 'all') {
      /* HDHomes first, then TMR Media, flowing down the columns so every column ends at about the same height */
      var seq = l.filter(function (it) { return it.g !== 'tmr'; }).concat(l.filter(function (it) { return it.g === 'tmr'; }));
      var hgt = function (it) { return Math.min(it.h / it.w, 1.7) + .06; };
      var tot = seq.reduce(function (a, it) { return a + hgt(it); }, 0), acc = 0, ci = 0;
      for (var k = 0; k < nc; k++) bk[k] = [];
      lab[0] = 'HDHomes';
      seq.forEach(function (it, x) {
        var hh = hgt(it);
        if (ci < nc - 1 && bk[ci].length && acc + hh / 2 > tot * (ci + 1) / nc) ci++;
        if (it.g === 'tmr' && (!x || seq[x - 1].g !== 'tmr')) { if (bk[ci].length) mid[ci] = bk[ci].length; else lab[ci] = 'TMR Media'; }
        bk[ci].push(it); acc += hh;
      });
    } else if (cur === 'tmr') {
      /* one column per client company */
      var co = [], by = {};
      l.forEach(function (it) { var c = (it.en.split(' · ')[1] ? it.en.split(' · ')[0] : 'TMR Media'); if (['Meptech', 'Trium Fitness', 'Moduspace', 'SuisseBase', 'ELONTECH'].indexOf(c) < 0) c = 'TMR Media'; if (!by[c]) { by[c] = []; co.push(c); } by[c].push(it); });
      var ord = ['Meptech', 'Trium Fitness', 'Moduspace', 'SuisseBase', 'ELONTECH', 'TMR Media'];
      co.sort(function (a, b) { return (ord.indexOf(a) + 99) % 99 - (ord.indexOf(b) + 99) % 99; });
      co.forEach(function (c, k) {
        var ci = Math.min(k, nc - 1);
        bk[ci] = (bk[ci] || []).concat(by[c]);
        lab[ci] = lab[ci] ? lab[ci] + ' · ' + c : c;
      });
    } else deal(l, 0, nc);
    l = [].concat.apply([], bk);
    mBox.innerHTML = '';
    mBox._nc = nc;
    var cols = [], idx = 0;
    for (var ci = 0; ci < nc; ci++) {
      var cd = mBox.appendChild(el('div', 'm-col'));
      if (lab[ci]) cd.appendChild(el('p', 'm-colh', esc(lab[ci])));
      cols.push(cd);
    }
    var home = [];
    bk.forEach(function (list, ci) { (list || []).forEach(function () { home.push(ci); }); });
    l.forEach(function (it, i) {
      var b = el('button', 'm-item'); b.type = 'button';
      var r = Math.min(it.h / it.w, 1.7);
      b.style.aspectRatio = '1 / ' + r.toFixed(3);
      if (!anim) b.style.animation = 'none'; else b.style.animationDelay = Math.min(i, 16) * 30 + 'ms';
      var im = document.createElement('img'); im.src = it.src.replace('img/', 'img/t/'); im.alt = cap(it); im.loading = 'lazy'; im.decoding = 'async';
      b.appendChild(im); b.appendChild(el('span', 'm-item__cap', esc(cap(it))));
      b._seed = [Math.random() * 2 - 1, Math.random() * 2 - 1];
      b.addEventListener('click', function () { zoomOpen(b, it, function () { viewer(l, i, b); }); });
      var cd = cols[home[i]];
      if (mid[home[i]] != null && $$('.m-item', cd).length === mid[home[i]]) cd.appendChild(el('p', 'm-colh m-colh--mid', 'TMR Media'));
      cd.appendChild(b);
    });
    mBox._geo = null;
    mBox.classList.toggle('is-fly', !reduce);
    if (typeof onScroll === 'function') requestAnimationFrame(onScroll);
    var short = !open && l.length > 16;
    mBox.classList.toggle('is-short', short);
    if (moreBtn) { moreBtn.parentNode.hidden = l.length <= 16; $('[data-more-l]', moreBtn).textContent = open ? u('less') : u('more'); }
  }
  if (moreBtn) moreBtn.addEventListener('click', function () {
    open = !open; renderMasonry(false);
    if (!open) $('#archive').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- archive piece zooms up into the viewer ---------- */
  function zoomOpen(b, it, done) {
    var im = b.querySelector('img');
    if (reduce || !im) return done();
    var r = im.getBoundingClientRect(), vw = window.innerWidth, vh = window.innerHeight;
    var s = Math.min(vw * .9 / it.w, (vh - 140) / it.h), w = it.w * s, h = it.h * s;
    var veil = el('div'); veil.style.cssText = 'position:fixed;inset:0;z-index:1999;background:#0b0b0c;opacity:0;transition:opacity .5s ease;pointer-events:none';
    var c = document.createElement('img'); c.className = 'fly-clone'; c.src = im.currentSrc || im.src; c.alt = '';
    c.style.cssText = 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px;object-fit:cover';
    document.body.appendChild(veil); document.body.appendChild(c);
    c.offsetWidth;
    veil.style.opacity = '.96';
    c.style.left = (vw - w) / 2 + 'px'; c.style.top = (vh - h) / 2 + 20 + 'px'; c.style.width = w + 'px'; c.style.height = h + 'px'; c.style.objectFit = 'contain';
    setTimeout(function () { done(); setTimeout(function () { document.body.removeChild(c); document.body.removeChild(veil); }, 120); }, 520);
  }

  /* ---------- dialogs ---------- */
  function make(id) {
    var d = document.importNode($('#' + id).content, true).firstElementChild;
    document.body.appendChild(d);
    d.addEventListener('click', function (e) { if (e.target === d || e.target.classList.contains('viewer__stage')) d.close(); });
    $$('[data-close]', d).forEach(function (b) { b.addEventListener('click', function () { d.close(); }); });
    return d;
  }
  var V, S, vList = [], vI = 0, vOpener = null;
  function vShow(i) {
    vI = (i + vList.length) % vList.length; var it = vList[vI];
    var im = $('[data-img]', V); im.style.animation = 'none'; im.offsetWidth; im.style.animation = '';
    im.src = it.src; im.alt = cap(it);
    $('[data-cap]', V).textContent = cap(it);
    $('[data-count-v]', V).textContent = (vI + 1) + ' / ' + vList.length;
  }
  function viewer(l, i, opener) {
    if (!V) {
      V = make('tpl-viewer');
      $('[data-prev]', V).addEventListener('click', function () { vShow(vI - 1); });
      $('[data-next]', V).addEventListener('click', function () { vShow(vI + 1); });
      V.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') vShow(vI - 1); if (e.key === 'ArrowRight') vShow(vI + 1); });
      V.addEventListener('close', function () { if (vOpener && document.contains(vOpener)) vOpener.focus({ preventScroll: true }); });
      /* click: left / right half of the picture changes it, anywhere else closes */
      V.addEventListener('click', function (e) {
        if (e.target.closest('button')) return;
        var im = $('[data-img]', V), st = $('.viewer__stage', V).getBoundingClientRect();
        var nw = im.naturalWidth || 1, nh = im.naturalHeight || 1, k = Math.min(st.width / nw, st.height / nh);
        var w = nw * k, hh = nh * k, l = st.left + (st.width - w) / 2, t = st.top + (st.height - hh) / 2;
        var x = e.clientX, y = e.clientY;
        if (vList.length > 1 && x >= l && x <= l + w && y >= t && y <= t + hh) vShow(vI + (x < l + w / 2 ? -1 : 1));
        else V.close();
      });
      var sx = null;
      V.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
      V.addEventListener('touchend', function (e) { if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) vShow(vI + (dx < 0 ? 1 : -1)); sx = null; });
    }
    V.setAttribute('aria-label', u('viewer'));
    $('[data-prev]', V).setAttribute('aria-label', u('prev')); $('[data-next]', V).setAttribute('aria-label', u('next'));
    $$('[data-close]', V).forEach(function (b) { b.setAttribute('aria-label', u('close')); });
    vList = l; vOpener = opener || null; vShow(i || 0);
    if (!V.open) V.showModal();
    V.focus();
  }
  function sheet(title, body, opener) {
    if (!S) { S = make('tpl-sheet'); S.addEventListener('click', function (e) { if (e.target === S) S.close(); }); S.addEventListener('close', function () { document.documentElement.classList.remove('has-sheet'); if (S._op && document.contains(S._op)) S._op.focus({ preventScroll: true }); }); }
    S._op = opener;
    $('[data-title]', S).textContent = title;
    var b = $('[data-body]', S); b.innerHTML = ''; b.appendChild(body); b.scrollTop = 0;
    $$('[data-close]', S).forEach(function (x) { x.setAttribute('aria-label', u('close')); });
    document.documentElement.classList.add('has-sheet');
    if (!S.open) S.showModal();
  }
  function openCase(n, opener) {
    var c = CASES[n], t = c[lang], wrap = el('div', 'case');
    var meta = el('dl', 'case__meta');
    ['role', 'time', 'tools', 'deliv'].forEach(function (k) { meta.appendChild(el('div', null, '<dt>' + u(k) + '</dt><dd>' + esc(t[k]) + '</dd>')); });
    wrap.appendChild(meta);
    var txt = el('div', 'case__text');
    ['ch', 'goal', 'rat'].forEach(function (k) { txt.appendChild(el('div', null, '<h3>' + u(k) + '</h3><p>' + esc(t[k]) + '</p>')); });
    wrap.appendChild(txt);
    wrap.appendChild(el('h3', 'case__work', u('work') + ' · ' + c.img.length));
    var l = list('c' + n), g = el('div', 'case__grid');
    l.forEach(function (it, i) {
      if (!cap(it)) it = { src: it.src, en: c.en.t, vi: c.vi.t };
      l[i] = it;
      var b = el('button', 'case__img'); b.type = 'button';
      var im = document.createElement('img'); im.src = it.src; im.alt = cap(it); im.loading = 'lazy';
      b.appendChild(im); b.addEventListener('click', function () { viewer(l, i, b); }); g.appendChild(b);
    });
    wrap.appendChild(g);
    sheet(t.t, wrap, opener);
  }
  $$('.case-open').forEach(function (b) { b.addEventListener('click', function () { openCase(b.getAttribute('data-case'), b); }); });

  /* project pictures change by themselves every few seconds */
  $$('.proj__media').forEach(function (m) {
    var main = $('.proj__main', m), im = main && $('img', main);
    if (!im) return;
    var l = list(main.getAttribute('data-view')), n = 0, hold = false;
    if (l.length < 2) return;
    m.addEventListener('mouseenter', function () { hold = true; });
    m.addEventListener('mouseleave', function () { hold = false; });
    setInterval(function () {
      if (hold || document.hidden || document.querySelector('dialog[open]')) return;
      var r = m.getBoundingClientRect(); if (r.bottom < 0 || r.top > window.innerHeight) return;
      n = (n + 1) % l.length;
      var pre = new Image(); pre.onload = function () {
        im.style.opacity = '0';
        setTimeout(function () { im.srcset = ''; im.src = l[n].src; main.setAttribute('data-n', n); im.style.opacity = ''; }, 350);
      }; pre.src = l[n].src;
    }, 3200);
  });

  /* any [data-view] opens the viewer on its list */
  $$('[data-view]').forEach(function (b) {
    if (b.classList.contains('rail__card')) return;
    b.addEventListener('click', function () { viewer(list(b.getAttribute('data-view')), +(b.getAttribute('data-n') || 0), b); });
  });

  /* ---------- services rail: hover or first tap opens a card, a tap on the open card shows its work ---------- */
  var cards = $$('.rail__card');
  function setOn(c) { cards.forEach(function (x) { x.classList.toggle('is-on', x === c); x.setAttribute('aria-expanded', String(x === c)); }); }
  cards.forEach(function (c) {
    c.addEventListener('mouseenter', function () { if (window.matchMedia('(hover: hover)').matches) setOn(c); });
    c.addEventListener('focus', function () { setOn(c); });
    c.addEventListener('click', function () {
      if (!c.classList.contains('is-on')) { setOn(c); return; }
      viewer(list(c.getAttribute('data-view')), 0, c);
    });
  });

  /* ---------- copy email ---------- */
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var s = $('span', b), old = s.innerHTML;
      function done() { s.textContent = u('copied'); setTimeout(function () { s.innerHTML = lang === 'vi' ? VI.copy : EN.copy || old; }, 1800); }
      try { navigator.clipboard.writeText(b.getAttribute('data-copy')).then(done, done); } catch (e) { done(); }
    });
  });

  /* ---------- nav ---------- */
  var nav = $('[data-nav]'), burger = $('[data-burger]');
  if (burger) burger.addEventListener('click', function () { var o = nav.classList.toggle('is-open'); burger.setAttribute('aria-expanded', String(o)); });
  $$('[data-menu] a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); }); });

  /* ---------- reveal and count-up ---------- */
  function count(e) {
    var to = +e.getAttribute('data-count'), from = 0, t0 = null, dur = to > 999 ? 2000 : 1500;
    function step(t) { if (!t0) t0 = t; var p = Math.min((t - t0) / dur, 1), k = 1 - Math.pow(1 - p, 3); e.textContent = Math.round(from + (to - from) * k); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
    setTimeout(function () { e.textContent = to; }, dur + 150); /* rAF pauses in hidden tabs and screenshots: always land on the real figure */
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var t = en.target; io.unobserve(t);
        if (t.hasAttribute('data-count')) { if (t.closest('.hero')) setTimeout(function () { count(t); }, 700); else count(t); } else t.classList.add('in');
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .12 });
    $$('[data-r], [data-count]').forEach(function (e) {
      if (e.closest('.hero') && !e.hasAttribute('data-count')) return;
      if (e.hasAttribute('data-count')) {
        e.textContent = '0';
        /* hero figures are on screen at load: start them on a timer, not the observer */
        if (e.closest('.hero')) { setTimeout(function () { count(e); }, 700); return; }
      }
      io.observe(e);
    });
  } else { $$('[data-r]').forEach(function (e) { e.classList.add('in'); }); }

  /* ---------- scroll: nav, hero parallax, statement words, stacked projects ---------- */
  var hero = $('.hero'), photo = $('.hero__photo img'), projs = $$('[data-proj]'), slides = $$('.slide:not(.hero)'), ticking = false;
  var stickyMQ = window.matchMedia('(min-width: 1024px) and (min-height: 700px)');
  var stackMQ = window.matchMedia('(max-width: 1023px)');
  var wmsEl = [];
  function docY(e) { var y = 0; while (e) { y += e.offsetTop; e = e.offsetParent; } return y; }
  function docX(e) { var x = 0; while (e) { x += e.offsetLeft; e = e.offsetParent; } return x; }
  function onScroll() {
    var y = window.scrollY, vh = window.innerHeight, vw = window.innerWidth;
    /* reads */
    var heroH = hero ? hero.offsetHeight : 0;
    var wbox = words.length ? $('[data-words]').getBoundingClientRect() : null;
    var doStack = (stickyMQ.matches || stackMQ.matches) && !reduce;
    var pk = doStack ? projs.map(function (pj, i) {
      var next = projs[i + 1]; if (!next) return -1;
      var d = next.getBoundingClientRect().top - 76; return 1 - Math.max(0, Math.min(1, d / pj.offsetHeight));
    }) : null;
    var wr = wmsEl.map(function (w) { return w.parentNode.getBoundingClientRect(); });
    var fly = !reduce && mBox && mBox.classList.contains('is-fly'), items = null;
    if (fly) {
      if (!mBox._geo) mBox._geo = $$('.m-item', mBox).map(function (b) { return { b: b, y: docY(b), x: docX(b), w: b.offsetWidth, h: b.offsetHeight }; });
      items = mBox._geo;
    }
    /* writes */
    if (nav) nav.classList.toggle('is-solid', y > (hero ? heroH - 90 : 40));
    if (photo && !reduce && y < vh * 1.2) photo.style.transform = 'translate3d(0,' + (y * .18).toFixed(1) + 'px,0) scale(' + (1 + y * .00012).toFixed(4) + ')';
    if (wbox) {
      var p = (vh * .85 - wbox.top) / (wbox.height + vh * .35);
      var n = reduce ? words.length : Math.round(Math.max(0, Math.min(1, p)) * words.length);
      if (n !== words._n) { words._n = n; words.forEach(function (w, i) { w.classList.toggle('on', i < n); }); }
    }
    projs.forEach(function (pj, i) {
      var k = pk && pk[i] > 0 ? pk[i] : 0;
      if (k === pj._k) return; pj._k = k;
      pj.style.transform = k ? 'scale(' + (1 - k * .06).toFixed(4) + ')' : '';
      pj.style.setProperty('--dim', (k * .45).toFixed(3));
    });
    if (hero && !reduce) {
      var c = stickyMQ.matches && y < vh * 1.6 ? Math.max(0, Math.min(1, y / (vh * .9))) : (stickyMQ.matches ? 1 : 0);
      if (c !== hero._c) { hero._c = c; hero.style.transform = c ? 'scale(' + (1 - c * .07).toFixed(4) + ')' : ''; hero.style.setProperty('--dim', (c * .55).toFixed(3)); }
    }
    wmsEl.forEach(function (w, i) {
      var r = wr[i]; if (r.bottom < 0 || r.top > vh) return;
      var q = (vh - r.top) / (vh + r.height);
      w.style.transform = 'translate3d(0,' + ((q - .5) * -80).toFixed(1) + 'px,0) rotate(' + ((q - .5) * 6 - 8).toFixed(2) + 'deg)';
    });
    /* archive: pieces fly in from a scattered spread and settle into the grid (positions cached, no layout reads per frame) */
    if (items) {
      var cx = vw / 2;
      items.forEach(function (g) {
        var b = g.b, top = g.y - y;
        if (top > vh * 1.3 || top + g.h < -vh * .3) return;
        var pp = Math.max(0, Math.min(1, (vh * 1.02 - top) / (vh * .62)));
        var q = 1 - pp * pp * (3 - 2 * pp);
        if (q < .002) { if (b._q !== 0) { b._q = 0; b.style.transform = ''; b.style.opacity = ''; } return; }
        b._q = q;
        var sd = b._seed || [0, 0], dx = (g.x + g.w / 2 - cx) * .55 * q + sd[0] * 60 * q, dy = q * (140 + sd[1] * 80);
        b.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px,0) scale(' + (1 - q * .42).toFixed(3) + ') rotate(' + (sd[0] * 7 * q).toFixed(2) + 'deg)';
        b.style.opacity = (1 - q * .7).toFixed(3);
      });
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', function () { if (mBox) mBox._geo = null; onScroll(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (mBox) mBox._geo = null; });

  /* ---------- anchors: native smooth scroll (no wheel hijack) ---------- */
  document.documentElement.style.scrollBehavior = 'auto';
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented) return;
    var id = a.getAttribute('href'), t = id.length > 1 ? document.getElementById(id.slice(1)) : null;
    if (id !== '#top' && !t) return;
    e.preventDefault();
    window.scrollTo({ top: t ? t.getBoundingClientRect().top + window.scrollY - 80 : 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- brush trail: a soft fading stroke follows the pen tip ---------- */
  if (window.matchMedia('(pointer: fine)').matches) {
    var bc = document.createElement('canvas'), bx = bc.getContext('2d'), pts = [], dpr = Math.min(window.devicePixelRatio || 1, 2), brun = false;
    bc.setAttribute('aria-hidden', 'true');
    bc.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:900';
    document.body.appendChild(bc);
    var bsize = function () { bc.width = window.innerWidth * dpr; bc.height = window.innerHeight * dpr; };
    bsize(); window.addEventListener('resize', bsize);
    var LIFE = 700, mx = null, my = null, fx = 0, fy = 0, last = 0;
    var bdraw = function () {
      var now = performance.now();
      if (mx !== null) {
        fx += (mx - fx) * .35; fy += (my - fy) * .35;
        var lp = pts[pts.length - 1];
        if (!lp || Math.abs(lp.x - fx) + Math.abs(lp.y - fy) > .6) pts.push({ x: fx, y: fy, t: now });
      }
      while (pts.length && now - pts[0].t > LIFE) pts.shift();
      bx.setTransform(dpr, 0, 0, dpr, 0, 0); bx.clearRect(0, 0, bc.width, bc.height);
      bx.lineCap = 'round'; bx.lineJoin = 'round';
      for (var i = 2; i < pts.length; i++) {
        var a = pts[i - 2], b = pts[i - 1], c = pts[i], k = 1 - (now - c.t) / LIFE;
        k = k * k;
        bx.beginPath();
        bx.moveTo((a.x + b.x) / 2, (a.y + b.y) / 2);
        bx.quadraticCurveTo(b.x, b.y, (b.x + c.x) / 2, (b.y + c.y) / 2);
        bx.strokeStyle = 'rgba(229,37,27,' + (k * .7).toFixed(3) + ')';
        bx.lineWidth = .8 + k * 7;
        bx.stroke();
      }
      if (pts.length || now - last < 300) requestAnimationFrame(bdraw); else { brun = false; mx = null; }
    };
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      if (mx === null) { fx = e.clientX; fy = e.clientY; }
      mx = e.clientX; my = e.clientY; last = performance.now();
      if (!brun) { brun = true; requestAnimationFrame(bdraw); }
    }, { passive: true });
  }

  /* ---------- signature accents: a brush flick under red headline words, a faint signature behind some sections ---------- */
  $$('h2 .red').forEach(function (r) {
    var sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    sv.setAttribute('viewBox', '0 0 300 40'); sv.setAttribute('preserveAspectRatio', 'none'); sv.setAttribute('aria-hidden', 'true'); sv.setAttribute('class', 'sig-line');
    sv.innerHTML = '<path pathLength="1" d="M4 30 C60 22 120 20 170 24 C205 27 228 30 246 22 C262 15 276 8 296 3"/>';
    r.appendChild(sv);
  });
  ['.intro', '.exp', '.contact'].forEach(function (q, k) {
    var sec = $(q); if (!sec) return;
    var w = el('i', 'sig-wm sig-wm--' + k); w.setAttribute('aria-hidden', 'true'); sec.insertBefore(w, sec.firstChild);
  });
  wmsEl = $$('.sig-wm');

  /* ---------- projects: soft lock, each card settles to fill the screen when scrolling stops ---------- */
  (function () {
    var stack = $('.stack'), cards = $$('.stack [data-proj]');
    if (!stack || cards.length < 2) return;
    var mqD = window.matchMedia('(min-width: 1024px) and (min-height: 700px)'), mqM = window.matchMedia('(max-width: 1023px)');
    var timer = 0, touching = false, anim = 0, lastY = window.scrollY, dir = 1;
    function targets() {
      var top = mqD.matches ? 76 : 64, y0 = stack.getBoundingClientRect().top + window.scrollY, s0 = stack.offsetParent === cards[0].offsetParent ? stack.offsetTop : 0;
      cards.forEach(function (c) { c.style.position = 'relative'; });
      var t = cards.map(function (c) { return Math.round(y0 + c.offsetTop - s0 - top); });
      cards.forEach(function (c) { c.style.position = ''; });
      return t;
    }
    function tween(to) {
      var from = window.scrollY, d = to - from, t0 = performance.now(), dur = Math.min(650, 280 + Math.abs(d) * .6);
      cancelAnimationFrame(anim);
      (function step(now) {
        var p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        window.scrollTo(0, from + d * e);
        if (p < 1) anim = requestAnimationFrame(step);
      })(t0);
    }
    function settle() {
      if (touching || !(mqD.matches || mqM.matches) || document.querySelector('dialog[open]') || (nav && nav.classList.contains('is-open'))) return;
      var y = window.scrollY, vh = window.innerHeight, t = targets(), n = t.length;
      if (y < t[0] - vh * .35 || y > t[n - 1] + vh * .25) return;
      var to;
      if (y <= t[0]) to = t[0];
      else if (y >= t[n - 1]) to = t[n - 1];
      else {
        var k = 0; while (k < n - 2 && y >= t[k + 1]) k++;
        var f = (y - t[k]) / (t[k + 1] - t[k]);
        to = dir > 0 ? (f > .18 ? t[k + 1] : t[k]) : (f < .82 ? t[k] : t[k + 1]);
      }
      if (Math.abs(to - y) > 2) tween(to);
    }
    window.addEventListener('scroll', function () {
      var y = window.scrollY; if (y !== lastY) dir = y > lastY ? 1 : -1; lastY = y;
      clearTimeout(timer); timer = setTimeout(settle, 140);
    }, { passive: true });
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (ev) { window.addEventListener(ev, function () { cancelAnimationFrame(anim); }, { passive: true }); });
    window.addEventListener('touchstart', function () { touching = true; }, { passive: true });
    window.addEventListener('touchend', function () { touching = false; clearTimeout(timer); timer = setTimeout(settle, 220); }, { passive: true });
  })();

  /* ---------- CV download: inside the Claude viewer a plain link cannot save, so hand the file over through the downloads capability ---------- */
  (function () {
    var dl = null;
    if (window.claude && window.claude.use) window.claude.use('downloads').then(function (d) { dl = d; }).catch(function () {});
    $$('a[href="tran-tu-cv.pdf"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (!dl) return;
        e.preventDefault();
        fetch('tran-tu-cv.pdf').then(function (r) { return r.arrayBuffer(); }).then(function (b) {
          return dl.save({ filename: 'Tran-Tu-CV.pdf', data: new Uint8Array(b) });
        }).catch(function () { window.open('tran-tu-cv.pdf', '_blank'); });
      });
    });
  })();

  /* ---------- Hire me: opens a small menu with email, Zalo and WhatsApp ---------- */
  (function () {
    var w = $('[data-hire]'); if (!w) return;
    var b = $('button', w);
    function set(o) { w.classList.toggle('is-open', o); b.setAttribute('aria-expanded', String(o)); }
    b.addEventListener('click', function (e) { e.stopPropagation(); set(!w.classList.contains('is-open')); });
    document.addEventListener('click', function (e) { if (!w.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  })();

  /* ---------- start ---------- */
  applyLang();
  $$('[data-lang-toggle]').forEach(function (b) {
    b.addEventListener('click', function () {
      lang = lang === 'vi' ? 'en' : 'vi';
      try { localStorage.setItem('tt-lang', lang); } catch (e) {}
      applyLang();
      if (S && S.open) S.close();
    });
  });
  requestAnimationFrame(function () { setTimeout(function () { document.documentElement.classList.add('is-loaded'); }, 80); });
})();

/* Short-form video: nothing is fetched until the visitor presses play. */
(function () {
  'use strict';
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-vid]');
    if (!b) return;
    var v = document.createElement('video');
    v.className = 'vid__player';
    v.src = b.getAttribute('data-vid');
    v.controls = true; v.playsInline = true; v.preload = 'auto';
    v.setAttribute('playsinline', '');
    v.poster = b.querySelector('img').getAttribute('src');
    b.replaceWith(v);
    document.querySelectorAll('.vid__player').forEach(function (o) { if (o !== v) o.pause(); });
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  });
})();
