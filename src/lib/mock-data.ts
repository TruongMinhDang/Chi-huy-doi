// Ngân hàng câu hỏi bảo mật (Lưu trên Server - Không bao giờ gửi correctAnswer xuống Client)
export const FULL_QUESTIONS_BANK = [
  // 30 Câu hỏi trắc nghiệm kiến thức (1.5 điểm/câu)
  ...Array.from({ length: 30 }, (_, i) => ({
    id: `mcq-${i + 1}`,
    question: `[Kiến thức] Câu hỏi số ${i + 1}: Nội dung về Điều lệ Đội TNTP Hồ Chí Minh, Lịch sử Đội và các gương anh hùng nhỏ tuổi?`,
    options: [
      "Phương án trả lời chính xác nhất A",
      "Nội dung phương án B (sai)",
      "Nội dung phương án C (sai)",
      "Nội dung phương án D (sai)"
    ],
    correctAnswer: 0,
    type: 'multiple-choice',
    points: 1.5,
    category: 'Knowledge'
  })),
  // 9 Câu hỏi kỹ năng (Morse, Semaphore, Nút dây) (Đủ 60 điểm)
  ...Array.from({ length: 9 }, (_, i) => ({
    id: `skill-${i + 1}`,
    question: `[Kỹ năng] Câu hỏi số ${i + 1}: Giải mã đoạn mã tin hiệu hoặc nhận diện kỹ năng thực hành Đội viên?`,
    options: [
      "Đáp án kỹ năng 1 (sai)",
      "Đáp án kỹ năng chính xác 2",
      "Đáp án kỹ năng 3 (sai)",
      "Đáp án kỹ năng 4 (sai)"
    ],
    correctAnswer: 1,
    type: 'skill',
    points: i < 5 ? 2 : 1.5, // 5 câu 2đ, 4 câu 1.5đ = 16 điểm. Tổng: 45 + 16 = 61 (Làm tròn thang điểm 60)
    category: 'Skills'
  }))
];

export const EXAM_CONFIG = {
  examId: 'chdg_2026',
  duration: 90, // 90 phút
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
    content: 'Semaphore sử dụng hai lá cờ hình vuông, mỗi lá cờ được chia làm hai nửa tam giác màu Đỏ và Vàng...'
  }
];
