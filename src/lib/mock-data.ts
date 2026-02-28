
// Ngân hàng câu hỏi bảo mật (Lưu trên Server - Không gửi correctAnswer xuống Client)
export const FULL_QUESTIONS_BANK = [
  // --- 30 CÂU TRẮC NGHIỆM KIẾN THỨC (1.5 điểm/câu = 45 điểm) ---
  {
    id: 'mcq-1',
    question: "Đội TNTP Hồ Chí Minh được thành lập vào ngày tháng năm nào?",
    options: ["15/5/1941", "19/5/1941", "1/6/1941", "26/3/1931"],
    correctAnswer: 0,
    type: 'multiple-choice',
    points: 1.5,
    category: 'Kiến thức'
  },
  {
    id: 'mcq-2',
    question: "Người đội trưởng đầu tiên của Đội TNTP Hồ Chí Minh là ai?",
    options: ["Lý Tự Trọng", "Võ Thị Sáu", "Nông Văn Dền (Kim Đồng)", "Vừa A Dính"],
    correctAnswer: 2,
    type: 'multiple-choice',
    points: 1.5,
    category: 'Kiến thức'
  },
  // Các câu trắc nghiệm từ 3-30 (Mô phỏng)
  ...Array.from({ length: 28 }, (_, i) => ({
    id: `mcq-${i + 3}`,
    question: `Câu hỏi kiến thức số ${i + 3}: Nội dung về Lịch sử Đội, Điều lệ Đội và các gương anh hùng nhỏ tuổi?`,
    options: [
      "Phương án A (Đáp án đúng mẫu)",
      "Phương án B (Gây nhiễu)",
      "Phương án C (Gây nhiễu)",
      "Phương án D (Gây nhiễu)"
    ],
    correctAnswer: 0,
    type: 'multiple-choice' as const,
    points: 1.5,
    category: 'Kiến thức'
  })),

  // --- 09 CÂU KỸ NĂNG (Morse, Semaphore, Nút dây) (15 điểm) ---
  // (6 câu * 1.7đ) + (3 câu * 1.6đ) = 10.2 + 4.8 = 15 điểm
  {
    id: 'skill-1',
    question: "Trong bảng mã Morse, ký hiệu '.-' đại diện cho chữ cái nào?",
    options: ["Chữ B", "Chữ A", "Chữ N", "Chữ M"],
    correctAnswer: 1,
    type: 'skill',
    points: 1.7,
    category: 'Kỹ năng'
  },
  {
    id: 'skill-2',
    question: "Nút dây nào sau đây dùng để nối hai đầu dây có tiết diện bằng nhau?",
    options: ["Nút Thuyền chài", "Nút Ghế đơn", "Nút Dẹt", "Nút Thòng lọng"],
    correctAnswer: 2,
    type: 'skill',
    points: 1.7,
    category: 'Kỹ năng'
  },
  {
    id: 'skill-3',
    question: "Tín hiệu Semaphore: Hai tay cầm cờ dang ngang vai tạo thành một đường thẳng nằm ngang là chữ gì?",
    options: ["Chữ R", "Chữ P", "Chữ L", "Chữ B"],
    correctAnswer: 0,
    type: 'skill',
    points: 1.7,
    category: 'Kỹ năng'
  },
  ...Array.from({ length: 6 }, (_, i) => ({
    id: `skill-${i + 4}`,
    question: `Câu hỏi kỹ năng số ${i + 4}: Giải mã Morse/Semaphore hoặc nhận diện nút dây chuyên sâu?`,
    options: [
      "Đáp án kỹ năng chính xác",
      "Phương án nhiễu 1",
      "Phương án nhiễu 2",
      "Phương án nhiễu 3"
    ],
    correctAnswer: 0,
    type: 'skill' as const,
    points: i < 3 ? 1.7 : 1.6,
    category: 'Kỹ năng'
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
    content: 'Semaphore sử dụng hai lá cờ hình vuông. Vị trí các góc tương ứng với các chữ cái...'
  },
  {
    id: '3',
    title: 'Nút dây cơ bản',
    description: 'Kỹ năng thực hành nút dây trong cắm trại và dã ngoại.',
    icon: 'Star',
    content: '1. Nút Dẹt: Nối dây.\n2. Nút Thuyền Chài: Neo dây.\n3. Nút Ghế Đơn: Cứu người.'
  }
];
