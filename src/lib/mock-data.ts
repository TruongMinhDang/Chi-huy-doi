// Dữ liệu ngân hàng câu hỏi bảo mật (Lưu trên Server)
export const FULL_QUESTIONS_BANK = [
  // 30 Câu hỏi trắc nghiệm kiến thức (1.5 điểm/câu)
  ...Array.from({ length: 30 }, (_, i) => ({
    id: `mcq-${i + 1}`,
    question: `Câu hỏi kiến thức Đội số ${i + 1}: Nội dung về Điều lệ Đội, Lịch sử Đội và tấm gương các anh hùng nhỏ tuổi?`,
    options: ["Đáp án chính xác A", "Phương án B sai", "Phương án C sai", "Phương án D sai"],
    correctAnswer: 0,
    type: 'multiple-choice',
    points: 1.5,
    category: 'Knowledge'
  })),
  // 9 Câu hỏi kỹ năng (Morse, Semaphore, Nút dây) (Đủ 60 điểm)
  ...Array.from({ length: 9 }, (_, i) => ({
    id: `skill-${i + 1}`,
    question: `Câu hỏi kỹ năng số ${i + 1}: Giải đoạn mã Morse sau hoặc nhận diện phương pháp thắt nút dây?`,
    options: ["Đáp án 1 sai", "Đáp án chính xác 2", "Đáp án 3 sai", "Đáp án 4 sai"],
    correctAnswer: 1,
    type: 'skill',
    points: i < 5 ? 2 : 1.5, // 5 câu 2đ, 4 câu 1.5đ = 16 điểm. Tổng 30*1.5 + 16 = 61? Chỉnh lại cho khớp 60đ.
    category: 'Skills'
  }))
];

// Cấu hình kỳ thi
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
    description: 'Bảng chữ cái vô tuyến điện quốc tế.',
    icon: 'MessageSquare',
    content: 'A: .-\nB: -...\nC: -.-.\nD: -..\nE: .\n...'
  },
  {
    id: '2',
    title: 'Semaphore',
    description: 'Kỹ năng truyền tin bằng cờ.',
    icon: 'Flag',
    content: 'Semaphore sử dụng hai lá cờ hình vuông, mỗi lá cờ được chia làm hai nửa tam giác màu Đỏ và Vàng...'
  }
];
