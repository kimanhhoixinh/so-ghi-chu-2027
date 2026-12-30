// Widget cho iPhone / iPad — chạy bằng ứng dụng Scriptable (miễn phí trên App Store).
// Cách dùng: mở Scriptable → dấu + → dán toàn bộ tệp này → đặt tên "Sổ 2027" →
// về Màn hình chính, giữ màn hình, dấu +, chọn Scriptable, chọn widget → Edit Widget →
// Script = "Sổ 2027". Lock Screen: giữ màn hình khoá → Customize → thêm widget Scriptable.
// Widget hiện: ngày, còn bao nhiêu ngày của năm 2027, và câu động viên của ngày.
// Nó KHÔNG đọc được việc trong Google Drive của bạn (Drive cần đăng nhập, widget không làm được),
// nên bấm vào widget sẽ mở thẳng sổ để xem việc.

const SO = 'https://kimanhhoixinh.github.io/so-ghi-chu-2027/';

const CAU = [
 ['Việc lớn làm được là nhờ nhiều việc nhỏ gộp lại.', 'Van Gogh'],
 ['Cách duy nhất để làm tốt là yêu việc mình làm.', 'Steve Jobs'],
 ['Kiên trì bền bỉ hơn là bùng nổ một lúc.', ''],
 ['Khoa học là cách ta không tự lừa mình.', 'Feynman'],
 ['Hôm nay làm được một việc đã là hơn hôm qua.', ''],
 ['Điều quan trọng là đừng ngừng đặt câu hỏi.', 'Einstein'],
 ['Một giờ tập trung hơn một ngày phân tâm.', ''],
 ['May mắn thường đến với người đã chuẩn bị.', 'Pasteur'],
 ['Làm xong tốt hơn làm hoàn hảo.', ''],
 ['Cứ đi chậm cũng được, miễn là đừng dừng lại.', 'Khổng Tử'],
 ['Ngày khó không có nghĩa là đời khó. Chỉ là hôm nay thôi.', ''],
 ['Nghỉ cũng là một phần của việc tiến lên.', '']
];

const now = new Date();
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const hom = iso(now);
let h = 0; for (const c of hom) h = (h * 31 + c.charCodeAt(0)) >>> 0;
const [cau, ai] = CAU[h % CAU.length];
const conLai = Math.max(0, Math.round((new Date(2028, 0, 1) - now) / 86400000));
const THU = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'][now.getDay()];

const w = new ListWidget();
w.url = SO;
w.backgroundColor = new Color('#fffefd');
w.setPadding(12, 14, 12, 14);

const d1 = w.addText(THU + ', ' + now.getDate() + '/' + (now.getMonth() + 1));
d1.font = Font.boldSystemFont(16);
d1.textColor = new Color('#35208a');

const d2 = w.addText(now.getFullYear() === 2027 ? 'Còn ' + conLai + ' ngày của năm 2027' : 'Sổ ghi chú 2027');
d2.font = Font.systemFont(11);
d2.textColor = new Color('#655a92');

w.addSpacer(6);

const d3 = w.addText('“' + cau + '”' + (ai ? ' — ' + ai : ''));
d3.font = Font.italicSystemFont(13);
d3.textColor = new Color('#35208a');
d3.minimumScaleFactor = 0.7;

w.addSpacer(4);
const d4 = w.addText('Bấm để mở sổ');
d4.font = Font.systemFont(10);
d4.textColor = new Color('#9a92bb');

if (config.runsInWidget) Script.setWidget(w); else w.presentMedium();
Script.complete();
