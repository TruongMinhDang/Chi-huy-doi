
// Ngân hàng câu hỏi bảo mật (Lưu trên Server - Không bao giờ gửi correctAnswer xuống Client)
export const FULL_QUESTIONS_BANK = [
  // 30 Câu hỏi trắc nghiệm kiến thức (1.5 điểm/câu = 45 điểm)
  ...Array.from({ length: 30 }, (_, i) => ({
    id: `mcq-${i + 1}`,
    question: `[Kiến thức] Câu hỏi số ${i + 1}: Nội dung về Điều lệ Đội TNTP Hồ Chí Minh, Lịch sử Đội và các gương anh hùng nhỏ tuổi?`,
    options: [
      "Đáp án chính xác nhất (A)",
      "Đáp án gây nhiễu (B)",
      "Đáp án gây nhiễu (C)",
      "Đáp án gây nhiễu (D)"
    ],
    correctAnswer: 0,
    type: 'multiple-choice' as const,
    points: 1.5,
    category: 'Kiến thức'
  })),
  // 9 Câu hỏi kỹ năng (Morse, Semaphore, Nút dây) (15 điểm)
  ...Array.from({ length: 9 }, (_, i) => ({
    id: `skill-${i + 1}`,
    question: `[Kỹ năng] Câu hỏi số ${i + 1}: Giải mã đoạn mã tín hiệu Morse/Semaphore hoặc nhận diện kỹ năng thực hành Đội viên?`,
    options: [
      "Phương án nhiễu 1",
      "Đáp án kỹ năng chính xác",
      "Phương án nhiễu 2",
      "Phương án nhiễu 3"
    ],
    correctAnswer: 1,
    type: 'skill' as const,
    points: i < 6 ? 1.7 : 1.6, // (6 * 1.7) + (3 * 1.6) = 10.2 + 4.8 = 15 điểm. Tổng: 45 + 15 = 60 điểm.
    category: 'Kỹ năng'
  }))
];

export const EXAM_CONFIG = {
  examId: 'chdg_2026',
  duration: 90, // 90 phút theo yêu cầu
  isActive: true,
  totalPoints: 60
};

export const LIBRARY_DATA = [
  {
    id: '1',
    title: 'Mật mã Morse',
    description: 'Bảng chữ cái vô tuyến điện quốc tế dùng trong thông tin liên lạc.',
    icon: 'MessageSquare',
    content: 'A: .-\nB: -...\nC: -.-.\nD: -..\nE: .\nF: ..-.\nG: --.\nH: ....'
  },
  {
    id: '2',
    title: 'Semaphore',
    description: 'Kỹ năng truyền tin bằng cờ hiệu cầm tay.',
    icon: 'Flag',
    content: 'Semaphore sử dụng hai lá cờ hình vuông, mỗi lá cờ được chia làm hai nửa tam giác màu Đỏ và Vàng. Vị trí các góc tương ứng với các chữ cái...'
  },
  {
    id: '3',
    title: 'Nút dây cơ bản',
    description: 'Kỹ năng thực hành nút dây trong cắm trại và sinh hoạt dã ngoại.',
    icon: 'Star',
    content: '1. Nút Dẹt: Dùng để nối hai đầu dây có tiết diện bằng nhau.\n2. Nút Thuyền Chài: Dùng để neo dây vào cọc gỗ.\n3. Nút Ghế Đơn: Dùng để cứu người.'
  }
];
