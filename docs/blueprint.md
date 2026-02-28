# **App Name**: Đội Trưởng Tài Ba 2026

## Core Features:

- Định danh và Đăng nhập: Học sinh nhập Họ tên và Lớp/Chi đội, sau đó hệ thống sử dụng Firebase Anonymous Authentication để bắt đầu phiên thi, tạo danh tính tạm thời mà không yêu cầu email hay mật khẩu.
- Hiển thị câu hỏi thi: Đọc 39 câu hỏi từ collection 'DeThi' trong Cloud Firestore và hiển thị chúng cho học sinh theo thứ tự, mỗi câu hỏi có các lựa chọn đáp án tương ứng.
- Thanh tiến độ làm bài: Một thanh tiến độ cố định ở đầu màn hình, tự động cập nhật phần trăm hoàn thành dựa trên số câu hỏi đã trả lời, mang lại cái nhìn tổng quan về tiến trình làm bài.
- Tương tác chọn đáp án: Cung cấp hiệu ứng phản hồi mượt mà, chẳng hạn như làm sáng hoặc thay đổi kiểu thẻ câu hỏi/đáp án khi học sinh chọn một lựa chọn.
- Nộp bài và lưu kết quả: Khi học sinh hoàn thành và nộp bài, ghi lại toàn bộ kết quả bài làm (bao gồm các đáp án đã chọn và thông tin định danh ban đầu) vào collection 'KetQuaThi' trong Cloud Firestore.
- Hiệu ứng chúc mừng khi hoàn thành: Sau khi học sinh nộp bài thành công, hiển thị hiệu ứng động chúc mừng vui nhộn và tích cực, tạo cảm giác hoàn thành và khích lệ.

## Style Guidelines:

- Bảng màu lấy cảm hứng từ năng lượng và sự tươi sáng của tuổi trẻ Đội viên. Màu chủ đạo là một sắc cam san hô sống động (hex: #E85E30) để tạo cảm giác năng động và nổi bật, tương phản tốt với nền sáng.
- Màu nền ứng dụng là một tông kem rất nhạt với một chút ánh cam ấm áp (hex: #F5F1F0), giữ cho giao diện luôn thoáng đãng và dễ chịu.
- Màu nhấn là một tông tím hồng raspberry trầm (hex: #B82E95), được dùng để làm nổi bật các yếu tố tương tác hoặc các thông báo quan trọng, tạo điểm nhấn thu hút và độc đáo.
- Sử dụng phông chữ 'Inter' (sans-serif) cho cả tiêu đề và nội dung. 'Inter' mang lại vẻ ngoài hiện đại, sạch sẽ và dễ đọc, phù hợp với các thiết bị đa dạng và lứa tuổi Đội viên.
- Sử dụng bộ icon vector đơn giản, rõ ràng, hiện đại để tăng tính dễ hiểu và tối ưu hóa trải nghiệm trên các kích thước màn hình khác nhau. Các biểu tượng nên có phong cách đồng nhất và màu sắc tươi sáng.
- Bố cục thân thiện, tập trung vào nội dung câu hỏi để giảm thiểu sự phân tâm. Các câu hỏi và đáp án được trình bày trong các 'card' rõ ràng. Thanh tiến độ được neo cố định ở trên cùng để dễ dàng theo dõi.
- Áp dụng các hiệu ứng chuyển động mượt mà và tinh tế: hiệu ứng highlight khi chọn đáp án, transition khi chuyển câu hỏi, và hoạt ảnh chúc mừng nổi bật khi nộp bài.