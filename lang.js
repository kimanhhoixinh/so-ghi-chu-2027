// Lớp dịch tiếng Anh. Chữ trong sổ vẫn viết bằng tiếng Việt; khi bật EN thì lớp này
// đổi chữ ngay trên màn hình, nên dữ liệu bạn đã nhập không hề thay đổi.
const VI = {
'(chỉ bạn thấy, không đẩy sang Google Calendar)':'(only you see it; not sent to Google Calendar)',
'Làm đến đâu, cần chuẩn bị gì, số liệu, liên kết…':'Where you got to, what to prepare, numbers, links…',
'Hình của bài':'Figures from the paper','xem ở nguồn':'see at the source',
'Tìm lại ảnh cho tuần này':'Look for the images again','Vì sao chưa có ảnh?':'Why are there no images?',
'Sổ chạy lại cả dây chuyền cho bốn bài đầu và kể từng bước. Chụp màn hình này gửi cho Claude là biết hỏng ở đâu.':'The notebook runs the whole chain again for the first four papers and reports every step. Send Claude a screenshot of this and it will know what broke.',
'Dịch vụ lấy ảnh tự động':'Automatic image service','Tải worker.js':'Download worker.js','Thử dịch vụ':'Test the service',
'Visual abstract / ảnh của bài':'Visual abstract / figure','Chọn ảnh từ máy':'Choose an image file','Bỏ ảnh':'Remove image',
// Đầu sổ và điều hướng
'Sổ ghi chú 2027':'2027 Notebook','Vision board':'Vision board','Báo khoa học':'Papers','Công nghệ':'Technologies',
'Hỏi Claude':'Ask Claude','Dữ liệu':'Data','← Về sổ ngày':'← Back to the day','Bấm lần nữa để về sổ ngày':'Press again to go back to the day',
'Các tháng':'Months','Hôm nay':'Today','Ngày trước':'Previous day',"Ngày":"Day",'Đưa việc này sang Google Calendar nữa (365 sự kiện mỗi năm)':'Also send this task to Google Calendar (365 events a year)','Việc đặt sẵn mỗi ngày':'A task set for every day','Hôm nay đừng bỏ lỡ':'Don’t miss this today','Gợi ý khác':'Another suggestion',
'Hỏi Claude trend tuần này':'Ask Claude what is trending this week','Sao chép câu hỏi':'Copy the question','Tách vào các ô bên dưới':'Split into the boxes below',
'Lưu vào sổ':'Save to the notebook','Xoá tóm tắt':'Delete summary','Tóm tắt bài báo':'Paper summary',
'Dán nguyên câu trả lời của Claude vào đây rồi tách tự động':'Paste Claude’s whole answer here and split it automatically','chủ nhật':'Sunday','thứ bảy':'Saturday','thứ sáu':'Friday','thứ năm':'Thursday','thứ tư':'Wednesday','thứ ba':'Tuesday','thứ hai':'Monday','rất vui':'very happy','khá ổn':'quite good','bình thường':'ordinary','hơi buồn':'a bit low','rất nặng nề':'very heavy',
'Hôm nay bạn thấy thế nào?':'How did today feel?','Thu chi trong ngày':'Money in and out today',
'Thu':'In','Chi':'Out','Câu khác':'Another line','Thu hay chi':'In or out',
'Số tiền, ví dụ 50k':'Amount, e.g. 50k','Ghi chú, ví dụ cà phê':'Note, e.g. coffee','Số tiền':'Amount',
'Xoá khoản này':'Delete this entry','Chọn một mức để sau này nhìn lại cả năm.':'Pick a face to look back on your year later.',
'Chọn vài ngày trong tuần':'Pick days of the week','Những ngày trong tuần':'Days of the week',
'Hãy chọn ít nhất một ngày trong tuần.':'Pick at least one day of the week.',
'Xoá việc':'Delete task','Xoá chỉ lần này':'Delete this one only','Sao chép câu hỏi':'Copy the question',
'Hỏi Claude về công nghệ này':'Ask Claude about this technology','Tác giả':'Authors',
'Có mặt vì trong bài có:':'Here because the paper mentions:',
'Bài này không có abstract công khai nên sổ chưa lọc được.':'This paper has no public abstract, so the notebook could not sift it.',
'Không thấy dấu hiệu drug delivery trong abstract. Có thể không liên quan.':'No sign of drug delivery in the abstract. It may not be relevant.',
'Không thấy dấu hiệu drug delivery trong abstract, bài lọt vào vì tạp chí này đang để chế độ lấy mọi bài. Có thể không liên quan.':'No sign of drug delivery in the abstract; it came in because this journal is set to take every paper. It may not be relevant.','Xem gọn':'Compact view','Xem đầy đủ':'Full view',
'Thử trên:':'Tested in:','Số liệu trong abstract:':'Numbers in the abstract:','Tác giả kết luận:':'The authors conclude:',
'Tác giả và abstract đầy đủ':'Authors and full abstract',
'Máy tự rút nguyên văn từ abstract, không thêm chữ nào và không đánh giá. Muốn ưu, nhược và đề xuất cải thiện thì bấm Hỏi Claude.':'Pulled word for word from the abstract by the notebook itself: nothing added, nothing judged. For strengths, weaknesses and suggestions, tap Ask Claude.',
'Dán tóm tắt của Claude':"Paste Claude's summary",'Sửa tóm tắt đã lưu':'Edit the saved summary',
'Dán tổng hợp của Claude':"Paste Claude's weekly summary",'Tóm tắt bài báo của Claude':'Paper summaries from Claude',
'Tóm tắt của Claude':"Claude's summary",'Xoá tóm tắt này':'Delete this summary','Xoá tóm tắt':'Delete the summary',
'Lưu vào sổ':'Save to the notebook','Mở bài gốc':'Open the paper','(không rõ tên bài)':'(title unknown)',
'Dán nguyên câu trả lời của Claude vào đây…':"Paste Claude's whole answer here…",
'Mở ngày đó':'Open that day','Đã xoá tóm tắt.':'Summary deleted.','Hoàn tác':'Undo','Ngày sau':'Next day','Viết câu của năm 2027…':'Write your sentence for 2027…','Gửi kèm':'Attach','Tìm trong sổ':'Search the notebook',
'Việc, ghi chú hoặc tên tệp':'Task, note or file name','Không tìm thấy.':'Nothing found.','Đang mở sổ…':'Opening the notebook…',
'Đăng nhập bằng Google':'Sign in with Google','Đăng nhập':'Sign in','Đăng xuất':'Sign out','Quyền riêng tư':'Privacy',
'Phiên bản':'Version','Kiểm tra bản mới':'Check for updates','Đang kiểm tra…':'Checking…',
// Ngày và việc
'Theo giờ':'By hour','Danh sách':'List','Việc cần làm':'To do','Viết việc cần làm…':'Write a task…','Thêm':'Add','đến':'to',
'Giờ bắt đầu':'Start time','Giờ kết thúc':'End time','Giờ bắt đầu, có thể để trống':'Start time, optional','Giờ kết thúc, có thể để trống':'End time, optional',
'Bắt đầu':'Start','Kết thúc':'End','Chạm vào một giờ trống để thêm việc.':'Tap an empty hour to add a task.',
'Chưa đặt giờ':'No time set','Đã xong':'Done','đã xong':'done','chưa xong':'not done','(đã xong)':'(done)',
'Sửa việc':'Edit task','Việc mới':'New task','Xoá việc':'Delete task','Nội dung':'Task','Huỷ':'Cancel','Lưu':'Save','Xoá':'Delete','Đóng':'Close','Sửa':'Edit',
'Hoàn tác':'Undo','Thu gọn':'Collapse','Hiện cỡ lớn':'Show large','Tải về':'Download','Mở trong Drive':'Open in Drive','Xoá tệp':'Delete file',
'Thêm minh chứng':'Add proof','Thêm tệp':'Add file','Thêm ảnh':'Add photo','Ảnh và tệp của ngày':'Photos and files of the day',
'Ghi chú trong ngày':'Note for the day','Hôm nay thế nào?':'How was today?','Ghi chú':'Note','ghi chú':'note','tệp của ngày':'files of the day','Ảnh':'Photo',
'Trang này còn trắng. Viết việc đầu tiên ở dòng trên nhé.':'This page is still empty. Write your first task in the box above.',
'Nhận mọi loại tệp: ảnh, video, PDF, Word, Excel. Tệp được cất trong Google Drive của bạn.':'Any file type: photos, video, PDF, Word, Excel. Files are kept in your Google Drive.',
'Màu thẻ':'Card colour','Màu trắng':'White','Màu tím':'Purple','Màu đỏ':'Red','Màu vàng':'Yellow','Màu hồng':'Pink',
'trắng':'white','tím':'purple','đỏ':'red','vàng':'yellow','hồng':'pink','Cả tháng':'Whole month','Tất cả':'All',
'Chuyển lên trước':'Move earlier','Chuyển ra sau':'Move later','(không có tên)':'(no name)',
// Lặp lại
'Lặp lại':'Repeats','Không lặp':'Does not repeat','Lặp đến ngày':'Repeat until','Hằng ngày':'Daily','hằng ngày':'daily',
'Các ngày trong tuần (T2–T6)':'Weekdays (Mon–Fri)','các ngày T2–T6':'on Mon–Fri','Hằng tuần':'Weekly','hằng tuần':'weekly',
'Hai tuần một lần':'Every two weeks','hai tuần một lần':'every two weeks','Hằng tháng':'Monthly','hằng tháng':'monthly',
'Thay đổi này áp dụng cho':'This change applies to','Chỉ việc này':'Only this one','Việc này và các lần sau':'This and all later ones',
'Đã sửa việc này và các lần sau.':'Updated this task and all later ones.','Đã bỏ lặp lại từ ngày này.':'Repetition removed from this day on.',
'Khoảng ngày này chỉ có một lần.':'That date range gives only one occurrence.',
// Nhắc việc
'Nhắc việc':'Reminders','Khi đang mở sổ':'While the notebook is open','Khi đã đóng sổ':'When the notebook is closed',
'Đến giờ, sổ hiện thông báo và kêu chuông.':'At the set time the notebook shows a message and rings.',
'Kêu chuông':'Ring a sound','Nghe thử chuông':'Test the sound','Không nhắc':'No reminder','Đúng giờ bắt đầu':'At the start time',
'Trước 5 phút':'5 minutes before','Trước 10 phút':'10 minutes before','Trước 15 phút':'15 minutes before','Trước 30 phút':'30 minutes before','Trước 1 giờ':'1 hour before',
'Nhắc lại sau 10 phút':'Remind me in 10 minutes','1 giờ':'1 hour',' phút':' minutes',', đến giờ rồi':', it is time',
'Tự đưa sang Google Calendar':'Send to Google Calendar automatically',
'Việc có giờ được tự đưa sang Google Calendar để điện thoại báo. Sửa giờ, tick xong hoặc xoá trong sổ thì lịch đổi theo khi sổ đang mở.':'Tasks with a time are sent to Google Calendar so your phone can alert you. Changing the time, ticking it off or deleting it in the notebook updates the calendar while the notebook is open.',
'Dùng ứng dụng lịch khác':'Use another calendar app',
'Lưu tệp lịch rồi mở bằng ứng dụng Lịch. Nếu sửa giờ sau đó, hãy lưu lại tệp.':'Save the calendar file and open it with your Calendar app. If you change the time later, save the file again.',
'Chưa có việc nào sắp tới được đặt giờ.':'No upcoming task has a time set.','Đã lưu. Mở tệp vừa lưu và chọn thêm vào Lịch.':'Saved. Open the file and add it to your Calendar.',
// Vision board
'Câu của năm':'Sentence of the year','Thêm mục tiêu':'Add a goal','Mục tiêu mới':'New goal','Sửa mục tiêu':'Edit goal',
'Năm 2027 bạn muốn mình ra sao?':'Who do you want to be in 2027?','Lời ghi dưới ảnh':'Caption',
'Dán ảnh nơi muốn đến, điều muốn có, người muốn trở thành. Viết thêm vài mục tiêu, và đánh dấu khi đạt được.':'Paste photos of where you want to go, what you want to have, who you want to become. Add a few goals and tick them off when you get there.',
'Đã đạt được':'Achieved',', đã đạt được':', achieved','Đã xoá khỏi bảng.':'Removed from the board.','Ảnh trên bảng':'Board photo','Lĩnh vực':'Area',
'Sức khoẻ':'Health','Học tập':'Study','Công việc':'Work','Tài chính':'Money','Gia đình':'Family','Tình cảm':'Relationships',
'Du lịch':'Travel','Sở thích':'Hobbies','Bản thân':'Myself','Không chọn':'None',
// Hỏi Claude
'Câu hỏi của bạn':'Your question','Mở Claude':'Open Claude','Mở project':'Open the project','Mở vào một project của bạn':'Open in one of your projects',
'Liên kết project trên Claude':'Claude project link','Lưu liên kết':'Save link',
'Mở project trên claude.ai rồi sao chép địa chỉ trang. Để trống nếu muốn mở cuộc trò chuyện thường.':'Open the project on claude.ai and copy the page address. Leave empty to open an ordinary chat.',
'Liên kết chưa đúng. Địa chỉ project có dạng https://claude.ai/project/ rồi đến một dãy chữ số.':'That link looks wrong. A project address looks like https://claude.ai/project/ followed by a string of characters.',
'Đang mở vào project của bạn':'Opening in your project',
'Câu hỏi cũng được sao chép. Nếu Claude mở ra mà ô chat trống, hãy dán vào.':'The question was copied too. If Claude opens with an empty box, paste it in.',
'Câu hỏi được sao chép sẵn. Khi project mở ra, nếu ô chat trống thì hãy dán vào.':'The question has been copied. When the project opens, paste it in if the box is empty.',
'Nội dung dài nên Claude sẽ mở trang trống. Hãy dán (câu hỏi đã được sao chép sẵn).':'The text is long, so Claude will open an empty page. Paste it in; it has been copied for you.',
'Hãy viết câu hỏi hoặc chọn một gợi ý.':'Write a question or pick a suggestion.','Ngày này chưa ghi gì để gửi kèm':'Nothing written on this day to send',
'Bảng chưa có chữ để gửi kèm':'The board has no text to send','Từ bài: ':'From the paper: ','Câu của năm: ':'Sentence of the year: ',
'Chia việc này thành các bước nhỏ':'Break this task into small steps','Việc này nên bắt đầu từ đâu?':'Where should I start with this task?',
'Ước lượng thời gian cần cho việc này':'Estimate how long this will take','Sắp xếp giúp tôi những việc này cho hợp lý':'Help me order these tasks sensibly',
'Nhận xét ngày của tôi và gợi ý cho ngày mai':'Comment on my day and suggest something for tomorrow',
'Chia việc lớn nhất thành các bước nhỏ':'Break the biggest task into small steps','Tôi nên bắt đầu từ mục tiêu nào?':'Which goal should I start with?',
'Biến các mục tiêu này thành kế hoạch từng tháng':'Turn these goals into a month-by-month plan',
'Gợi ý việc nhỏ mỗi ngày để đạt các mục tiêu này':'Suggest a small daily task for reaching these goals',
'Vision board năm 2027 của tôi:':'My 2027 vision board:','\nGhi chú của tôi: ':'\nMy note: ',
// Báo khoa học
'Bài báo drug delivery theo tuần':'Drug delivery papers, week by week','Bài đăng':'Published','· tuần vừa rồi':'· the week just gone',
'Cập nhật':'Refresh','Tuần trước':'Previous week','Tuần sau':'Next week','Tuần này':'This week',
'Hỏi Claude về bài này':'Ask Claude about this paper','Hỏi Claude về các bài đã chọn':'Ask Claude about the selected papers',
'Hỏi Claude tổng hợp cả tuần':'Ask Claude to sum up the week','Chọn để hỏi chung':'Select to ask together','Đã đọc':'Read','Chưa đọc':'Unread',
'Toàn văn miễn phí':'Free full text','Bài và hình trên PMC':'Paper and figures on PMC','Bản của tạp chí (DOI)':'Publisher version (DOI)',
'Bài này không có abstract công khai.':'This paper has no public abstract.','(không rõ tạp chí)':'(journal unknown)',' tác giả khác':' more authors',' và ':' and ',
'Thêm vào bản đồ công nghệ':'Add to the technology map','Nguồn, tạp chí và nhắc việc':'Sources, journals and the weekly task',
'Danh sách tạp chí':'Journal list','Mỗi dòng một tạp chí:':'One journal per line:','Tên | IF | c':'Name | IF | c',
'cho tạp chí chuyên ngành (lấy mọi bài),':'for specialist journals (every paper),',
'cho tạp chí chung (chỉ lấy bài có từ khoá drug delivery). Số IF là theo JCR 2024 trong hiểu biết của Claude, có thể sai hoặc đã cũ: bạn nên tự kiểm trên JCR của trường và sửa lại.':'for general journals (only papers with drug delivery keywords). The IF values are JCR 2024 as Claude remembers them; they may be wrong or out of date, so check them on your institution’s JCR and correct them.',
'Lưu cài đặt':'Save settings','Khôi phục danh sách mặc định':'Restore the default list',
'Đã điền lại danh sách mặc định. Bấm Lưu cài đặt để giữ.':'Default list restored. Press Save settings to keep it.',
'Danh sách tạp chí đang trống.':'The journal list is empty.','Đã lưu cài đặt.':'Settings saved.','Chưa lưu được cài đặt.':'Could not save the settings.',
'Đang tìm bài của tuần này…':'Looking for this week’s papers…','Chưa lấy được danh sách bài.':'Could not fetch the list of papers.',
' Kiểm tra mạng rồi bấm Cập nhật lại, hoặc mở thẳng Europe PMC ở nút dưới.':' Check your connection and press Refresh, or open Europe PMC directly with the button below.',
'Tuần này không có bài nào trong các tạp chí đã chọn.':'No papers from the chosen journals this week.','Tuần này chưa có bài nào.':'No papers this week yet.',
'Hãy chọn ít nhất một bài.':'Pick at least one paper.','Đặt việc đọc báo 9:00 sáng thứ hai':'Add the reading task at 9:00 every Monday',
'Đọc bài báo mới về drug delivery':'Read new drug delivery papers','Xem bài của tuần trước':'See last week’s papers','bài báo':'papers',
'Mỗi thứ hai sổ sẽ có sẵn việc này, bấm vào việc rồi chọn “Xem bài của tuần trước”.':'Every Monday this task is waiting in the notebook; tap it to see last week’s papers.',
'Sổ có thể đặt sẵn việc “Đọc bài báo mới” vào 9:00 mỗi sáng thứ hai của năm 2027. Việc này nằm trong sổ như mọi việc khác: tick xong được, và Google Calendar nhắc bạn.':'The notebook can put a “Read new papers” task at 9:00 every Monday of 2027. It sits in the notebook like any other task: you tick it off, and Google Calendar reminds you.',
// Bản đồ công nghệ
'Nano y học tiên tiến và dẫn thuốc trúng đích':'Advanced Nanomedicine and Targeted Drug Delivery','Bản đồ công nghệ drug delivery':'Drug delivery technology map','Sơ đồ':'Map','Cách xem':'View','Thêm công nghệ':'Add a technology',
'Công nghệ mới':'New technology','Sửa công nghệ':'Edit technology','Tên công nghệ':'Technology name','Nhóm':'Group',
'Ghi chú, ví dụ thuốc hoặc ưu nhược điểm':'Your note, for example a drug or a pro and con','Năm':'Year','Nguồn (liên kết hoặc DOI)':'Source (link or DOI)',
'Mô tả ngắn':'Short description','Ưu điểm':'Strengths','Nhược điểm':'Weaknesses','Ứng dụng đến đâu':'How far it has got',
'Ưu điểm (mỗi dòng một ý)':'Strengths (one per line)','Nhược điểm (mỗi dòng một ý)':'Weaknesses (one per line)',
'Sửa phần mô tả, ưu, nhược, ứng dụng':'Edit the description, strengths, weaknesses and uses','Sửa phần này':'Edit this section',
'Công nghệ trong nhóm':'Technologies in this group','Ghi chú của bạn':'Your note','Xoá khỏi bản đồ':'Remove from the map',
'Hỏi Claude còn thiếu gì':'Ask Claude what is missing','+ Thêm vào nhóm này':'+ Add to this group','Chạm để ghi thêm':'Tap to add a note',
'Chưa có mục nào.':'Nothing here yet.','Chưa có mô tả. Bấm “Sửa phần này” để viết.':'No description yet. Press “Edit this section” to write one.',
'Chưa có mô tả. Bấm “Sửa” để viết.':'No description yet. Press “Edit” to write one.','Đã bỏ khỏi bản đồ.':'Removed from the map.',
'nội dung do Claude soạn, hãy tự kiểm':'written by Claude, please check it yourself','bạn đã sửa phần này':'you have edited this',
'bạn tự thêm':'added by you','nhóm bạn tự thêm':'a group you added','Sơ đồ mạng các công nghệ drug delivery':'Network map of drug delivery technologies',
'Phóng to':'Zoom in','Thu nhỏ':'Zoom out','Vừa màn hình':'Fit to screen','Thêm vào nhóm này':'Add to this group',
'Chạm vào vòng tròn lớn để xem mô tả, ưu nhược điểm và mức ứng dụng của nhóm; chạm vòng nhỏ để xem và sửa từng công nghệ. Nội dung khởi đầu do Claude soạn theo hiểu biết đến năm 2026, có thể thiếu hoặc đã cũ, bạn nên tự kiểm trước khi dùng cho báo cáo.':'Tap a large circle for a group’s description, strengths, weaknesses and how far it has got; tap a small circle to read and edit a single technology. The starting content was written by Claude from what it knew up to 2026, so it may be incomplete or out of date. Check it before using it in a report.',
// Dữ liệu
'Dữ liệu của sổ':'Notebook data','Chuyển từ sổ cũ hoặc khôi phục':'Import from the old notebook, or restore','Chọn tệp .zip':'Choose a .zip file',
'Chọn tệp .zip đã lưu từ sổ cũ hoặc bản sao lưu. Những gì đang có trong sổ này không bị ghi đè.':'Choose a .zip saved from the old notebook or a backup. Nothing already in this notebook is overwritten.',
'Sao lưu':'Backup','Tạo bản sao lưu':'Create a backup','Lưu toàn bộ sổ và các tệp minh chứng thành một tệp .zip trên máy.':'Save the whole notebook and its files as one .zip on your computer.',
'Đang đọc tệp…':'Reading the file…','Đã tạo bản sao lưu.':'Backup created.','Chưa tạo được bản sao lưu.':'Could not create the backup.',
'Tệp này không phải dữ liệu của sổ. Nếu máy đã tự giải nén, hãy chọn tệp .zip gốc.':'This file is not notebook data. If your computer unzipped it, choose the original .zip.',
'. Chọn lại tệp .zip để làm tiếp.':'. Choose the .zip again to carry on.',
'Ghi chú, việc cần làm và ảnh minh chứng được lưu trong Google Drive của bạn. Đăng nhập cùng một tài khoản trên điện thoại và máy tính để thấy chung một sổ.':'Notes, tasks and proof photos are kept in your Google Drive. Sign in with the same account on your phone and computer to see the same notebook.',
'Sổ chỉ thấy các tệp do chính nó tạo trong Drive, và dùng quyền lịch để đặt nhắc việc. Hãy cho phép cả hai.':'The notebook only sees the files it creates in Drive, and uses the calendar permission to set reminders. Please allow both.',
'Còn một bước cài đặt.':'One setup step left.','Tạo Client ID trong Google Cloud với hai địa chỉ dưới đây, rồi điền mã đó vào tệp config.js.':'Create a Client ID in Google Cloud with the two addresses below, then put it in config.js.',
// Trạng thái và lỗi
'Đã lưu vào Google Drive':'Saved to Google Drive','Đang lưu…':'Saving…','Đang gửi lên Google Drive…':'Uploading to Google Drive…',
'Đã lưu trên máy, sẽ gửi khi có mạng':'Saved on this device, will upload when online','Đã lưu trên máy. Đăng nhập để gửi lên Drive.':'Saved on this device. Sign in to upload to Drive.',
'Đang không có mạng':'You are offline','mất mạng':'no connection','có lỗi':'something went wrong','có lỗi, hãy thử lại':'something went wrong, please try again',
'có lỗi, sẽ tự thử lại':'something went wrong, it will retry','cần đăng nhập Google lại':'you need to sign in to Google again',
'chưa cho phép dùng Google Drive':'Google Drive access was not allowed','chưa bật Google Drive API':'the Google Drive API is not switched on',
'chưa tải lên được':'could not upload','tệp trống':'empty file','không phải ảnh mở được':'not an image that can be opened',
'Google Drive đã đầy':'Google Drive is full','Sổ đã đầy, chưa lưu được.':'The notebook is full, nothing was saved.',
'Google đang bận, thử lại sau ít phút':'Google is busy, try again in a few minutes','Phiên Google đã hết hạn.':'Your Google session has expired.',
'Chưa lưu được. Hãy thử lại.':'Could not save. Please try again.','Chưa lưu được vào Drive. Hãy thử lại.':'Could not save to Drive. Please try again.',
'Chưa lưu được. Nội dung vẫn giữ trên máy này.':'Could not save. The content is still on this device.','Chưa lưu được lựa chọn này.':'Could not save that choice.',
'Chưa lưu được thẻ này vào máy. Hãy thử lại.':'Could not save this card on the device. Please try again.',
'Chưa tải được tệp. Kiểm tra mạng rồi thử lại.':'Could not load the file. Check your connection and try again.','Chưa tải được ảnh':'Could not load the photo',
'Chưa tải về được. Thử nút Mở trong Drive.':'Could not download. Try the Open in Drive button.','Cần có mạng để thêm tệp.':'You need a connection to add a file.',
'Cần có mạng để thêm ảnh.':'You need a connection to add a photo.','Hãy đăng nhập Google lại rồi thêm tệp.':'Sign in to Google again, then add the file.',
'Hãy đăng nhập Google lại rồi thêm ảnh.':'Sign in to Google again, then add the photo.','Sổ chưa mở xong, thử lại sau giây lát.':'The notebook is still opening, try again in a moment.',
'Sổ dành cho năm 2027 nên mở trang gần hôm nay nhất.':'The notebook is for 2027, so it opens at the page nearest today.',
'Thử lại':'Try again','Đã xoá tệp.':'File deleted.','Đã xoá việc.':'Task deleted.','Hãy chọn giờ bắt đầu.':'Please choose a start time.',
'Hãy chọn cả giờ bắt đầu.':'Please choose a start time as well.',', đang tải tệp lên':', uploading files',
'Còn thay đổi chưa gửi lên Drive. Bấm Đăng xuất lần nữa nếu vẫn muốn; phần đó vẫn nằm trên máy này.':'Some changes have not reached Drive. Press Sign out again if you still want to; they stay on this device.',
'Đã đồng bộ Google Calendar':'Google Calendar in sync','Đang tắt đồng bộ Google Calendar':'Turning off Google Calendar sync',
'Chưa đưa được sang Google Calendar':'Could not send to Google Calendar','Google Calendar đang bận.':'Google Calendar is busy.',
'Chưa bật Google Calendar API trong Google Cloud.':'The Google Calendar API is not switched on in Google Cloud.',
'Bạn chưa cho phép Google Calendar. Hãy đăng nhập lại và đánh dấu cả mục lịch.':'You have not allowed Google Calendar. Sign in again and tick the calendar box too.',
'Lịch sẽ được cập nhật khi có mạng và đã đăng nhập.':'The calendar will be updated once you are online and signed in.',
'Mất kết nối với phần đồng bộ lịch. Hãy tải lại trang.':'Lost contact with the calendar sync. Please reload the page.',
'Đã xong: ':'Done: ','Từ Sổ ghi chú 2027. Mã: ':'From the 2027 Notebook. Code: ',
// Ngày tháng
'Thứ hai':'Monday','Thứ ba':'Tuesday','Thứ tư':'Wednesday','Thứ năm':'Thursday','Thứ sáu':'Friday','Thứ bảy':'Saturday','Chủ nhật':'Sunday',
'T2':'Mon','T3':'Tue','T4':'Wed','T5':'Thu','T6':'Fri','T7':'Sat','CN':'Sun','Năm Đinh Mùi':'Year of the Goat (Đinh Mùi)',
'Tết Dương lịch':'New Year’s Day','Giao thừa':'Lunar New Year’s Eve','Mùng 1 Tết Đinh Mùi':'Lunar New Year, day 1 (Đinh Mùi)',
'Mùng 2 Tết':'Lunar New Year, day 2','Mùng 3 Tết':'Lunar New Year, day 3','Giỗ Tổ Hùng Vương':'Hùng Kings’ Festival',
'Ngày Thống nhất đất nước':'Reunification Day','Quốc tế Lao động':'International Workers’ Day','Quốc tế Thiếu nhi':'Children’s Day',
'Quốc khánh':'National Day','Tết Trung thu':'Mid-Autumn Festival','Quốc tế Phụ nữ':'International Women’s Day',
'Phụ nữ Việt Nam':'Vietnamese Women’s Day','Nhà giáo Việt Nam':'Vietnamese Teachers’ Day','Giáng sinh':'Christmas',
', hôm nay':', today',' hôm sau':' the next day'
};
const THANG=['January','February','March','April','May','June','July','August','September','October','November','December'];
const THANG3=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const so=n=>+n, m3=n=>THANG3[so(n)-1]||n, mfull=n=>THANG[so(n)-1]||n;
// Câu có số hoặc có phần thay đổi
const RX = [
 [/^Th (\d{1,2})$/, m=>m3(m[1])],
 [/^Tháng (\d{1,2})$/, m=>mfull(m[1])],
 [/^Tháng (\d{1,2}): đã xong (\d+) trên (\d+) việc\.$/, m=>`${mfull(m[1])}: ${m[2]} of ${m[3]} tasks done.`],
 [/^Tháng (\d{1,2}): chưa có việc nào\.$/, m=>`${mfull(m[1])}: no tasks yet.`],
 [/^(Thứ hai|Thứ ba|Thứ tư|Thứ năm|Thứ sáu|Thứ bảy|Chủ nhật), tháng (\d{1,2})$/, m=>`${VI[m[1]]}, ${mfull(m[2])}`],
 [/^(Thứ hai|Thứ ba|Thứ tư|Thứ năm|Thứ sáu|Thứ bảy|Chủ nhật) (\d{1,2}) tháng (\d{1,2})(.*)$/, m=>`${VI[m[1]]} ${m[2]} ${mfull(m[3])}${du(m[4])}`],
 [/^Tháng (\d{1,2}): (.+)$/, m=>`${mfull(m[1])}: ${du(m[2])}`],
 [/^Tháng (\d{1,2}) (.+)$/, m=>`${mfull(m[1])}: ${du(m[2])}`],
 [/^đã xong (\d+) trên (\d+) việc\.?$/, m=>`${m[1]} of ${m[2]} tasks done`],
 [/^chưa có việc nào\.?$/, ()=>'no tasks yet'],
 [/^,? ?xong (\d+) trên (\d+) việc$/, m=>`, ${m[1]} of ${m[2]} tasks done`],
 [/^(.+), xong (\d+) trên (\d+) việc$/, m=>`${du(m[1])}, ${m[2]} of ${m[3]} tasks done`],
 [/^Gửi kèm (\d+) trên (\d+) mục$/, m=>`Attach ${m[1]} of ${m[2]} items`],
 [/^Tóm tắt của Claude đã lưu vào ngày (.+)$/, m=>`Claude's summary, saved to ${m[1]}`],
 [/^Đã ẩn (\d+) bài không thấy dấu hiệu drug delivery trong abstract\. Hiện ra xem$/, m=>`${m[1]} papers with no sign of drug delivery are hidden. Show them`],
 [/^Đang hiện cả (\d+) bài không thấy dấu hiệu drug delivery\. Ẩn lại$/, m=>`Showing the ${m[1]} papers with no sign of drug delivery too. Hide them`],
 [/^Xoá cả loạt \((\d+) lần\)$/, m=>`Delete the whole run (${m[1]})`],
 [/^Bạn chấm ngày này: (.+)\. Bấm lại để bỏ\.$/, m=>`You rated this day: ${du(m[1])}. Tap again to clear.`],
 [/^Lặp các (.+), đến (.+)$/, m=>`Repeats on ${du(m[1])}, until ${m[2]}`],
 [/^Âm lịch (.+)$/, m=>'Lunar '+m[1]],
 [/^Còn (\d+) ngày nữa là sang năm mới(.*)$/, m=>`${m[1]} day${m[1]==='1'?'':'s'} left until the new year${du(m[2])}`],
 [/^\. Cả năm đã xong (\d+) trên (\d+) việc$/, m=>`. ${m[1]} of ${m[2]} tasks done this year`],
 [/^Cả năm đã xong (\d+) trên (\d+) việc$/, m=>`${m[1]} of ${m[2]} tasks done this year`],
 [/^Năm 2027 đã xong (\d+) trên (\d+) việc$/, m=>`${m[1]} of ${m[2]} tasks done in 2027`],
 [/^(\d+) công nghệ trong (\d+) nhóm$/, m=>`${m[1]} technologies in ${m[2]} groups`],
 [/^(.+) · (\d+) công nghệ · (.+)$/, m=>`${ten(m[1])} · ${m[2]} technologies · ${du(m[3])}`],
 [/^(\d+) công nghệ · (.+)$/, m=>`${m[1]} technologies · ${du(m[2])}`],
 [/^Bỏ việc đọc báo hằng tuần \((\d+) lần\)$/, m=>`Remove the weekly reading task (${m[1]} times)`],
 [/^Đã đặt sẵn (\d+) việc đọc báo, 9:00 mỗi sáng thứ hai\.$/, m=>`${m[1]} reading tasks added, 9:00 every Monday morning.`],
 [/^Đã đặt (\d+) việc, mỗi sáng thứ hai lúc 9:00\.$/, m=>`${m[1]} tasks added, every Monday at 9:00.`],
 [/^Đã bỏ (\d+) việc đọc báo\.$/, m=>`${m[1]} reading tasks removed.`],
 [/^Tìm thấy (\d+) bài đăng trong tuần này\.$/, m=>`${m[1]} papers published this week.`],
 [/^Tất cả \((\d+)\)$/, m=>`All (${m[1]})`],
 [/^Chưa đọc \((\d+)\)$/, m=>`Unread (${m[1]})`],
 [/^Đã đọc \((\d+)\)$/, m=>`Read (${m[1]})`],
 [/^(.+) và (\d+) tác giả khác$/, m=>`${m[1]} and ${m[2]} more author${m[2]==='1'?'':'s'}`],
 [/^Bài đăng (.+)$/, m=>`Published ${du(m[1])}`],
 [/^Europe PMC trả lời lỗi (.+)$/, m=>`Europe PMC answered with error ${m[1]}`],
 [/^Bản (\d.*)$/, m=>`Version ${m[1]}`],
 [/^Bản của sổ bạn đang mở: (.+)$/, m=>`The version you have open: ${m[1]}`],
 [/^Không kiểm tra được: (.+)$/, m=>`Could not check: ${du(m[1])}`],
 [/^Chưa mở được sổ: (.+)$/, m=>`Could not open the notebook: ${du(m[1])}`],
 [/^Đã lưu trên máy, chưa gửi lên Drive: (.+)$/, m=>`Saved on this device, not yet in Drive: ${du(m[1])}`],
 [/^Đang chuyển thì bị dừng: (.+)$/, m=>`The import stopped: ${du(m[1])}`],
 [/^Đã thêm việc vào ngày (.+)$/, m=>`Task added on ${m[1]}`],
 [/^Đã chuyển việc sang ngày (.+)$/, m=>`Task moved to ${m[1]}`],
 [/^Đã đổi thành (.+)$/, m=>`Changed to ${du(m[1])}`],
 [/^Nhắc trước (.+)$/, m=>`Reminder ${du(m[1])} before`],
 [/^Lặp (.+?), đến (.+?): (\d+) lần$/, m=>`Repeats ${du(m[1])}, until ${m[2]}: ${m[3]} times`],
 [/^Thêm minh chứng cho (.+)$/, m=>`Add proof for ${m[1]}`],
 [/^Màu (.+)$/, m=>`${du('Màu '+m[1])}`],
 [/^Ghi chú: (.+)$/, m=>`Note: ${m[1]}`],
 [/^Năm (\d{4})$/, m=>`Year ${m[1]}`],
 [/^(\d+) tệp$/, m=>`${m[1]} file${m[1]==='1'?'':'s'}`],
 [/^(\d+) ảnh$/, m=>`${m[1]} photo${m[1]==='1'?'':'s'}`],
 [/^Có (\d+) tệp không chuyển được\.$/, m=>`${m[1]} file(s) could not be imported.`],
 [/^Vision board thêm (\d+) mục\.$/, m=>`${m[1]} items added to the vision board.`],
 [/^Và (\d+) tệp khác$/, m=>`And ${m[1]} more files`],
 [/^Đã chuyển (\d+) ngày, (\d+) tệp\.$/, m=>`${m[1]} days and ${m[2]} files imported.`]
];
// Dịch một câu: tra nguyên câu, rồi tra mẫu, rồi thay các cụm đã biết nằm bên trong
let DAI=null;const tuDai=()=>DAI||(DAI=[...Object.keys(VI),...(typeof TEN_EN!=='undefined'?Object.keys(TEN_EN):[])].filter(k=>k.trim().length>=7).sort((a,b)=>b.length-a.length));
const nghia=k=>VI[k]!==undefined?VI[k]:(typeof TEN_EN!=='undefined'&&TEN_EN[k]);
function du(s){const k=String(s).trim();if(!k)return s;
 if(VI[k]!==undefined)return VI[k];
 if(typeof TEN_EN!=='undefined'&&TEN_EN[k]!==undefined)return TEN_EN[k];
 for(const[re,f]of RX){const m=k.match(re);if(m)return f(m)}
 let out=k,hit=false;
 for(const d of tuDai())if(out.includes(d)){out=out.split(d).join(nghia(d));hit=true}
 return hit?out:k}
function ten(x){const k=String(x).trim();return (typeof TEN_EN!=='undefined'&&TEN_EN[k])||VI[k]||k}
// Chạy trên màn hình
let LANG='vi';
// Những chỗ chứa chữ của người dùng thì không dịch
const BO='#qtx,#vtx,.nd,.txt,#note,#found,.bai h3,.bai .ab,[data-b],[data-bai] h3,#bcau,#hx span,textarea,input';
const ATT=['placeholder','title','aria-label'];
// Chỉ dịch mỗi chỗ một lần: nếu không, một bản dịch chứa lại chữ gốc sẽ chạy vòng vô tận
const DAXONG=new WeakMap();
function tnode(n){const v=n.nodeValue;if(!v||!v.trim())return;
 if(DAXONG.get(n)===v)return;
 const p=n.parentNode;if(!p||/SCRIPT|STYLE|TEXTAREA/.test(p.nodeName))return;
 if(p.closest&&p.closest(BO))return;
 const k=v.trim(),r=du(k);if(r!==k){const moi=v.replace(k,r);DAXONG.set(n,moi);n.nodeValue=moi}else DAXONG.set(n,v)}
function tatt(e,a){const v=e.getAttribute&&e.getAttribute(a);if(!v||!v.trim())return;
 let d=DAXONG.get(e);if(d&&d[a]===v)return;
 const r=du(v);if(!d){d={};DAXONG.set(e,d)}
 if(r!==v){d[a]=r;e.setAttribute(a,r)}else d[a]=v}
function dich(root){if(LANG!=='en'||!root)return;
 if(root.nodeType===3)return tnode(root);
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);for(let n;n=w.nextNode();)tnode(n);
 const L=root.querySelectorAll?[root,...root.querySelectorAll('*')]:[];
 for(const e of L)for(const a of ATT)tatt(e,a)}
function batLang(l){LANG=l;document.documentElement.lang=l==='en'?'en':'vi';
 if(l==='en'){dich(document.body);document.title='2027 Notebook'}}
new MutationObserver(ms=>{if(LANG!=='en')return;
 for(const m of ms){
  if(m.type==='characterData')tnode(m.target);
  else if(m.type==='attributes')tatt(m.target,m.attributeName);
  else for(const n of m.addedNodes)dich(n)}
}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATT});
