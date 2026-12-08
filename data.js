/* Dữ liệu: bảng nguyên liệu (dinh dưỡng / 100 g hoặc 100 ml) và kho món ăn.
   Số liệu dinh dưỡng làm tròn theo Bảng thành phần thực phẩm Việt Nam (Viện Dinh dưỡng) và USDA.
   Lượng nguyên liệu trong mỗi món tính cho 1 khẩu phần người lớn khi món đó là món mặn duy nhất của bữa. */

// key: [tên, nhóm, kcal, đạm, bột đường, béo, đơn vị lưu, g mỗi đơn vị, đơn vị hiển thị khi đi chợ]
// nhóm: thit | hai | rau | kho | sua | gv
const INGS = {
  // Thịt, trứng, đậu phụ
  bachi: ['Thịt ba chỉ', 'thit', 260, 16.5, 0, 21.5, 'g'],
  thitnac: ['Thịt nạc vai / thăn heo', 'thit', 139, 19, 0, 7, 'g'],
  thitbam: ['Thịt lợn xay', 'thit', 200, 17, 0, 14, 'g'],
  suon: ['Sườn non lợn (cả xương)', 'thit', 161, 12.5, 0, 12.3, 'g'],
  xuongheo: ['Xương ống lợn (ninh nước dùng)', 'thit', 40, 4, 0, 2.5, 'g'],
  bo: ['Thịt bò thăn / bắp hoa', 'thit', 118, 21, 0, 3.8, 'g'],
  bobap: ['Bắp bò / nạm bò', 'thit', 160, 21, 0, 8, 'g'],
  bobam: ['Thịt bò xay', 'thit', 200, 19, 0, 13, 'g'],
  xuongbo: ['Xương bò (ninh nước dùng)', 'thit', 40, 4, 0, 2.5, 'g'],
  ga: ['Thịt gà ta (chặt miếng, cả xương)', 'thit', 140, 14.2, 0, 9.2, 'g'],
  ucga: ['Ức gà phi lê', 'thit', 120, 22.5, 0, 2.6, 'g'],
  canhga: ['Cánh gà', 'thit', 137, 11.7, 0, 9.8, 'g'],
  trung: ['Trứng gà', 'thit', 166, 14.8, 0.5, 11.6, 'quả', 50, 'quả'],
  dauphu: ['Đậu phụ', 'thit', 95, 10.9, 0.7, 5.4, 'g'],
  xucxich: ['Xúc xích', 'thit', 300, 12, 3, 27, 'g'],
  jambon: ['Thịt nguội (jambon)', 'thit', 145, 17, 2, 7, 'g'],
  bacon: ['Thịt xông khói', 'thit', 400, 14, 1.5, 38, 'g'],
  pate: ['Pa tê gan', 'thit', 326, 10.8, 2.4, 30, 'g'],
  giolua: ['Giò lụa (chả lụa)', 'thit', 136, 21.5, 0, 5.5, 'g'],
  lapxuong: ['Lạp xưởng', 'thit', 500, 20, 10, 42, 'g'],
  // Cá, hải sản
  caloc: ['Cá lóc / cá quả (cắt khúc)', 'hai', 68, 12.7, 0, 1.9, 'g'],
  canuc: ['Cá nục (cả con)', 'hai', 67, 12.1, 0, 2, 'g'],
  cadieuhong: ['Cá diêu hồng / rô phi (cả con)', 'hai', 55, 10.5, 0, 1.4, 'g'],
  cahoi: ['Cá hồi phi lê', 'hai', 208, 20, 0, 13, 'g'],
  tom: ['Tôm tươi', 'hai', 90, 18.4, 0, 1.8, 'g'],
  muc: ['Mực ống', 'hai', 73, 16.3, 0, 0.9, 'g'],
  ngao: ['Ngao / nghêu (cả vỏ)', 'hai', 20, 3.5, 1, 0.3, 'g'],
  cua: ['Cua đồng xay', 'hai', 87, 12.3, 3.3, 3.3, 'g'],
  // Rau củ quả
  raumuong: ['Rau muống', 'rau', 23, 3.2, 2.1, 0.1, 'g'],
  raungot: ['Rau ngót', 'rau', 35, 5.3, 3.4, 0.1, 'g'],
  caixanh: ['Cải xanh / cải ngọt', 'rau', 16, 1.7, 2.1, 0.1, 'g'],
  caichip: ['Cải chíp / cải thìa', 'rau', 13, 1.5, 2.2, 0.2, 'g'],
  bapcai: ['Bắp cải', 'rau', 29, 1.8, 5.3, 0.1, 'g'],
  suplo: ['Súp lơ xanh (bông cải)', 'rau', 34, 2.8, 6.6, 0.4, 'g'],
  daucove: ['Đậu cô ve (đậu que)', 'rau', 31, 1.8, 7, 0.2, 'g'],
  gia: ['Giá đỗ', 'rau', 31, 3, 6, 0.2, 'g'],
  he: ['Hẹ', 'rau', 30, 3, 4.4, 0.7, 'g'],
  susu: ['Su su', 'rau', 18, 0.8, 3.7, 0.1, 'g'],
  bido: ['Bí đỏ', 'rau', 26, 1, 6.5, 0.1, 'g'],
  bixanh: ['Bí xanh (bí đao)', 'rau', 12, 0.6, 2.4, 0.1, 'g'],
  muop: ['Mướp', 'rau', 17, 0.9, 3, 0.2, 'g'],
  bau: ['Bầu', 'rau', 14, 0.6, 3.4, 0.1, 'g'],
  muopdang: ['Mướp đắng (khổ qua)', 'rau', 17, 1, 3.7, 0.2, 'g'],
  cachua: ['Cà chua', 'rau', 20, 0.9, 3.9, 0.2, 'g'],
  duachuot: ['Dưa chuột (dưa leo)', 'rau', 15, 0.7, 3.6, 0.1, 'g'],
  carot: ['Cà rốt', 'rau', 39, 1.5, 8, 0.2, 'g'],
  khoaitay: ['Khoai tây', 'rau', 77, 2, 17.5, 0.1, 'g'],
  hanhtay: ['Hành tây', 'rau', 40, 1.1, 9.3, 0.1, 'g'],
  catim: ['Cà tím', 'rau', 25, 1, 6, 0.2, 'g'],
  rauday: ['Rau đay', 'rau', 24, 2.8, 3.2, 0.1, 'g'],
  mongtoi: ['Mồng tơi', 'rau', 19, 1.8, 3.4, 0.1, 'g'],
  caicuc: ['Cải cúc (tần ô)', 'rau', 14, 1.6, 1.9, 0.1, 'g'],
  raulang: ['Rau lang', 'rau', 22, 2.6, 2.8, 0.1, 'g'],
  xalach: ['Xà lách', 'rau', 15, 1.4, 2.9, 0.2, 'g'],
  dua: ['Dứa (thơm)', 'rau', 50, 0.5, 13, 0.1, 'g'],
  daubap: ['Đậu bắp', 'rau', 33, 2, 7, 0.2, 'g'],
  cantay: ['Cần tây', 'rau', 16, 0.7, 3, 0.2, 'g'],
  otchuong: ['Ớt chuông', 'rau', 26, 1, 6, 0.3, 'g'],
  ngo: ['Ngô ngọt (hạt)', 'rau', 86, 3.3, 19, 1.4, 'g'],
  dauhalan: ['Đậu Hà Lan', 'rau', 81, 5.4, 14.5, 0.4, 'g'],
  suhao: ['Su hào', 'rau', 27, 1.7, 6.2, 0.1, 'g'],
  lalot: ['Lá lốt', 'rau', 39, 4.3, 5.4, 0.1, 'g'],
  nam: ['Nấm (rơm, hương, đùi gà…)', 'rau', 31, 3.6, 3.3, 0.3, 'g'],
  rauthom: ['Rau thơm các loại', 'rau', 23, 2.5, 3.7, 0.4, 'g'],
  hanhla: ['Hành lá', 'rau', 32, 1.8, 7, 0.2, 'g'],
  chuoi: ['Chuối', 'rau', 89, 1.1, 22.8, 0.3, 'g'],
  traicay: ['Trái cây theo mùa', 'rau', 50, 0.7, 12, 0.2, 'g'],
  khoailang: ['Khoai lang', 'rau', 119, 0.8, 28.5, 0.2, 'g'],
  nuocdua: ['Nước dừa tươi', 'rau', 19, 0.7, 3.7, 0.2, 'ml'],
  chanh: ['Chanh', 'rau', 30, 0.7, 9, 0.2, 'quả', 50, 'quả'],
  // Gạo, bún, mì, đồ khô
  gao: ['Gạo tẻ', 'kho', 344, 7.9, 76.2, 1, 'g'],
  nep: ['Gạo nếp', 'kho', 346, 8.6, 74.9, 1.5, 'g'],
  banhpho: ['Bánh phở tươi', 'kho', 143, 3.2, 32.1, 0.6, 'g'],
  miquang: ['Sợi mì Quảng', 'kho', 143, 3.2, 32.1, 0.6, 'g'],
  bun: ['Bún tươi', 'kho', 110, 1.7, 25.7, 0.1, 'g'],
  misoi: ['Mì trứng sợi khô', 'kho', 360, 12, 70, 3, 'g'],
  miy: ['Mì Ý (spaghetti)', 'kho', 371, 13, 75, 1.5, 'g'],
  nui: ['Nui khô', 'kho', 350, 12, 72, 1.5, 'g'],
  mien: ['Miến dong', 'kho', 332, 0.6, 82.2, 0.1, 'g'],
  hutieu: ['Hủ tiếu khô', 'kho', 360, 6, 82, 0.5, 'g'],
  banhmi: ['Bánh mì ổ', 'kho', 249, 7.9, 52.6, 0.8, 'g', 1, 'ổ', 80],
  banhsandwich: ['Bánh mì sandwich (lát)', 'kho', 266, 9, 49, 3.3, 'g', 1, 'lát', 30],
  banhburger: ['Vỏ bánh burger', 'kho', 270, 9, 48, 4, 'g', 1, 'cái', 70],
  banhtrang: ['Bánh đa nem (bánh tráng)', 'kho', 333, 4, 78, 0.2, 'g'],
  botmi: ['Bột mì đa dụng', 'kho', 364, 10, 76, 1, 'g'],
  botchienxu: ['Bột chiên xù', 'kho', 395, 13, 72, 5, 'g'],
  yenmach: ['Yến mạch cán dẹt', 'kho', 389, 16.9, 66, 6.9, 'g'],
  granola: ['Ngũ cốc granola', 'kho', 450, 10, 64, 17, 'g'],
  dauxanh: ['Đậu xanh tách vỏ', 'kho', 328, 23.4, 53.1, 2.4, 'g'],
  lac: ['Lạc (đậu phộng) rang', 'kho', 573, 27.5, 15.5, 44.5, 'g'],
  // Sữa, bơ
  sua: ['Sữa tươi không đường', 'sua', 64, 3.2, 4.8, 3.6, 'ml'],
  suachua: ['Sữa chua', 'sua', 61, 3.5, 4.7, 3.3, 'g', 1, 'hộp', 100],
  butter: ['Bơ lạt', 'sua', 717, 0.9, 0.1, 81, 'g'],
  kem: ['Kem tươi (whipping cream)', 'sua', 340, 2, 3, 36, 'ml'],
  phomai: ['Phô mai', 'sua', 330, 20, 3, 26, 'g'],
  suadac: ['Sữa đặc', 'sua', 321, 8, 54, 8.7, 'g'],
  cotdua: ['Nước cốt dừa', 'sua', 230, 2.3, 6, 24, 'ml'],
  // Gia vị
  dau: ['Dầu ăn', 'gv', 884, 0, 0, 100, 'ml'],
  nuocmam: ['Nước mắm', 'gv', 35, 5.1, 3.6, 0, 'ml'],
  nuoctuong: ['Nước tương (xì dầu)', 'gv', 53, 8, 5, 0, 'ml'],
  dauhao: ['Dầu hào', 'gv', 51, 1.4, 11, 0.3, 'ml'],
  duong: ['Đường', 'gv', 387, 0, 100, 0, 'g'],
  tieu: ['Hạt tiêu', 'gv', 0, 0, 0, 0, 'g'],
  toi: ['Tỏi', 'gv', 149, 6.4, 33, 0.5, 'g'],
  hanhkho: ['Hành khô / hành tím', 'gv', 72, 2.5, 17, 0.1, 'g'],
  gung: ['Gừng', 'gv', 80, 1.8, 18, 0.8, 'g'],
  sa: ['Sả', 'gv', 99, 1.8, 25, 0.5, 'g'],
  ot: ['Ớt tươi', 'gv', 40, 2, 9, 0.4, 'g'],
  nghe: ['Nghệ', 'gv', 0, 0, 0, 0, 'g'],
  matong: ['Mật ong', 'gv', 304, 0.3, 82, 0, 'g'],
  giam: ['Giấm', 'gv', 18, 0, 0, 0, 'ml'],
  tuongca: ['Tương cà', 'gv', 112, 1.7, 26, 0.3, 'g'],
  sotca: ['Cà chua cô đặc (tomato paste)', 'gv', 82, 4.3, 19, 0.5, 'g'],
  mayonnaise: ['Sốt mayonnaise', 'gv', 680, 1, 0.6, 75, 'g'],
  ruouvang: ['Rượu vang đỏ', 'gv', 85, 0.1, 2.6, 0, 'ml'],
  quehoi: ['Quế, hồi, thảo quả', 'gv', 0, 0, 0, 0, 'g'],
  me: ['Me chua', 'gv', 239, 2.8, 62, 0.6, 'g'],
  mamtom: ['Mắm tôm', 'gv', 70, 14, 1, 1, 'g'],
  mamruoc: ['Mắm ruốc', 'gv', 70, 14, 1, 1, 'g'],
  botnang: ['Bột năng / bột bắp', 'gv', 360, 0.3, 88, 0.1, 'g']
};

const GROUPS = {
  thit: 'Thịt, trứng & đậu phụ',
  hai: 'Cá & hải sản',
  rau: 'Rau, củ & trái cây',
  kho: 'Gạo, bún, mì & đồ khô',
  sua: 'Sữa, bơ & phô mai',
  gv: 'Gia vị (kiểm tra trong bếp trước)'
};

const TYPES = {
  man: 'Món mặn',
  canh: 'Canh / súp',
  rau: 'Rau',
  mot: 'Món một',
  trang: 'Tráng miệng'
};

const PROTS = {
  heo: 'Thịt lợn', bo: 'Thịt bò', ga: 'Thịt gà', ca: 'Cá', hs: 'Hải sản',
  trung: 'Trứng', dau: 'Đậu phụ', chay: 'Rau củ'
};

// D(id, tên, loại, ẩm thực v|t, đạm chính, bữa b/l/d, phút, nguyên liệu, các bước, mẹo, cờ)
const DISHES = [];
function D(id, n, t, c, p, m, time, ing, steps, tip, flags) {
  DISHES.push({
    id, n, t, c, p: p.split(' '), m, time,
    ing: ing.split(',').map(s => { const [k, q] = s.trim().split(' '); return [k, +q]; }),
    steps: steps.split('|').map(s => s.trim()),
    tip: tip || '', cay: /cay/.test(flags || '')
  });
}

/* ================= MÓN MẶN – VIỆT ================= */
D('thit-kho-trung', 'Thịt kho trứng', 'man', 'v', 'heo', 'ld', 75,
  'bachi 130, trung 1, nuocdua 80, nuocmam 12, duong 8, hanhkho 5, toi 3, tieu 0.5',
  'Thịt ba chỉ rửa nước muối, chần sôi 2 phút, cắt miếng vuông 3 cm. Ướp với nước mắm, hành tỏi băm, tiêu và một nửa lượng đường trong 30 phút.|Trứng luộc 10 phút, ngâm nước lạnh rồi bóc vỏ.|Thắng nước màu: đun phần đường còn lại với 1 thìa dầu đến khi ngả màu cánh gián, cho thịt vào đảo săn 3 phút.|Đổ nước dừa (hoặc nước lọc) ngập mặt thịt, đun sôi, hớt bọt rồi hạ lửa liu riu 45 phút.|Thả trứng vào kho thêm 15–20 phút đến khi nước sánh, thịt mềm trong. Nêm lại vừa ăn.',
  'Kho nồi to một lần ăn được 2 bữa; để tủ lạnh, váng mỡ đông lại thì vớt bớt cho đỡ ngấy.');
D('ca-kho-to', 'Cá kho tộ', 'man', 'v', 'ca', 'ld', 45,
  'caloc 150, nuocmam 12, duong 8, hanhkho 5, toi 3, ot 2, tieu 0.5, dau 5, hanhla 5',
  'Cá làm sạch, xát muối và gừng để khử tanh, rửa lại, cắt khúc dày 3 cm.|Ướp cá với nước mắm, một nửa đường, hành tỏi băm, tiêu trong 20 phút.|Thắng nước màu với dầu và phần đường còn lại ngay trong nồi đất, xếp cá vào.|Thêm nước xâm xấp mặt cá, kho lửa nhỏ 30 phút, giữa chừng trở mặt một lần.|Khi nước kẹo lại, rắc hành lá, ớt và tiêu, tắt bếp.',
  'Không đảo cá nhiều để miếng cá không nát; lắc nhẹ nồi là đủ.', 'cay');
D('thit-rang-chay-canh', 'Thịt ba chỉ rang cháy cạnh', 'man', 'v', 'heo', 'ld', 25,
  'bachi 130, hanhkho 6, nuocmam 10, duong 4, tieu 0.5, hanhla 3',
  'Thịt ba chỉ thái lát mỏng vừa ăn.|Cho thịt vào chảo không dầu, đảo lửa vừa cho ra bớt mỡ và cháy cạnh vàng.|Chắt bớt mỡ thừa, cho hành khô thái lát vào phi thơm.|Thêm nước mắm và đường, đảo đều đến khi thịt bóng và săn lại.|Rắc tiêu, hành lá, tắt bếp.',
  'Đun lửa vừa để thịt cháy cạnh mà không khét đường.');
D('suon-xao-chua-ngot', 'Sườn xào chua ngọt', 'man', 'v', 'heo', 'ld', 40,
  'suon 170, tuongca 15, duong 8, giam 8, nuocmam 8, toi 4, hanhla 5, dau 8',
  'Sườn chặt miếng 3 cm, chần qua nước sôi có chút muối, rửa sạch.|Luộc sườn với ít nước 10 phút cho chín mềm, giữ lại nước luộc.|Chiên sườn với dầu đến khi vàng các mặt, vớt ra.|Phi tỏi, cho tương cà, đường, giấm, nước mắm và 3 thìa nước luộc sườn, khuấy đến khi sốt sánh.|Cho sườn vào đảo đều 3–5 phút cho thấm, rắc hành lá.',
  'Nếm sốt trước khi cho sườn: chua ngọt cân bằng thì trẻ con rất thích.');
D('ga-kho-gung', 'Gà kho gừng', 'man', 'v', 'ga', 'ld', 35,
  'ga 150, gung 10, nuocmam 10, duong 6, hanhkho 5, dau 5, tieu 0.5',
  'Gà chặt miếng vừa ăn, rửa với nước muối pha loãng, để ráo.|Ướp gà với nước mắm, hành khô băm, một nửa gừng thái sợi, tiêu trong 20 phút.|Thắng đường với dầu thành nước màu, cho gà vào đảo săn.|Thêm chút nước, đậy nắp kho lửa nhỏ 15–20 phút.|Cho phần gừng còn lại, đảo đến khi nước sệt, tắt bếp.',
  'Dùng gà ta hoặc đùi gà công nghiệp đều được; đùi gà kho nhanh mềm hơn.');
D('dau-sot-ca-chua', 'Đậu phụ sốt cà chua', 'man', 'v', 'dau', 'ld', 20,
  'dauphu 200, cachua 100, hanhla 5, nuocmam 6, duong 2, dau 10',
  'Đậu phụ cắt miếng vuông, để ráo nước.|Rán đậu với dầu nóng đến khi vàng đều các mặt, vớt ra.|Cà chua bỏ hạt, thái hạt lựu, xào với chút dầu và hành lá trắng đến khi nhừ.|Thêm nước mắm, đường và vài thìa nước, cho đậu vào om 5 phút.|Rắc hành lá xanh, tắt bếp.',
  'Muốn ăn chay thì thay nước mắm bằng nước tương.');
D('trung-ran-thit', 'Trứng rán thịt băm', 'man', 'v', 'trung heo', 'ld', 15,
  'trung 2, thitbam 40, hanhla 5, nuocmam 4, dau 10, tieu 0.3',
  'Đập trứng ra bát, cho thịt băm, hành lá thái nhỏ, nước mắm, tiêu.|Đánh tan để thịt không vón cục.|Đun nóng dầu trong chảo, đổ hỗn hợp trứng vào, dàn đều.|Rán lửa vừa đến khi mặt dưới vàng, lật mặt rán tiếp 2–3 phút cho thịt chín.|Cắt miếng, ăn nóng.',
  'Cho thêm 1 thìa nước vào trứng giúp trứng phồng và mềm.');
D('ca-nuc-sot-ca', 'Cá nục sốt cà chua', 'man', 'v', 'ca', 'ld', 35,
  'canuc 150, cachua 80, hanhkho 5, nuocmam 8, duong 3, dau 10, hanhla 4',
  'Cá nục làm sạch, xát muối, rửa lại, để ráo; khứa nhẹ 2 đường trên thân.|Rán cá sơ trong dầu nóng cho săn mặt, vớt ra.|Phi hành khô, cho cà chua thái múi vào xào nhừ.|Thêm nước mắm, đường, nửa bát nước; đun sôi rồi cho cá vào.|Om lửa nhỏ 15 phút, rưới sốt lên cá, rắc hành lá.',
  'Cá nục rẻ, nhiều đạm và omega-3; mua cá mắt trong, thân chắc.');
D('thit-luoc', 'Thịt luộc chấm mắm tỏi ớt', 'man', 'v', 'heo', 'ld', 30,
  'bachi 130, gung 3, hanhkho 3, nuocmam 10, toi 3, ot 2, chanh 0.1, duong 3',
  'Thịt ba chỉ hoặc chân giò rửa sạch, cạo lông kỹ.|Cho thịt vào nồi nước ngập, thêm gừng đập dập, hành khô nướng và chút muối.|Đun sôi, hớt bọt, hạ lửa nhỏ luộc 20–25 phút; xiên que thấy không ra nước hồng là chín.|Vớt thịt ngâm nước lạnh 2 phút cho trắng và giòn bì, thái lát mỏng.|Pha nước chấm: nước mắm, đường, chanh, tỏi ớt băm.',
  'Giữ nước luộc thịt để nấu canh rau.', 'cay');
D('tom-rang-thit', 'Tôm rang thịt ba chỉ', 'man', 'v', 'hs heo', 'ld', 25,
  'tom 100, bachi 50, nuocmam 8, duong 3, hanhkho 4, hanhla 4, dau 5, tieu 0.3',
  'Tôm cắt râu, bỏ chỉ lưng, để ráo. Thịt ba chỉ thái mỏng.|Rang thịt trong chảo đến khi ra mỡ và hơi vàng.|Phi hành khô, cho tôm vào đảo lửa lớn đến khi tôm đỏ.|Thêm nước mắm, đường, đảo đến khi tôm thịt săn, bóng.|Rắc tiêu, hành lá, tắt bếp.',
  'Tôm đồng để nguyên vỏ rang ăn được cả vỏ, thêm canxi.');
D('canh-ga-chien-mam', 'Cánh gà chiên nước mắm', 'man', 'v', 'ga', 'ld', 35,
  'canhga 180, nuocmam 12, duong 10, toi 5, botnang 8, dau 10, ot 1',
  'Cánh gà rửa sạch, chặt đôi, thấm khô; ướp chút nước mắm và tiêu 15 phút.|Lăn cánh gà qua bột năng mỏng.|Chiên ngập dầu lửa vừa 10–12 phút đến khi vàng giòn, vớt ra để ráo.|Phi tỏi băm, cho nước mắm, đường, 2 thìa nước, đun đến khi sánh.|Cho cánh gà vào đảo nhanh cho áo đều sốt, tắt bếp.',
  'Có nồi chiên không dầu: 180°C trong 18 phút, lật giữa chừng.');
D('bo-xao-can-toi', 'Bò xào cần tỏi', 'man', 'v', 'bo', 'ld', 15,
  'bo 120, cantay 80, toi 5, dauhao 8, nuocmam 4, dau 8, tieu 0.3',
  'Thịt bò thái mỏng ngược thớ, ướp dầu hào, tỏi băm, tiêu, 1 thìa dầu trong 10 phút.|Cần tây cắt khúc 4 cm.|Phi tỏi với dầu, cho bò vào xào lửa thật lớn 1 phút đến khi tái, trút ra.|Xào cần với chút nước mắm 1–2 phút cho vừa chín.|Cho bò vào đảo nhanh, nêm lại, tắt bếp ngay.',
  'Xào bò lửa to và nhanh, xào lâu thịt sẽ dai.');
D('muc-xao-dua', 'Mực xào dứa', 'man', 'v', 'hs', 'ld', 20,
  'muc 140, dua 60, cachua 40, hanhtay 40, nuocmam 6, duong 2, toi 3, dau 8',
  'Mực làm sạch, bỏ túi mực, khứa vảy rồng, cắt miếng; chần qua nước gừng 30 giây.|Dứa, cà chua, hành tây thái miếng vừa.|Phi tỏi, xào cà chua và dứa 2 phút.|Cho mực vào đảo lửa lớn 2 phút, thêm hành tây.|Nêm nước mắm, đường, đảo đều rồi tắt bếp.',
  'Mực chín tới là bóng và cong lại; xào quá sẽ dai.');
D('dau-nhoi-thit', 'Đậu phụ nhồi thịt sốt cà chua', 'man', 'v', 'dau heo', 'ld', 40,
  'dauphu 150, thitbam 60, cachua 80, hanhla 5, nuocmam 6, dau 15, tieu 0.3',
  'Thịt băm trộn hành lá, nước mắm, tiêu.|Đậu phụ cắt miếng chữ nhật, khoét một đường giữa, nhồi thịt vào.|Rán đậu với dầu đến khi vàng các mặt.|Xào cà chua với chút dầu đến khi nhừ, thêm ít nước, nêm vừa ăn.|Cho đậu vào om lửa nhỏ 10 phút cho thịt chín, rắc hành.',
  '');
D('cha-la-lot', 'Chả lá lốt', 'man', 'v', 'heo', 'ld', 40,
  'thitbam 130, lalot 20, hanhkho 5, toi 3, nuocmam 6, tieu 0.5, dau 8',
  'Thịt băm trộn hành khô, tỏi băm, nước mắm, tiêu; để 15 phút.|Lá lốt rửa sạch, lau khô, cắt bớt cuống.|Đặt mặt lá bóng xuống dưới, cho 1 thìa thịt, cuộn chặt tay.|Xếp chả vào chảo dầu nóng, mép cuộn úp xuống trước.|Rán lửa vừa, lật đều đến khi vàng và thơm, khoảng 10 phút.',
  'Ăn kèm bún và nước chấm chua ngọt thành món chính cho bữa trưa.');
D('nem-ran', 'Nem rán (chả giò)', 'man', 'v', 'heo', 'ld', 60,
  'thitbam 80, mien 10, carot 20, nam 10, trung 0.3, hanhla 5, banhtrang 20, dau 12, nuocmam 4, tieu 0.3',
  'Miến và nấm ngâm mềm, cắt nhỏ; cà rốt thái sợi.|Trộn thịt, miến, nấm, cà rốt, hành lá, trứng, nước mắm, tiêu.|Bánh đa nem phết qua nước, cho nhân vào cuộn chặt, gấp hai mép.|Chiên ngập dầu lửa vừa 8–10 phút đến khi vàng giòn.|Ăn kèm rau sống và nước chấm chua ngọt.',
  'Cuốn sẵn rồi cấp đông, khi ăn chiên trực tiếp không cần rã đông.');
D('ca-chien-gion', 'Cá diêu hồng chiên chấm mắm gừng', 'man', 'v', 'ca', 'ld', 30,
  'cadieuhong 180, gung 5, nuocmam 10, duong 4, dau 10, ot 1, chanh 0.1',
  'Cá làm sạch, khứa 3 đường mỗi bên, xát muối, để thật ráo.|Đun dầu thật nóng, thả cá vào chiên, không lật trong 6–7 phút đầu.|Lật mặt chiên tiếp đến khi vàng giòn, vớt ra giấy thấm dầu.|Giã gừng, ớt với đường, thêm nước mắm, chanh và 1 thìa nước.|Rưới hoặc chấm cá với nước mắm gừng.',
  'Cá thật khô thì dầu ít bắn và da giòn hơn.', 'cay');
D('ga-xao-sa-ot', 'Gà xào sả ớt', 'man', 'v', 'ga', 'ld', 30,
  'ga 150, sa 15, ot 3, toi 3, nuocmam 8, duong 4, dau 8, nghe 1',
  'Gà chặt miếng nhỏ, ướp nước mắm, sả băm, tỏi, chút nghệ trong 20 phút.|Phi thơm sả ớt băm với dầu.|Cho gà vào xào lửa lớn đến khi săn và vàng mặt.|Thêm đường, vài thìa nước, đậy nắp om 10 phút.|Mở nắp đảo đến khi khô sốt, thơm sả.',
  'Gia đình có trẻ nhỏ thì để ớt riêng.', 'cay');
D('bo-luc-lac', 'Bò lúc lắc', 'man', 'v', 'bo', 'ld', 25,
  'bo 130, hanhtay 50, otchuong 40, toi 5, dauhao 6, butter 5, dau 5, tieu 1, xalach 30, cachua 30',
  'Thịt bò cắt khối vuông 2 cm, ướp dầu hào, tỏi, tiêu, dầu ăn 15 phút.|Hành tây, ớt chuông cắt vuông.|Chảo thật nóng, cho bò vào áp chảo, lắc chảo cho các mặt xém cạnh, khoảng 2 phút; trút ra.|Xào nhanh hành tây, ớt chuông với bơ.|Cho bò vào lắc đều 30 giây, bày trên xà lách và cà chua.',
  'Món Việt chịu ảnh hưởng Pháp; ăn với cơm trắng hoặc khoai tây chiên.');
D('trung-hap-thit', 'Trứng hấp thịt (trứng đúc hấp)', 'man', 'v', 'trung heo', 'ld', 25,
  'trung 2, thitbam 40, mien 5, nam 5, nuocmam 4, hanhla 4, tieu 0.3',
  'Miến, mộc nhĩ/nấm ngâm mềm, cắt nhỏ.|Đánh trứng với thịt băm, miến, nấm, hành lá, nước mắm, tiêu.|Đổ vào bát chịu nhiệt có quét chút dầu.|Hấp cách thủy 20 phút đến khi cắm đũa không chảy nước.|Có thể phết thêm lòng đỏ lên mặt, hấp thêm 2 phút cho đẹp.',
  'Món mềm, dễ ăn cho trẻ nhỏ và người lớn tuổi.');
D('dau-ran-hanh', 'Đậu phụ rán tẩm hành', 'man', 'v', 'dau', 'ld', 15,
  'dauphu 200, hanhla 10, nuoctuong 8, dau 10',
  'Đậu phụ cắt miếng, thấm khô.|Rán đậu trong dầu nóng đến khi vàng giòn, vớt ra đĩa.|Hành lá thái nhỏ, phi sơ trong chút dầu nóng.|Rưới mỡ hành và nước tương lên đậu.|Ăn nóng cùng cơm.',
  'Món chay nhanh nhất trong tuần.');
D('thit-vien-sot-ca', 'Thịt viên sốt cà chua (xíu mại)', 'man', 'v', 'heo', 'ld', 40,
  'thitbam 130, hanhkho 5, botnang 5, cachua 80, nuocmam 6, duong 3, dau 8, hanhla 3, tieu 0.3',
  'Thịt băm trộn hành khô băm, bột năng, nước mắm, tiêu; quật cho dẻo.|Vo viên tròn cỡ quả chanh nhỏ.|Hấp viên thịt 10 phút cho định hình (hoặc rán sơ).|Xào cà chua nhừ, thêm nước, đường, nêm vừa ăn.|Cho thịt viên vào om 10 phút đến khi sốt sệt, rắc hành.',
  'Ở miền Nam thường ăn với bánh mì vào buổi sáng.');
D('ngao-hap-sa', 'Ngao hấp sả', 'man', 'v', 'hs', 'ld', 20,
  'ngao 350, sa 15, gung 5, ot 2, chanh 0.25, rauthom 5',
  'Ngâm ngao với nước vo gạo và vài lát ớt 2 tiếng cho nhả cát, rửa sạch.|Sả đập dập cắt khúc, gừng thái lát.|Lót sả gừng dưới nồi, cho ngao lên, thêm vài thìa nước.|Đậy nắp, đun lửa lớn 5–7 phút đến khi ngao há miệng.|Rắc rau thơm, ăn kèm muối tiêu chanh.',
  'Bỏ những con không há miệng sau khi hấp.', 'cay');
D('thit-rim', 'Thịt nạc rim mặn ngọt', 'man', 'v', 'heo', 'ld', 30,
  'thitnac 140, nuocmam 12, duong 8, hanhkho 5, tieu 0.5, dau 5',
  'Thịt nạc vai thái miếng mỏng vừa ăn.|Ướp nước mắm, hành khô, tiêu, một nửa đường 15 phút.|Thắng nước màu với dầu và phần đường còn lại.|Cho thịt vào đảo săn, thêm chút nước, rim lửa nhỏ 15 phút.|Đun đến khi nước cạn sệt bám vào thịt.',
  'Thịt nạc ít mỡ, hợp người cần giảm chất béo.');
D('ga-luoc', 'Gà luộc lá chanh', 'man', 'v', 'ga', 'ld', 50,
  'ga 180, gung 5, rauthom 3, chanh 0.25, tieu 0.5',
  'Gà làm sạch, xát muối và gừng, rửa lại.|Cho gà vào nồi nước lạnh ngập, thêm gừng đập dập, đun sôi rồi hạ nhỏ lửa.|Luộc 20–25 phút (gà 1,5 kg), tắt bếp ngâm thêm 10 phút.|Vớt gà ngâm nước đá cho da vàng giòn, chặt miếng.|Rắc lá chanh thái chỉ, chấm muối tiêu chanh.',
  'Nước luộc gà dùng nấu canh hoặc cháo.');
D('dau-sot-nam', 'Đậu phụ sốt nấm', 'man', 'v', 'dau chay', 'ld', 20,
  'dauphu 150, nam 100, nuoctuong 10, dauhao 5, hanhla 5, dau 12, botnang 3',
  'Đậu phụ cắt miếng, rán vàng.|Nấm rửa sạch, cắt vừa ăn.|Xào nấm với chút dầu đến khi mềm.|Thêm nước tương, dầu hào, nửa bát nước; cho đậu vào om 5 phút.|Hòa bột năng với nước, đổ vào cho sốt sánh, rắc hành.',
  'Dùng dầu hào chay để thành món chay hoàn toàn.');

/* ================= MÓN MẶN – TÂY ================= */
D('bo-bit-tet', 'Bò bít tết khoai tây', 'man', 't', 'bo', 'ld', 25,
  'bo 150, khoaitay 120, butter 8, toi 3, tieu 1, dau 8, xalach 30, cachua 30',
  'Thịt bò cắt miếng dày 2 cm, thấm khô, để ngoài 20 phút cho hết lạnh; rắc muối tiêu.|Khoai tây cắt thanh, chiên vàng hoặc nướng.|Chảo gang thật nóng với dầu, áp chảo bò 2 phút mỗi mặt (tái vừa).|Cho bơ, tỏi đập vào, nghiêng chảo rưới bơ lên thịt 30 giây.|Để thịt nghỉ 3 phút rồi cắt, ăn kèm khoai và xà lách cà chua.',
  'Thời gian áp chảo: 1,5 phút/mặt tái, 3 phút/mặt chín kỹ.');
D('ga-nuong-mat-ong', 'Đùi gà nướng mật ong', 'man', 't', 'ga', 'ld', 60,
  'ga 200, matong 12, nuoctuong 8, toi 4, dau 5, tieu 0.5',
  'Đùi gà rửa sạch, khứa vài đường cho thấm.|Ướp mật ong, nước tương, tỏi băm, tiêu, dầu ăn ít nhất 1 tiếng (tốt nhất qua đêm).|Làm nóng lò 200°C, xếp gà lên khay có lót giấy bạc.|Nướng 35–40 phút, giữa chừng lật và phết nước ướp.|Thịt chín khi xiên que không còn nước hồng.',
  'Nồi chiên không dầu: 180°C 25 phút, lật một lần.');
D('suon-nuong-bbq', 'Sườn nướng BBQ', 'man', 't', 'heo', 'ld', 90,
  'suon 200, tuongca 15, matong 10, nuoctuong 8, toi 4, tieu 0.5',
  'Sườn để nguyên dẻo hoặc chặt khúc dài, rửa sạch.|Trộn tương cà, mật ong, nước tương, tỏi băm, tiêu làm sốt; ướp sườn 2 tiếng.|Bọc sườn bằng giấy bạc, nướng 170°C trong 45 phút cho mềm.|Mở giấy bạc, phết thêm sốt, nướng 220°C thêm 15 phút cho xém mặt.|Cắt miếng, ăn kèm salad hoặc khoai tây.',
  'Ướp từ tối hôm trước thì hôm sau chỉ việc nướng.');
D('ca-hoi-ap-chao', 'Cá hồi áp chảo sốt bơ chanh', 'man', 't', 'ca', 'ld', 20,
  'cahoi 150, butter 8, chanh 0.25, toi 3, tieu 0.5, dau 4',
  'Cá hồi thấm thật khô, rắc muối tiêu.|Chảo nóng với ít dầu, đặt mặt da xuống, ấn nhẹ 10 giây cho da phẳng.|Áp chảo 4 phút đến khi da giòn, lật mặt 2 phút.|Hạ lửa, cho bơ và tỏi băm, vắt chanh, rưới sốt lên cá.|Ăn kèm rau củ luộc hoặc salad.',
  'Cá hồi giàu omega-3, nên ăn 1–2 bữa mỗi tuần.');
D('ga-sot-kem-nam', 'Gà sốt kem nấm', 'man', 't', 'ga', 'ld', 30,
  'ucga 150, nam 60, kem 30, hanhtay 30, toi 3, butter 5, dau 5, tieu 0.3',
  'Ức gà cắt miếng dày vừa, rắc muối tiêu.|Áp chảo gà với dầu đến khi vàng hai mặt, chín khoảng 80%, gắp ra.|Cùng chảo, cho bơ, hành tây, tỏi, nấm xào mềm.|Đổ kem tươi và 3 thìa nước, đun sôi lăn tăn đến khi sánh.|Cho gà vào rim 5 phút trong sốt, nêm lại, rắc tiêu.',
  'Thay kem bằng sữa tươi + 1 thìa bột mì cho nhẹ hơn.');
D('bo-sot-vang', 'Bò sốt vang', 'man', 't', 'bo', 'ld', 120,
  'bobap 150, carot 60, hanhtay 30, cachua 40, ruouvang 30, sotca 10, quehoi 1, toi 3, sa 5, nuocmam 6, duong 3, dau 6',
  'Bắp bò cắt khối 3 cm, ướp rượu vang, tỏi, sả, chút nước mắm 30 phút.|Xào cà chua với cà chua cô đặc thành sốt đỏ.|Đảo bò cho săn, cho vào nồi cùng sốt, quế hồi và nước ngập.|Hầm lửa nhỏ 60–90 phút đến khi bò mềm.|Thêm cà rốt, hành tây hầm 15 phút; nêm đường, nước mắm vừa ăn.',
  'Món Việt – Pháp quen thuộc: ăn với cơm, bánh mì hoặc bún.');
D('ga-chien-xu', 'Gà chiên xù', 'man', 't', 'ga', 'ld', 30,
  'ucga 140, trung 0.4, botchienxu 25, botmi 8, dau 12, tuongca 10, tieu 0.3',
  'Ức gà lạng mỏng, dần nhẹ cho đều, ướp muối tiêu.|Lăn gà lần lượt qua bột mì, trứng đánh tan, bột chiên xù.|Chiên ngập dầu 170°C khoảng 4 phút mỗi mặt đến khi vàng giòn.|Vớt ra giấy thấm dầu, cắt miếng.|Chấm tương cà hoặc mayonnaise, ăn kèm bắp cải thái sợi.',
  '');
D('heo-ap-chao-tieu', 'Thăn lợn áp chảo sốt tiêu đen', 'man', 't', 'heo', 'ld', 25,
  'thitnac 150, tieu 2, dauhao 6, butter 5, toi 3, hanhtay 30, dau 5',
  'Thăn lợn cắt lát dày 1,5 cm, dần nhẹ, ướp muối và chút dầu.|Áp chảo nóng 3 phút mỗi mặt đến khi vàng và chín, gắp ra.|Cùng chảo, cho bơ, tỏi, hành tây xào thơm.|Thêm tiêu đen xay thô, dầu hào và 3 thìa nước, đun sánh.|Rưới sốt lên thịt, ăn kèm khoai hoặc rau củ.',
  '');
D('khoai-xao-xuc-xich', 'Khoai tây xào xúc xích', 'man', 't', 'heo', 'ld', 20,
  'xucxich 80, khoaitay 150, hanhtay 30, tuongca 8, dau 10, tieu 0.3',
  'Khoai tây gọt vỏ, cắt thanh hoặc khối nhỏ, luộc sơ 5 phút.|Xúc xích cắt lát chéo, hành tây cắt múi.|Chiên khoai với dầu đến khi vàng mặt.|Cho xúc xích, hành tây vào xào 3 phút.|Thêm tương cà, muối tiêu, đảo đều.',
  'Món nhanh cho bữa tối bận rộn.');
D('omelette-rau-cu', 'Trứng ốp lết rau củ phô mai', 'man', 't', 'trung', 'ld', 15,
  'trung 2.5, cachua 40, hanhtay 20, otchuong 30, phomai 15, butter 5, dau 3, tieu 0.3',
  'Cà chua, hành tây, ớt chuông thái hạt lựu.|Xào sơ rau củ với chút dầu 2 phút.|Đánh trứng với muối tiêu, đổ vào chảo có bơ đã tan.|Khi mặt trứng còn hơi ướt, rải rau củ và phô mai lên một nửa.|Gập đôi trứng, để 1 phút cho phô mai chảy.',
  '');
D('tom-sot-bo-toi', 'Tôm sốt bơ tỏi', 'man', 't', 'hs', 'ld', 20,
  'tom 150, butter 10, toi 8, hanhla 3, tieu 0.5, chanh 0.1',
  'Tôm bóc vỏ chừa đuôi, bỏ chỉ lưng, thấm khô.|Đun chảy bơ lửa vừa, phi tỏi băm đến khi thơm vàng nhạt.|Cho tôm vào áp chảo 1–2 phút mỗi mặt đến khi đỏ.|Vắt chút chanh, rắc tiêu, hành lá hoặc mùi tây.|Ăn kèm cơm, bánh mì hoặc mì Ý.',
  '');

/* ================= CANH – VIỆT ================= */
D('canh-chua-ca', 'Canh chua cá', 'canh', 'v', 'ca', 'ld', 35,
  'caloc 80, cachua 50, dua 40, daubap 30, gia 30, me 8, rauthom 5, nuocmam 8, duong 5, ot 1',
  'Cá cắt khúc, ướp chút nước mắm. Me ngâm nước ấm, lọc lấy nước.|Đun sôi nước, cho nước me, dứa, cà chua vào nấu 5 phút.|Thả cá vào nấu 7–8 phút, hớt bọt.|Thêm đậu bắp, nêm nước mắm, đường cho chua ngọt hài hòa.|Tắt bếp, cho giá và rau thơm (ngò om, ngò gai).',
  '', 'cay');
D('canh-bi-do-thit', 'Canh bí đỏ thịt băm', 'canh', 'v', 'heo', 'ld', 25,
  'bido 150, thitbam 30, hanhla 3, nuocmam 5, rauthom 2',
  'Bí đỏ gọt vỏ, cắt miếng vừa.|Phi hành, xào thịt băm cho săn.|Cho nước vào, đun sôi rồi thả bí đỏ.|Nấu 10–12 phút đến khi bí mềm, nêm nước mắm.|Rắc hành lá, rau mùi.',
  '');
D('canh-rau-ngot', 'Canh rau ngót thịt băm', 'canh', 'v', 'heo', 'ld', 20,
  'raungot 80, thitbam 30, hanhkho 3, nuocmam 5',
  'Rau ngót tuốt lá, vò nhẹ cho nhanh mềm, rửa sạch.|Phi hành khô, xào thịt băm cho săn.|Đổ nước, đun sôi, hớt bọt.|Cho rau ngót vào, đun 3–4 phút đến khi rau chín.|Nêm nước mắm vừa ăn.',
  '');
D('canh-cai-tom', 'Canh cải xanh nấu tôm', 'canh', 'v', 'hs', 'ld', 20,
  'caixanh 100, tom 30, gung 3, nuocmam 5, hanhkho 2',
  'Tôm bóc vỏ, băm sơ.|Phi hành, xào tôm cho đỏ.|Đổ nước, cho gừng thái sợi, đun sôi.|Thả cải cắt khúc, nấu 3–4 phút.|Nêm nước mắm, tắt bếp.',
  '');
D('canh-cua-rau-day', 'Canh cua rau đay mồng tơi', 'canh', 'v', 'hs', 'ld', 35,
  'cua 80, rauday 50, mongtoi 50, muop 30, nuocmam 5, hanhkho 2',
  'Cua xay hòa với nước, lọc lấy nước cua (bỏ bã).|Đun nước cua lửa vừa, khuấy nhẹ đến khi gạch cua nổi thành mảng.|Cho mướp, rau đay, mồng tơi thái nhỏ vào.|Đun sôi lại 3 phút, nêm nước mắm.|Ăn kèm cà pháo là đúng vị mùa hè.',
  'Không khuấy sau khi gạch cua đã đóng tảng.');
D('canh-muop-tom', 'Canh mướp nấu tôm', 'canh', 'v', 'hs', 'ld', 20,
  'muop 120, tom 30, hanhla 3, nuocmam 5',
  'Mướp gọt vỏ, cắt miếng xéo.|Tôm bóc vỏ, băm sơ, xào với hành.|Đổ nước, đun sôi.|Cho mướp vào nấu 3 phút đến khi trong.|Nêm nước mắm, rắc hành.',
  '');
D('canh-bau-thit', 'Canh bầu nấu thịt băm', 'canh', 'v', 'heo', 'ld', 20,
  'bau 150, thitbam 30, hanhla 3, nuocmam 5',
  'Bầu gọt vỏ, cắt miếng hoặc thái sợi.|Xào thịt băm với hành cho săn.|Đổ nước, đun sôi, hớt bọt.|Thả bầu vào nấu 5 phút.|Nêm vừa ăn, rắc hành lá.',
  '');
D('canh-kho-qua', 'Canh khổ qua nhồi thịt', 'canh', 'v', 'heo', 'ld', 45,
  'muopdang 120, thitbam 50, mien 3, nam 3, hanhla 3, nuocmam 5, tieu 0.3',
  'Mướp đắng cắt khúc 4 cm, bỏ ruột, ngâm nước muối 10 phút cho bớt đắng.|Trộn thịt băm, miến, nấm ngâm cắt nhỏ, hành, nước mắm, tiêu.|Nhồi chặt nhân vào khúc mướp đắng.|Thả vào nồi nước sôi, nấu lửa nhỏ 25 phút.|Nêm lại, rắc hành ngò.',
  'Món giải nhiệt mùa hè.');
D('canh-ca-chua-trung', 'Canh cà chua trứng', 'canh', 'v', 'trung', 'ld', 15,
  'cachua 80, trung 0.7, hanhla 5, nuocmam 4, dau 3',
  'Cà chua cắt múi, xào với chút dầu cho mềm.|Đổ nước, đun sôi.|Đánh tan trứng, rót từ từ thành sợi vào nồi, khuấy nhẹ.|Nêm nước mắm.|Rắc hành lá, tắt bếp.',
  'Món canh 15 phút cho ngày bận.');
D('canh-suon-khoai', 'Canh sườn hầm khoai tây cà rốt', 'canh', 'v', 'heo', 'ld', 60,
  'suon 70, khoaitay 60, carot 40, hanhla 3, nuocmam 5',
  'Sườn chặt miếng, chần sôi, rửa sạch.|Hầm sườn với nước 30 phút, hớt bọt.|Cho cà rốt, khoai tây cắt khối vào.|Nấu thêm 15 phút đến khi củ mềm.|Nêm nước mắm, rắc hành.',
  '');
D('canh-dau-hanh', 'Canh đậu phụ thịt băm hành lá', 'canh', 'v', 'dau heo', 'ld', 15,
  'dauphu 80, thitbam 25, hanhla 8, nuocmam 4',
  'Đậu phụ cắt hạt lựu.|Xào thịt băm với hành trắng.|Đổ nước, đun sôi, cho đậu vào.|Nấu 3 phút, nêm nước mắm.|Thả hành lá xanh, tắt bếp.',
  '');
D('canh-bi-xanh-tom', 'Canh bí xanh nấu tôm', 'canh', 'v', 'hs', 'ld', 20,
  'bixanh 150, tom 30, hanhla 3, nuocmam 5',
  'Bí xanh gọt vỏ, cắt miếng mỏng.|Tôm bóc vỏ, băm, xào với hành.|Đổ nước, đun sôi.|Thả bí vào nấu 5 phút đến khi trong.|Nêm vừa ăn, rắc hành ngò.',
  '');
D('canh-ngao-chua', 'Canh ngao nấu chua', 'canh', 'v', 'hs', 'ld', 25,
  'ngao 200, cachua 50, me 5, rauthom 5, hanhla 3, nuocmam 5, dau 3',
  'Ngao ngâm nhả cát, luộc vừa há miệng, gỡ thịt, lọc nước luộc.|Xào cà chua với chút dầu.|Đổ nước luộc ngao, thêm nước me, đun sôi.|Cho thịt ngao vào, nêm nước mắm.|Rắc thì là, hành lá.',
  '');
D('canh-cai-cuc', 'Canh cải cúc thịt băm', 'canh', 'v', 'heo', 'ld', 15,
  'caicuc 100, thitbam 30, gung 2, nuocmam 5',
  'Cải cúc nhặt, rửa, cắt khúc.|Xào thịt băm cho săn.|Đổ nước, đun sôi, hớt bọt.|Thả cải cúc vào, đun sôi lại là tắt bếp.|Nêm nước mắm, thêm chút gừng.',
  '');
D('canh-su-hao', 'Canh su hào nấu thịt', 'canh', 'v', 'heo', 'ld', 25,
  'suhao 120, carot 30, thitbam 30, hanhla 3, nuocmam 5',
  'Su hào, cà rốt gọt vỏ, thái miếng hoặc sợi.|Xào thịt băm cho săn.|Đổ nước, đun sôi, cho su hào cà rốt vào.|Nấu 10 phút đến khi củ mềm.|Nêm vừa ăn, rắc hành ngò.',
  '');
D('canh-ga-nam', 'Canh gà nấu nấm', 'canh', 'v', 'ga', 'ld', 30,
  'ga 60, nam 60, gung 3, hanhla 3, nuocmam 5',
  'Gà chặt miếng nhỏ, chần sơ.|Đun nước với gừng, cho gà vào nấu 15 phút.|Thêm nấm, nấu tiếp 5 phút.|Nêm nước mắm.|Rắc hành lá.',
  '');

/* ================= CANH / SÚP – TÂY ================= */
D('sup-kem-bi-do', 'Súp kem bí đỏ', 'canh', 't', 'chay', 'ld', 30,
  'bido 180, hanhtay 20, kem 20, butter 5, sua 30',
  'Bí đỏ gọt vỏ, cắt miếng; hành tây thái nhỏ.|Xào hành tây với bơ đến khi trong.|Cho bí đỏ và nước xâm xấp, nấu 15 phút đến khi mềm.|Xay nhuyễn, cho lại vào nồi cùng sữa, kem, nêm muối tiêu.|Đun sôi nhẹ, rưới chút kem lên mặt.',
  '');
D('sup-rau-cu-nga', 'Súp rau củ kiểu Nga', 'canh', 't', 'bo', 'ld', 90,
  'bobap 50, bapcai 60, carot 30, khoaitay 50, cachua 40, hanhtay 20, sotca 5, nuocmam 4',
  'Bắp bò cắt khối, hầm với nước 45 phút cho mềm.|Xào cà chua và cà chua cô đặc thành sốt.|Cho khoai tây, cà rốt, hành tây vào nồi bò nấu 15 phút.|Thêm bắp cải thái sợi và sốt cà chua, nấu thêm 10 phút.|Nêm muối, tiêu, chút nước mắm.',
  'Còn gọi là xúp Nga, rất phổ biến ở miền Bắc.');
D('sup-ga-ngo', 'Súp gà ngô', 'canh', 't', 'ga', 'ld', 30,
  'ucga 40, ngo 50, trung 0.3, botnang 6, nam 15, hanhla 2',
  'Luộc ức gà, xé sợi, giữ nước luộc.|Đun nước luộc gà, cho ngô và nấm vào nấu 10 phút.|Cho gà xé vào, nêm muối, hạt nêm.|Hòa bột năng với nước, đổ từ từ cho sánh.|Rót trứng đánh tan thành vân, rắc hành, tiêu.',
  '');
D('sup-kem-nam', 'Súp kem nấm', 'canh', 't', 'chay', 'ld', 30,
  'nam 100, kem 25, butter 6, hanhtay 20, botmi 6, sua 50',
  'Nấm thái lát, hành tây băm.|Xào hành tây với bơ, thêm nấm xào mềm.|Rắc bột mì đảo đều 1 phút.|Đổ sữa và nước từ từ, khuấy cho không vón, nấu 10 phút.|Xay một nửa cho sánh, thêm kem, nêm muối tiêu.',
  '');

/* ================= RAU – VIỆT ================= */
D('rau-muong-xao-toi', 'Rau muống xào tỏi', 'rau', 'v', 'chay', 'ld', 10,
  'raumuong 200, toi 6, dau 6, nuocmam 3',
  'Rau muống nhặt, rửa, để ráo.|Chần rau 30 giây trong nước sôi có muối, xả nước lạnh (giúp rau xanh).|Phi tỏi thơm với dầu.|Cho rau vào đảo lửa lớn 1–2 phút.|Nêm nước mắm, tắt bếp.',
  '');
D('rau-cu-luoc', 'Rau củ luộc chấm nước mắm', 'rau', 'v', 'chay', 'ld', 15,
  'susu 60, carot 40, bapcai 60, daucove 40, nuocmam 6, chanh 0.1, ot 1',
  'Rau củ rửa, cắt miếng vừa.|Đun sôi nước với chút muối.|Luộc cà rốt trước 3 phút, rồi su su, đậu, bắp cải thêm 3 phút.|Vớt ra để ráo.|Chấm nước mắm chanh ớt hoặc kho quẹt.',
  '');
D('cai-chip-dau-hao', 'Cải chíp xào dầu hào', 'rau', 'v', 'chay', 'ld', 10,
  'caichip 200, toi 4, dauhao 8, dau 4, botnang 1',
  'Cải chíp bổ đôi, rửa sạch.|Chần cải 30 giây, vớt ra đĩa.|Phi tỏi, cho dầu hào và 2 thìa nước, bột năng đun sánh.|Rưới sốt lên cải.|Ăn ngay khi còn nóng.',
  '');
D('bap-cai-xao-ca-chua', 'Bắp cải xào cà chua', 'rau', 'v', 'chay', 'ld', 15,
  'bapcai 180, cachua 50, hanhla 3, nuocmam 4, dau 6',
  'Bắp cải thái miếng vừa, cà chua cắt múi.|Phi hành, xào cà chua cho ra màu.|Cho bắp cải vào đảo lửa lớn.|Thêm chút nước, đảo 3–4 phút đến khi cải vừa chín.|Nêm nước mắm.',
  '');
D('dau-cove-xao-toi', 'Đậu cô ve xào tỏi', 'rau', 'v', 'chay', 'ld', 15,
  'daucove 180, toi 5, dau 6, nuocmam 3',
  'Đậu tước xơ, cắt khúc.|Chần đậu 2 phút, xả nước lạnh.|Phi tỏi, cho đậu vào đảo.|Thêm chút nước, đảo 3 phút.|Nêm nước mắm.',
  'Có thể xào cùng ít thịt bò thành món mặn.');
D('gia-xao-he', 'Giá đỗ xào hẹ', 'rau', 'v', 'chay', 'ld', 10,
  'gia 180, he 20, dau 6, nuocmam 3',
  'Giá nhặt rễ, rửa, để ráo; hẹ cắt khúc.|Đun dầu thật nóng.|Cho giá vào đảo nhanh lửa lớn 1 phút.|Thêm hẹ, nêm nước mắm.|Tắt bếp ngay để giá giòn.',
  '');
D('su-su-xao-toi', 'Su su xào tỏi', 'rau', 'v', 'chay', 'ld', 15,
  'susu 200, toi 4, dau 5, nuocmam 3',
  'Su su gọt vỏ, thái sợi hoặc miếng.|Phi tỏi với dầu.|Cho su su vào xào lửa lớn.|Thêm chút nước, đảo 3 phút đến khi trong.|Nêm vừa ăn.',
  '');
D('muop-dang-xao-trung', 'Mướp đắng xào trứng', 'rau', 'v', 'trung', 'ld', 15,
  'muopdang 150, trung 1, dau 6, nuocmam 3',
  'Mướp đắng bỏ ruột, thái mỏng, ngâm nước muối 10 phút.|Xào mướp đắng lửa lớn 2 phút.|Đổ trứng đánh tan vào.|Đảo nhẹ đến khi trứng chín bám vào mướp đắng.|Nêm nước mắm.',
  '');
D('nom-dua-chuot', 'Nộm dưa chuột cà rốt', 'rau', 'v', 'chay', 'ld', 20,
  'duachuot 120, carot 40, hanhtay 20, lac 10, rauthom 5, nuocmam 6, duong 5, giam 5, toi 2, ot 1',
  'Dưa chuột, cà rốt thái sợi; hành tây thái mỏng ngâm nước đá.|Bóp cà rốt với chút muối, vắt ráo.|Pha nước trộn: nước mắm, đường, giấm, tỏi ớt băm.|Trộn rau củ với nước trộn, để 10 phút.|Rắc lạc rang giã dập và rau thơm.',
  '', 'cay');
D('ca-tim-nuong-mo-hanh', 'Cà tím nướng mỡ hành', 'rau', 'v', 'chay', 'ld', 25,
  'catim 200, hanhla 10, dau 7, nuocmam 5, toi 2, duong 2, ot 1',
  'Nướng cà tím trên bếp hoặc lò 15 phút đến khi mềm, vỏ cháy.|Bóc vỏ, xé dọc thành sợi.|Phi hành lá với dầu thành mỡ hành.|Rưới mỡ hành lên cà tím.|Rưới nước mắm tỏi ớt pha đường.',
  '');
D('sup-lo-xao-toi', 'Súp lơ xanh xào tỏi', 'rau', 'v', 'chay', 'ld', 15,
  'suplo 180, carot 30, toi 4, dauhao 6, dau 5',
  'Súp lơ cắt bông nhỏ, ngâm nước muối 10 phút; cà rốt thái lát.|Chần súp lơ và cà rốt 1 phút.|Phi tỏi với dầu.|Cho rau vào xào nhanh 2 phút với dầu hào.|Nêm lại, tắt bếp.',
  '');
D('rau-lang-xao-toi', 'Rau lang xào tỏi', 'rau', 'v', 'chay', 'ld', 10,
  'raulang 200, toi 6, dau 6, nuocmam 3',
  'Rau lang nhặt ngọn non, rửa sạch.|Chần nhanh, xả nước lạnh.|Phi tỏi thơm.|Xào rau lửa lớn 1–2 phút.|Nêm nước mắm.',
  '');
D('bi-xanh-xao-toi', 'Bí xanh xào tỏi', 'rau', 'v', 'chay', 'ld', 15,
  'bixanh 200, toi 4, dau 5, hanhla 3, nuocmam 3',
  'Bí xanh gọt vỏ, thái lát mỏng.|Phi tỏi với dầu.|Cho bí vào xào lửa vừa 4–5 phút.|Nêm nước mắm.|Rắc hành lá.',
  '');
D('nom-su-hao', 'Nộm su hào cà rốt', 'rau', 'v', 'chay', 'ld', 25,
  'suhao 150, carot 40, lac 10, rauthom 5, nuocmam 6, duong 6, giam 6, toi 2, ot 1',
  'Su hào, cà rốt thái sợi, bóp với chút muối, vắt ráo.|Pha nước trộn chua ngọt với tỏi ớt.|Trộn đều su hào cà rốt với nước trộn.|Để 15 phút cho ngấm.|Rắc lạc và rau thơm.',
  '', 'cay');

/* ================= RAU – TÂY ================= */
D('salad-dau-giam', 'Salad trộn dầu giấm', 'rau', 't', 'chay', 'ld', 15,
  'xalach 100, cachua 50, duachuot 50, hanhtay 15, trung 0.5, dau 6, giam 8, duong 4',
  'Xà lách rửa, ngâm nước muối loãng, để thật ráo.|Cà chua, dưa chuột, hành tây thái lát; trứng luộc cắt múi.|Pha sốt: dầu ăn (hoặc dầu ô liu), giấm, đường, muối, tiêu.|Trộn rau với sốt ngay trước khi ăn.|Xếp trứng lên trên.',
  '');
D('salad-nga', 'Salad Nga (salad khoai tây)', 'rau', 't', 'heo', 'ld', 35,
  'khoaitay 100, carot 30, dauhalan 20, duachuot 30, trung 0.5, mayonnaise 20, jambon 20',
  'Khoai tây, cà rốt luộc chín, cắt hạt lựu; đậu Hà Lan luộc.|Trứng luộc, dưa chuột, jambon cắt hạt lựu.|Trộn tất cả với mayonnaise.|Nêm chút muối tiêu.|Để tủ lạnh 30 phút trước khi ăn.',
  '');
D('khoai-tay-nghien', 'Khoai tây nghiền', 'rau', 't', 'chay', 'ld', 25,
  'khoaitay 180, butter 8, sua 40, tieu 0.3',
  'Khoai tây gọt vỏ, cắt miếng, luộc 15 phút đến khi mềm.|Chắt nước, nghiền nhuyễn khi còn nóng.|Thêm bơ, sữa ấm, khuấy mịn.|Nêm muối tiêu.|Ăn kèm bít tết, gà nướng hoặc thịt sốt.',
  '');
D('rau-cu-xao-bo', 'Rau củ xào bơ tỏi', 'rau', 't', 'chay', 'ld', 15,
  'suplo 100, carot 40, ngo 30, daucove 40, butter 8, toi 4',
  'Rau củ cắt miếng vừa, chần sơ 1 phút.|Đun chảy bơ, phi tỏi thơm.|Cho rau củ vào xào lửa lớn 2–3 phút.|Nêm muối tiêu.|Dùng làm món kèm cho các món Tây.',
  '');
D('khoai-tay-chien', 'Khoai tây chiên', 'rau', 't', 'chay', 'ld', 25,
  'khoaitay 150, dau 6, tuongca 10',
  'Khoai tây cắt thanh, ngâm nước muối 15 phút, thấm thật khô.|Chiên lần 1 ở lửa vừa 5 phút, vớt ra.|Tăng lửa, chiên lần 2 đến khi vàng giòn.|Rắc muối.|Chấm tương cà.',
  'Nồi chiên không dầu: 200°C 15–18 phút, ít béo hơn nhiều.');

/* ================= MÓN MỘT / ĂN SÁNG – VIỆT ================= */
D('pho-bo', 'Phở bò', 'mot', 'v', 'bo', 'bld', 180,
  'banhpho 200, bo 70, xuongbo 150, hanhtay 20, gung 5, quehoi 2, hanhla 5, rauthom 5, nuocmam 8, duong 2, chanh 0.15, ot 1',
  'Xương bò chần sôi 5 phút, rửa sạch.|Nướng gừng, hành tây, quế hồi thảo quả cho thơm.|Ninh xương với gia vị nướng lửa nhỏ 2,5–3 tiếng, hớt bọt thường xuyên; nêm nước mắm, đường.|Thịt bò thái mỏng; trụng bánh phở qua nước sôi cho vào bát.|Xếp thịt bò, chan nước dùng thật sôi, thêm hành, rau thơm, chanh ớt.',
  'Ninh nước dùng từ tối hôm trước, sáng chỉ cần trụng bánh và thịt.', 'cay');
D('bun-bo-hue', 'Bún bò Huế', 'mot', 'v', 'bo heo', 'ld', 150,
  'bun 200, bobap 60, xuongheo 100, giolua 30, sa 20, mamruoc 5, ot 3, rauthom 10, hanhtay 15, nuocmam 8, duong 3, dau 5',
  'Xương lợn và bắp bò chần sạch, ninh cùng sả đập dập 1,5 tiếng.|Vớt bắp bò khi mềm, thái lát.|Mắm ruốc hòa nước, lọc lấy nước trong cho vào nồi.|Phi sả băm và ớt với dầu làm sa tế, cho một phần vào nồi; nêm nước mắm, đường.|Trụng bún, xếp bò, chả, chan nước dùng, ăn kèm rau sống.',
  '', 'cay');
D('bun-rieu', 'Bún riêu cua', 'mot', 'v', 'hs dau', 'bld', 60,
  'bun 200, cua 80, trung 0.5, cachua 80, dauphu 50, mamtom 3, hanhla 5, rauthom 10, nuocmam 6, dau 5',
  'Cua xay lọc lấy nước, cho trứng vào khuấy đều, đun lửa vừa đến khi riêu nổi.|Cà chua xào với dầu; đậu phụ rán vàng cắt miếng.|Cho cà chua, đậu vào nồi riêu, nêm nước mắm.|Trụng bún, cho vào bát, múc riêu và nước dùng.|Ăn kèm rau sống, mắm tôm, chanh ớt.',
  '');
D('bun-cha', 'Bún chả', 'mot', 'v', 'heo', 'ld', 60,
  'bun 180, thitbam 70, bachi 60, hanhkho 5, nuocmam 15, duong 12, giam 10, toi 3, ot 2, rauthom 20, carot 15, dau 3',
  'Thịt băm và ba chỉ thái mỏng ướp nước mắm, đường, hành khô băm, chút dầu 30 phút.|Viên thịt băm thành viên dẹt.|Nướng than hoa hoặc lò 220°C 15 phút, lật một lần.|Pha nước chấm: nước, nước mắm, đường, giấm, thêm cà rốt thái lát, tỏi ớt.|Cho chả vào bát nước chấm, ăn với bún và rau sống.',
  '', 'cay');
D('banh-mi-op-la', 'Bánh mì trứng ốp la pa tê', 'mot', 'v', 'trung', 'b', 10,
  'banhmi 80, trung 2, pate 20, duachuot 30, rauthom 3, nuoctuong 3, dau 6',
  'Bánh mì nướng lại cho giòn.|Ốp la trứng với ít dầu, lòng đỏ còn hơi mềm.|Xẻ bánh, phết pa tê.|Kẹp trứng, dưa chuột, rau mùi.|Rưới vài giọt nước tương.',
  '');
D('xoi-xeo', 'Xôi xéo', 'mot', 'v', 'chay', 'b', 60,
  'nep 100, dauxanh 25, hanhkho 10, dau 10, nghe 1',
  'Ngâm nếp với chút nghệ 6 tiếng hoặc qua đêm; đậu xanh ngâm 2 tiếng.|Đồ xôi 30 phút, giữa chừng xới và rưới chút nước.|Hấp đậu xanh chín, giã nhuyễn, nắm chặt rồi thái mỏng.|Phi hành khô với dầu đến khi vàng giòn.|Xới xôi ra, phủ đậu xanh, rưới mỡ hành.',
  'Ngâm nếp từ tối hôm trước.');
D('chao-ga', 'Cháo gà', 'mot', 'v', 'ga', 'bld', 60,
  'gao 40, ga 80, gung 5, hanhla 5, rauthom 3, hanhkho 3, nuocmam 5, tieu 0.5',
  'Luộc gà với gừng, vớt ra, xé thịt; giữ nước luộc.|Gạo vo, rang sơ cho thơm.|Nấu gạo với nước luộc gà lửa nhỏ 40 phút, khuấy thường xuyên.|Nêm nước mắm.|Múc cháo, cho gà xé, hành, rau răm, tiêu.',
  'Món nhẹ cho người ốm hoặc buổi sáng se lạnh.');
D('bun-thit-nuong', 'Bún thịt nướng', 'mot', 'v', 'heo', 'ld', 60,
  'bun 180, thitnac 80, bachi 40, sa 5, hanhkho 5, duong 8, nuocmam 15, xalach 30, duachuot 30, rauthom 10, lac 8, giam 6, toi 2, ot 1',
  'Thịt thái mỏng ướp sả, hành, nước mắm, đường 1 tiếng.|Nướng than hoặc lò 220°C 15 phút.|Pha nước mắm chua ngọt.|Xếp rau sống, dưa chuột, bún, thịt nướng.|Rắc lạc rang, chan nước mắm.',
  '', 'cay');
D('mi-xao-bo', 'Mì xào bò rau cải', 'mot', 'v', 'bo', 'bld', 25,
  'misoi 90, bo 70, caichip 80, carot 20, toi 4, dauhao 8, dau 10',
  'Luộc mì vừa chín tới, xả nước lạnh, để ráo.|Bò thái mỏng ướp dầu hào, tỏi.|Xào bò lửa lớn, trút ra.|Xào cải, cà rốt; cho mì vào đảo với dầu hào.|Cho bò vào đảo đều, nêm lại.',
  '');
D('com-tam-suon', 'Cơm tấm sườn nướng', 'mot', 'v', 'heo', 'bld', 45,
  'gao 90, suon 130, trung 1, duachuot 30, cachua 20, nuocmam 15, duong 10, sa 5, matong 5, toi 3, dau 5, hanhla 5',
  'Sườn cốt lết dần mỏng, ướp sả, tỏi, nước mắm, đường, mật ong 1 tiếng.|Nấu cơm tấm (hoặc gạo thường).|Nướng sườn 220°C 15–20 phút hoặc áp chảo.|Ốp la trứng; làm mỡ hành; pha nước mắm chua ngọt.|Bày cơm, sườn, trứng, dưa chuột, cà chua, rưới mỡ hành.',
  '');
D('hu-tieu', 'Hủ tiếu Nam Vang', 'mot', 'v', 'heo hs', 'bld', 90,
  'hutieu 90, tom 40, thitnac 50, xuongheo 100, gia 30, hanhla 5, rauthom 5, toi 3, duong 3, nuocmam 6',
  'Ninh xương lợn 1,5 tiếng, nêm nước mắm, đường (có thể thêm củ cải).|Luộc thịt nạc, thái mỏng; luộc tôm, bóc vỏ.|Phi tỏi vàng làm tỏi phi.|Trụng hủ tiếu và giá, cho vào bát.|Xếp thịt, tôm, chan nước dùng, rắc tỏi phi, hành.',
  '');
D('mien-ga', 'Miến gà', 'mot', 'v', 'ga', 'bld', 50,
  'mien 60, ga 90, nam 10, hanhla 5, rauthom 5, hanhkho 3, nuocmam 6',
  'Luộc gà, xé thịt; giữ nước luộc làm nước dùng.|Phi hành khô, cho nấm hương vào nồi nước dùng.|Nêm nước mắm.|Ngâm miến mềm, trụng nhanh.|Cho miến, gà vào bát, chan nước dùng, rắc hành rau.',
  '');
D('bo-kho', 'Bò kho bánh mì', 'mot', 'v', 'bo', 'bld', 120,
  'bobap 130, carot 60, sa 10, quehoi 1, hanhkho 5, toi 3, duong 4, nuocmam 8, botnang 3, banhmi 80, dau 5',
  'Bắp bò cắt khối, ướp sả, tỏi, hành, nước mắm, gia vị bò kho 1 tiếng.|Xào bò với dầu cho săn.|Đổ nước dừa hoặc nước ngập, thêm quế hồi, hầm 1,5 tiếng.|Cho cà rốt vào nấu 15 phút; hòa bột năng cho sánh.|Ăn với bánh mì hoặc bún, rau húng quế.',
  '');
D('pho-ga', 'Phở gà', 'mot', 'v', 'ga', 'bld', 90,
  'banhpho 200, ga 90, hanhtay 15, gung 5, quehoi 1, hanhla 5, rauthom 5, nuocmam 8, chanh 0.15',
  'Gà làm sạch, luộc với gừng, hành nướng 30 phút.|Vớt gà, xé thịt; cho quế hồi rang thơm vào nồi, ninh tiếp xương 1 tiếng.|Nêm nước mắm.|Trụng bánh phở, cho vào bát.|Xếp thịt gà, chan nước dùng, thêm hành, lá chanh.',
  '');
D('com-rang-duong-chau', 'Cơm rang dương châu', 'mot', 'v', 'trung hs', 'bld', 20,
  'gao 80, trung 1, lapxuong 30, tom 30, dauhalan 20, carot 20, ngo 20, hanhla 5, dau 10, nuocmam 4',
  'Dùng cơm nguội để hạt rời (nấu từ hôm trước).|Lạp xưởng, tôm, cà rốt cắt hạt lựu.|Xào tôm, lạp xưởng, rau củ, trút ra.|Phi hành, cho cơm vào đảo lửa lớn; đổ trứng vào đảo đều.|Cho nhân vào, nêm nước mắm, rắc hành.',
  '');
D('nui-suon', 'Nui nấu sườn rau củ', 'mot', 'v', 'heo', 'bld', 50,
  'nui 80, suon 80, carot 30, khoaitay 30, hanhla 3, nuocmam 6',
  'Sườn chần sạch, hầm 30 phút làm nước dùng.|Cho cà rốt, khoai tây vào nấu 10 phút.|Luộc nui riêng cho chín, để ráo.|Nêm nước dùng vừa ăn.|Cho nui vào bát, chan nước dùng, sườn, rắc hành.',
  'Trẻ con rất thích, nấu nhanh buổi sáng.');
D('mi-quang', 'Mì Quảng gà', 'mot', 'v', 'ga hs', 'ld', 60,
  'miquang 200, ga 80, tom 30, lac 10, nghe 1, hanhkho 5, rauthom 15, nuocmam 8, dau 5',
  'Gà chặt miếng ướp nghệ, hành, nước mắm 20 phút.|Phi hành, xào gà và tôm cho săn, thêm nước xâm xấp.|Nấu 20 phút thành nước nhân đậm đà.|Cho mì vào bát, chan ít nước nhân (không nhiều như phở).|Rắc lạc rang, ăn kèm rau sống, bánh tráng.',
  '');
D('chao-thit-bam', 'Cháo thịt bằm rau củ', 'mot', 'v', 'heo', 'b', 40,
  'gao 40, thitbam 60, carot 20, hanhla 4, nuocmam 4',
  'Gạo vo, nấu với nước tỉ lệ 1:8 lửa nhỏ 30 phút.|Thịt băm ướp chút nước mắm.|Cà rốt thái hạt lựu.|Cho thịt (đánh tơi bằng chút nước) và cà rốt vào nồi cháo, nấu 10 phút.|Nêm lại, rắc hành, tiêu.',
  '');
D('banh-mi-cha', 'Bánh mì kẹp chả lụa', 'mot', 'v', 'heo', 'b', 5,
  'banhmi 80, giolua 50, pate 15, duachuot 30, carot 10, rauthom 3, nuoctuong 3',
  'Nướng lại bánh mì cho giòn.|Chả lụa thái lát.|Phết pa tê vào bánh.|Kẹp chả, dưa chuột, đồ chua cà rốt, rau mùi.|Rưới nước tương.',
  '');
D('bun-bo-xao', 'Bún bò xào Nam Bộ', 'mot', 'v', 'bo', 'ld', 30,
  'bun 180, bo 80, hanhtay 20, sa 5, gia 30, xalach 20, rauthom 10, lac 10, hanhkho 5, nuocmam 12, duong 8, giam 6, dau 8',
  'Bò thái mỏng ướp sả, tỏi, nước mắm 15 phút.|Xào bò với hành tây lửa lớn.|Pha nước mắm chua ngọt.|Cho bún vào tô, xếp rau sống, giá, bò xào lên trên.|Rắc lạc, hành phi, chan nước mắm.',
  '');

/* ================= MÓN MỘT – TÂY ================= */
D('mi-y-bo-bam', 'Mì Ý sốt bò bằm', 'mot', 't', 'bo', 'bld', 40,
  'miy 90, bobam 80, cachua 80, sotca 15, hanhtay 20, toi 4, phomai 10, dau 6, duong 2',
  'Luộc mì Ý trong nước sôi có muối 9–10 phút, để ráo.|Phi hành tây, tỏi; cho bò băm xào săn.|Thêm cà chua băm, cà chua cô đặc, đường, nấu lửa nhỏ 20 phút.|Nêm muối tiêu, có thể thêm lá húng tây.|Chan sốt lên mì, rắc phô mai.',
  'Sốt nấu một lần, chia hộp để tủ đông dùng 2–3 bữa.');
D('sandwich-trung-jambon', 'Sandwich trứng jambon phô mai', 'mot', 't', 'trung heo', 'b', 10,
  'banhsandwich 80, trung 1, jambon 30, phomai 15, xalach 15, cachua 20, mayonnaise 8, butter 5',
  'Nướng bánh sandwich với chút bơ.|Ốp la hoặc chiên trứng chín.|Phết mayonnaise lên bánh.|Xếp xà lách, cà chua, jambon, phô mai, trứng.|Kẹp lại, cắt chéo.',
  '');
D('yen-mach-chuoi', 'Yến mạch sữa chuối', 'mot', 't', 'chay', 'b', 10,
  'yenmach 50, sua 150, chuoi 80, matong 8, lac 10',
  'Cho yến mạch và sữa vào nồi.|Nấu lửa nhỏ 3–5 phút, khuấy đều đến khi sánh.|Cho ra bát.|Xếp chuối thái lát, rưới mật ong.|Rắc lạc hoặc hạt điều.',
  'Có thể ngâm yến mạch với sữa qua đêm (overnight oats), sáng ăn lạnh.');
D('pancake-chuoi', 'Pancake chuối mật ong', 'mot', 't', 'trung', 'b', 25,
  'botmi 60, trung 0.5, sua 70, chuoi 60, matong 12, butter 6, duong 6',
  'Trộn bột mì, đường, chút bột nở và muối.|Thêm sữa, trứng, bơ chảy, khuấy vừa đều (còn ít lợn cợn cũng được).|Đổ từng muôi bột vào chảo chống dính lửa nhỏ.|Khi mặt nổi bọt thì lật, chín thêm 1 phút.|Xếp chuối, rưới mật ong.',
  '');
D('bua-sang-kieu-au', 'Bữa sáng kiểu Âu (trứng, xúc xích, bánh mì nướng)', 'mot', 't', 'trung heo', 'b', 15,
  'banhsandwich 60, trung 2, xucxich 50, cachua 40, dau 6, butter 5',
  'Nướng bánh mì, phết bơ.|Chiên xúc xích với chút dầu đến khi vàng.|Ốp la trứng.|Áp chảo cà chua bổ đôi.|Bày ra đĩa, ăn nóng.',
  '');
D('nui-xao-bo', 'Nui xào bò', 'mot', 't', 'bo', 'bld', 25,
  'nui 80, bo 80, hanhtay 30, cachua 40, otchuong 20, tuongca 10, toi 3, dau 8, dauhao 5',
  'Luộc nui chín tới, xả nước lạnh, để ráo.|Bò thái mỏng ướp dầu hào, tỏi.|Xào bò lửa lớn, trút ra.|Xào cà chua, hành tây, ớt chuông, thêm tương cà.|Cho nui và bò vào đảo đều, nêm lại.',
  '');
D('mi-y-carbonara', 'Mì Ý sốt kem thịt xông khói', 'mot', 't', 'heo', 'ld', 25,
  'miy 90, bacon 40, trung 0.5, kem 40, phomai 15, toi 3, tieu 0.5, butter 5',
  'Luộc mì Ý, giữ lại một chén nước luộc.|Áp chảo thịt xông khói cắt nhỏ đến khi giòn; phi tỏi với bơ.|Trộn trứng, kem, phô mai bào.|Tắt bếp, cho mì vào chảo, đổ hỗn hợp trứng kem, đảo nhanh, thêm nước luộc mì cho mượt.|Rắc tiêu đen và phô mai.',
  'Tắt bếp trước khi cho trứng để sốt không bị vón.');
D('hamburger-bo', 'Hamburger bò tự làm', 'mot', 't', 'bo', 'ld', 30,
  'banhburger 70, bobam 110, phomai 15, xalach 15, cachua 25, hanhtay 15, tuongca 10, mayonnaise 8, dau 5',
  'Bò xay nêm muối tiêu, nặn thành miếng tròn dẹt dày 1,5 cm.|Áp chảo nóng 3–4 phút mỗi mặt; đặt phô mai lên khi gần chín.|Nướng vỏ bánh.|Phết sốt, xếp xà lách, cà chua, hành tây, thịt.|Ăn kèm khoai tây chiên hoặc salad.',
  '');
D('salad-uc-ga', 'Salad ức gà', 'mot', 't', 'ga', 'ld', 20,
  'ucga 120, xalach 80, cachua 50, duachuot 50, ngo 30, trung 0.5, dau 8, giam 6, matong 5',
  'Ức gà ướp muối tiêu, áp chảo 5 phút mỗi mặt, nghỉ 5 phút rồi thái lát.|Rau rửa sạch, để ráo; cà chua, dưa chuột cắt miếng.|Pha sốt: dầu, giấm, mật ong, muối tiêu.|Trộn rau với sốt.|Xếp gà, trứng luộc, ngô lên trên.',
  'Bữa nhẹ cho người đang giảm cân.');
D('sua-chua-granola', 'Sữa chua granola trái cây', 'mot', 't', 'chay', 'b', 5,
  'suachua 150, granola 40, chuoi 50, traicay 60',
  'Cho sữa chua ra bát.|Rắc granola.|Thái chuối và trái cây.|Xếp lên trên.|Ăn ngay để granola còn giòn.',
  '');
D('banh-mi-chao', 'Bánh mì chảo', 'mot', 't', 'trung heo', 'b', 20,
  'banhmi 80, trung 1, pate 25, xucxich 40, hanhtay 20, cachua 20, butter 5, tuongca 10, dau 5',
  'Đun chảo gang nhỏ với bơ.|Cho pa tê, xúc xích, hành tây, cà chua vào xào.|Đập trứng vào giữa chảo, để lòng đỏ lòng đào.|Rưới tương cà.|Ăn kèm bánh mì nóng.',
  'Món Sài Gòn mang phong cách bữa sáng kiểu Pháp.');

/* ================= TRÁNG MIỆNG / KÈM ================= */
D('trai-cay', 'Trái cây theo mùa', 'trang', 'v', 'chay', 'bld', 5,
  'traicay 150',
  'Chọn 1–2 loại trái cây theo mùa (cam, ổi, dưa hấu, xoài, thanh long…).|Rửa sạch, gọt vỏ.|Cắt miếng vừa ăn.|Bày đĩa.|Ăn sau bữa 30 phút để dễ tiêu.',
  '');
D('sua-chua', 'Sữa chua', 'trang', 'v', 'chay', 'bld', 1,
  'suachua 100',
  'Lấy sữa chua từ tủ lạnh.|Có thể thêm trái cây thái nhỏ.|Ăn sau bữa.|—|—', '');
D('caramen', 'Bánh flan (caramen)', 'trang', 't', 'trung', 'ld', 60,
  'trung 0.7, sua 80, duong 12, suadac 10',
  'Thắng đường thành caramen màu cánh gián, đổ vào đáy khuôn.|Đun ấm sữa với sữa đặc.|Đánh nhẹ trứng, rót sữa vào, lọc qua rây.|Rót vào khuôn, hấp lửa nhỏ 20–25 phút (hé nắp nồi).|Để nguội, cho tủ lạnh 2 tiếng.',
  'Làm một mẻ ăn 2–3 ngày.');
D('che-dau-xanh', 'Chè đậu xanh nước cốt dừa', 'trang', 'v', 'chay', 'ld', 45,
  'dauxanh 30, duong 15, cotdua 20, botnang 3',
  'Đậu xanh ngâm 2 tiếng, nấu với nước đến khi nở mềm.|Thêm đường, khuấy tan.|Hòa bột năng với nước, cho vào cho sánh.|Đun nước cốt dừa với chút muối, đường.|Múc chè, rưới nước cốt dừa.',
  '');
D('sua-tuoi', 'Sữa tươi', 'trang', 't', 'chay', 'b', 1,
  'sua 200',
  'Rót một cốc sữa tươi.|Trẻ em có thể hâm ấm.|—|—|—', '');


/* ================= MÓN LUỘC / HẤP ================= */
D('bo-luoc', 'Bắp bò luộc chấm mắm gừng', 'man', 'v', 'bo', 'ld', 60,
  'bobap 130, gung 8, sa 5, nuocmam 10, duong 4, chanh 0.1, ot 1',
  'Bắp bò rửa sạch, chần sôi 3 phút, rửa lại cho hết bọt.|Cho bắp bò vào nồi nước ngập cùng gừng đập dập, sả và chút muối.|Đun sôi rồi hạ lửa nhỏ luộc 40–45 phút; xiên đũa thấy không còn nước đỏ là chín.|Vớt ra ngâm nước đá 5 phút cho thịt giòn, để nguội rồi thái mỏng ngang thớ.|Giã gừng ớt với đường, thêm nước mắm và chanh làm nước chấm.',
  'Luộc cả khối, để nguội mới thái thì miếng bò không bị vụn.', 'cay');
D('tom-hap-nuoc-dua', 'Tôm hấp nước dừa', 'man', 'v', 'hs', 'ld', 20,
  'tom 150, nuocdua 80, sa 10, gung 3, chanh 0.25, tieu 0.5',
  'Tôm cắt râu, bỏ chỉ lưng, rửa sạch.|Sả đập dập cắt khúc, gừng thái lát, lót dưới nồi.|Xếp tôm lên trên, đổ nước dừa vào.|Đậy nắp, hấp lửa lớn 5–6 phút đến khi tôm đỏ đều.|Chấm muối tiêu chanh.',
  'Không hấp quá lâu để thịt tôm không bị khô.');
D('muc-hap-gung', 'Mực hấp gừng hành', 'man', 'v', 'hs', 'ld', 20,
  'muc 150, gung 10, hanhla 10, sa 5, nuocmam 8, duong 3, chanh 0.1, ot 1',
  'Mực làm sạch, bỏ túi mực, rửa với nước gừng để khử tanh.|Khứa nhẹ thân mực, nhét gừng thái sợi và sả vào trong.|Hấp cách thủy 7–8 phút đến khi mực vừa chín.|Rải hành lá cắt khúc lên, hấp thêm 1 phút.|Cắt khoanh, chấm nước mắm gừng chanh ớt.',
  'Mực hấp vừa chín thì mềm ngọt; để lâu sẽ dai.', 'cay');
D('ca-hap-xi-dau', 'Cá hấp xì dầu', 'man', 'v', 'ca', 'ld', 30,
  'cadieuhong 200, gung 10, hanhla 10, nam 20, nuoctuong 12, duong 2, dau 5',
  'Cá làm sạch, khứa 3 đường mỗi bên, xát muối và gừng, rửa lại.|Đặt cá lên đĩa, rải gừng thái sợi và nấm lên trên.|Hấp cách thủy 12–15 phút (cá khoảng 600 g).|Trộn nước tương với đường và 2 thìa nước, rưới lên cá.|Phi nóng dầu, rưới lên hành lá thái sợi đặt trên mình cá.',
  'Món ít dầu mỡ, hợp người già và trẻ nhỏ.');
D('trung-luoc-dam-mam', 'Trứng luộc dầm nước mắm', 'man', 'v', 'trung', 'ld', 15,
  'trung 2, nuocmam 8, toi 2, ot 1, chanh 0.1',
  'Cho trứng vào nồi nước lạnh, đun sôi rồi luộc thêm 8–9 phút.|Ngâm trứng vào nước lạnh, bóc vỏ.|Pha nước mắm với tỏi ớt băm, vắt chút chanh.|Dầm trứng vào bát nước mắm.|Ăn kèm rau muống luộc là đúng kiểu bữa cơm miền Bắc.',
  '');
D('ga-xe-phay', 'Gà luộc xé phay', 'man', 'v', 'ga', 'ld', 40,
  'ucga 130, hanhtay 40, rauthom 10, chanh 0.25, nuocmam 8, duong 4, tieu 0.5, ot 1',
  'Luộc ức gà (hoặc đùi gà) với gừng và chút muối 15–20 phút đến khi chín.|Để nguội, xé gà thành sợi.|Hành tây thái mỏng, ngâm nước đá cho bớt hăng; rau răm nhặt lá.|Trộn gà với hành tây, rau răm, nước mắm, đường, chanh, tiêu.|Để 10 phút cho ngấm rồi ăn.',
  'Ít dầu mỡ, nhiều đạm; hợp bữa tối nhẹ.', 'cay');
D('dau-phu-hap', 'Đậu phụ hấp nấm hành', 'man', 'v', 'dau chay', 'ld', 20,
  'dauphu 200, nam 40, hanhla 8, nuoctuong 10, dau 4',
  'Đậu phụ cắt miếng dày, xếp ra đĩa sâu lòng.|Nấm thái nhỏ, rải lên mặt đậu.|Hấp cách thủy 10 phút.|Rưới nước tương lên.|Phi hành lá với chút dầu, rưới lên trên.',
  'Món chay nhẹ, gần như không dầu mỡ.');
D('rau-muong-luoc', 'Rau muống luộc', 'rau', 'v', 'chay', 'ld', 10,
  'raumuong 220, chanh 0.1, nuocmam 5, toi 2, ot 1',
  'Rau muống nhặt, rửa sạch.|Đun sôi nhiều nước với chút muối.|Cho rau vào luộc 2–3 phút đến khi xanh và vừa chín.|Vớt rau ra; giữ nước luộc, vắt chanh (hoặc dầm sấu) làm canh.|Chấm nước mắm tỏi ớt hoặc trứng dầm nước mắm.',
  'Nước luộc rau vắt chanh là bát canh giải nhiệt có sẵn.');
D('cai-ngot-luoc', 'Cải ngọt luộc chấm mắm gừng', 'rau', 'v', 'chay', 'ld', 10,
  'caixanh 220, nuocmam 5, gung 2',
  'Cải nhặt bỏ lá úa, rửa sạch, cắt khúc.|Đun sôi nước có chút muối.|Luộc cải 3 phút.|Vớt ra để ráo.|Chấm nước mắm gừng.', '');
D('su-su-luoc', 'Su su luộc chấm muối lạc', 'rau', 'v', 'chay', 'ld', 15,
  'susu 200, lac 8',
  'Su su gọt vỏ, bổ múi cau.|Luộc trong nước sôi có muối 5–6 phút.|Giã lạc rang với chút muối và đường.|Vớt su su ra đĩa.|Chấm muối lạc.', '');
D('bap-cai-luoc', 'Bắp cải luộc chấm trứng dầm', 'rau', 'v', 'trung', 'ld', 15,
  'bapcai 200, trung 0.3, nuocmam 6',
  'Bắp cải tách lá, rửa sạch, cắt miếng to.|Luộc trong nước sôi 4–5 phút.|Luộc trứng chín, dầm vào nước mắm.|Vớt cải ra đĩa.|Chấm nước mắm trứng; nước luộc nêm chút muối làm canh.', '');
D('dau-bap-luoc', 'Đậu bắp luộc', 'rau', 'v', 'chay', 'ld', 10,
  'daubap 160, nuoctuong 8, gung 2, ot 1',
  'Đậu bắp rửa sạch, cắt bỏ phần cuống.|Luộc nguyên quả trong nước sôi có muối 3–4 phút.|Vớt ra ngâm nước lạnh cho giữ màu xanh.|Pha nước tương với gừng ớt.|Chấm ăn.', '');
D('sup-lo-luoc', 'Súp lơ cà rốt luộc', 'rau', 'v', 'chay', 'ld', 15,
  'suplo 150, carot 50, nuocmam 5',
  'Súp lơ cắt bông nhỏ, ngâm nước muối 10 phút; cà rốt thái lát.|Luộc cà rốt trước 2 phút.|Cho súp lơ vào luộc thêm 2–3 phút.|Vớt ra để ráo.|Chấm nước mắm hoặc xì dầu.', '');
D('rau-lang-luoc', 'Rau lang luộc chấm kho quẹt', 'rau', 'v', 'chay', 'ld', 15,
  'raulang 200, nuocmam 8, duong 4, toi 2, ot 1',
  'Rau lang nhặt ngọn non, rửa sạch.|Luộc 2 phút trong nước sôi có muối.|Đun nước mắm với đường, tỏi, ớt đến khi sánh làm kho quẹt.|Vớt rau ra đĩa.|Chấm kho quẹt.', '', 'cay');
D('banh-trang-cuon-thit', 'Bánh tráng cuốn thịt luộc', 'mot', 'v', 'heo', 'ld', 40,
  'bachi 100, banhtrang 30, bun 60, xalach 40, duachuot 40, rauthom 15, nuocmam 15, duong 8, toi 3, ot 2, chanh 0.1',
  'Luộc thịt ba chỉ với gừng 25 phút, ngâm nước lạnh rồi thái mỏng.|Rau sống, dưa chuột rửa sạch, cắt thanh.|Pha nước mắm chua ngọt với tỏi ớt.|Nhúng nhanh bánh tráng qua nước, đặt rau, bún, thịt lên, cuốn chặt.|Chấm nước mắm (hoặc mắm nêm).',
  'Mỗi người tự cuốn tại bàn cho vui.', 'cay');
D('khoai-lang-luoc', 'Khoai lang luộc và sữa tươi', 'mot', 'v', 'chay', 'b', 30,
  'khoailang 200, sua 200',
  'Khoai lang rửa sạch đất.|Cho vào nồi nước ngập, đun sôi rồi luộc lửa vừa 20–25 phút.|Xiên đũa thấy mềm là chín, vớt ra.|Rót sữa tươi ra cốc.|Ăn khoai nóng cùng sữa.',
  'Khoai lang nhiều chất xơ, no lâu.');
D('ngo-trung-luoc', 'Ngô luộc và trứng luộc', 'mot', 'v', 'trung', 'b', 25,
  'ngo 150, trung 1',
  'Ngô bóc bớt lớp vỏ ngoài, giữ lại vài lớp lá non.|Luộc ngô trong nước sôi 15–20 phút.|Luộc trứng 8 phút, ngâm nước lạnh, bóc vỏ.|Vớt ngô ra.|Ăn nóng.', '');


/* ================= CANH KHÔNG THỊT ================= */
D('canh-mong-toi-muop', 'Canh mồng tơi nấu mướp', 'canh', 'v', 'chay', 'ld', 15,
  'mongtoi 80, muop 80, hanhkho 3, nuocmam 5',
  'Mồng tơi nhặt lá, rửa sạch; mướp gọt vỏ, cắt miếng.|Phi thơm hành khô với chút dầu.|Đổ nước, đun sôi.|Cho mướp vào trước 2 phút, rồi thả mồng tơi.|Đun sôi lại, nêm nước mắm là được.',
  'Canh mát, nấu 15 phút, hợp ăn kèm các món mặn đậm vị.');
D('canh-cai-gung', 'Canh cải xanh nấu gừng', 'canh', 'v', 'chay', 'ld', 15,
  'caixanh 120, gung 4, hanhkho 3, nuocmam 5',
  'Cải xanh rửa sạch, cắt khúc; gừng thái sợi.|Phi hành khô, đổ nước, cho gừng vào đun sôi.|Thả cải vào nấu 3–4 phút.|Nêm nước mắm.|Tắt bếp khi cải vừa chín, còn xanh.', '');
D('canh-bi-xanh-nam', 'Canh bí xanh nấu nấm', 'canh', 'v', 'chay', 'ld', 20,
  'bixanh 140, nam 40, hanhla 3, nuocmam 5',
  'Bí xanh gọt vỏ, thái miếng mỏng; nấm rửa sạch, cắt vừa.|Đun sôi nước, cho nấm vào nấu 3 phút.|Thả bí xanh vào, nấu 5 phút đến khi bí trong.|Nêm nước mắm.|Rắc hành lá.', '');
D('canh-rau-cu-chay', 'Canh rau củ nấu chay', 'canh', 'v', 'chay', 'ld', 25,
  'susu 50, carot 40, suhao 50, ngo 20, nam 20, hanhla 3, nuoctuong 6',
  'Su su, cà rốt, su hào gọt vỏ, cắt khối nhỏ.|Đun sôi nước với ngô và nấm cho ngọt nước.|Cho cà rốt, su hào vào nấu 7 phút, rồi su su thêm 5 phút.|Nêm nước tương, chút muối.|Rắc hành lá.', 'Nước ngọt tự nhiên từ ngô và củ, không cần xương.');
D('canh-dau-phu-ca-chua', 'Canh đậu phụ cà chua', 'canh', 'v', 'dau', 'ld', 15,
  'dauphu 80, cachua 70, hanhla 5, nuocmam 4, dau 3',
  'Đậu phụ cắt khối nhỏ; cà chua cắt múi.|Xào cà chua với chút dầu cho mềm.|Đổ nước, đun sôi, cho đậu vào.|Nấu 3 phút, nêm nước mắm.|Rắc hành lá.', '');
D('canh-rau-ngot-nam', 'Canh rau ngót nấu nấm', 'canh', 'v', 'chay', 'ld', 15,
  'raungot 90, nam 40, hanhkho 3, nuocmam 5',
  'Rau ngót tuốt lá, vò nhẹ, rửa sạch; nấm rửa, cắt nhỏ.|Phi hành khô, cho nấm vào xào sơ.|Đổ nước, đun sôi.|Cho rau ngót vào nấu 3–4 phút.|Nêm nước mắm vừa ăn.', '');

// làm sạch bước giả "—"
DISHES.forEach(d => { d.steps = d.steps.filter(s => s && s !== '—'); });

// kiểu nấu (k), món nền cho món một (b), họ món để tránh lặp (f)
DISHES.forEach(d => {
  const n = d.n.toLowerCase();
  d.k = /luộc|hấp/.test(n) ? 'luoc' : /chiên|rán|xù/.test(n) ? 'chien' : /(^|\s)kho(\s|$)/.test(n) ? 'kho'
    : /xào|lúc lắc/.test(n) ? 'xao' : /nướng|áp chảo|bít tết|bbq/.test(n) ? 'nuong' : /sốt/.test(n) ? 'sot' : /rim|rang/.test(n) ? 'rim' : d.t;
  d.b = /phở/.test(n) ? 'pho' : /bún/.test(n) ? 'bun' : /cháo/.test(n) ? 'chao' : /xôi/.test(n) ? 'xoi' : /cơm/.test(n) ? 'com'
    : /bánh mì|sandwich|burger|bữa sáng/.test(n) ? 'banhmi' : /mì|nui|miến|hủ tiếu/.test(n) ? 'mi' : d.id;
  d.f = d.t === 'mot' ? d.b : d.k;
});

// loại đạm của món tự tính từ nguyên liệu: món có thịt lợn, gà, bò, cá, hải sản, trứng, đậu phụ
const PROT_OF = {
  bachi: 'heo', thitnac: 'heo', thitbam: 'heo', suon: 'heo', xuongheo: 'heo', xucxich: 'heo', jambon: 'heo', bacon: 'heo', pate: 'heo', giolua: 'heo', lapxuong: 'heo',
  bo: 'bo', bobap: 'bo', bobam: 'bo', xuongbo: 'bo',
  ga: 'ga', ucga: 'ga', canhga: 'ga',
  caloc: 'ca', canuc: 'ca', cadieuhong: 'ca', cahoi: 'ca',
  tom: 'hs', muc: 'hs', ngao: 'hs', cua: 'hs',
  trung: 'trung', dauphu: 'dau'
};
const MEAT = ['heo', 'bo', 'ga', 'ca', 'hs'];
const EDIBLE = { xuongheo: 0.3, xuongbo: 0.3, ngao: 0.3, trung: 50 }; // xương, vỏ tính ít; trứng đổi quả ra gam
DISHES.forEach(d => {
  const w = {};
  d.ing.forEach(([k, q]) => { const p = PROT_OF[k]; if (p) w[p] = (w[p] || 0) + q * (EDIBLE[k] || 1); });
  const ps = Object.keys(w).sort((a, b) => w[b] - w[a]);
  d.p = ps.length ? ps : ['chay'];
  d.meat = ps.filter(p => MEAT.includes(p));
});
