// File này chứa dữ liệu gốc bao gồm cả correctAnswer. 
// Trong thực tế, bạn sẽ nhập cái này vào Firestore BANK_QUESTIONS.

export const FULL_QUESTIONS_BANK = [
  // 30 Câu trắc nghiệm (1.5 điểm/câu)
  ...Array.from({ length: 30 }, (_, i) => ({
    id: `mcq-${i + 1}`,
    question: `Câu hỏi kiến thức số ${i + 1}: Nội dung về lịch sử Đội TNTP Hồ Chí Minh?`,
    options: ["Phương án A", "Phương án B", "Phương án C", "Phương án D"],
    correctAnswer: 0,
    type: 'multiple-choice',
    points: 1.5
  })),
  // 9 Câu kỹ năng (Phần còn lại để đủ 60 điểm)
  ...Array.from({ length: 9 }, (_, i) => ({
    id: `skill-${i + 1}`,
    question: `Câu hỏi kỹ năng số ${i + 1}: Giải mật thư hoặc nhận diện nút dây?`,
    options: ["Đáp án 1", "Đáp án 2", "Đáp án 3", "Đáp án 4"],
    correctAnswer: 1,
    type: 'skill',
    points: i < 5 ? 2 : 1.5
  }))
];

export const EXAM_CONFIG = {
  examId: 'chdg_2026',
  duration: 90,
  isActive: true,
  totalPoints: 60
};