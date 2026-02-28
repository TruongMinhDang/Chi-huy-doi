import { Question, LibraryItem } from './types';

export const MOCK_QUESTIONS: Question[] = [
  // 30 Câu trắc nghiệm (2 điểm mỗi câu - Ví dụ)
  ...Array.from({ length: 30 }, (_, i) => ({
    id: `mcq-${i + 1}`,
    question: `Câu hỏi trắc nghiệm số ${i + 1}: Nội dung kiến thức về lịch sử Đội TNTP Hồ Chí Minh và các quy định của Điều lệ Đội?`,
    options: ["Đáp án A", "Đáp án B", "Đáp án C", "Đáp án D"],
    correctAnswer: 0,
    type: 'multiple-choice' as const,
    points: 1.5 // Giả sử tổng 60 điểm cho 39 câu
  })),
  // 9 Câu kỹ năng (Ví dụ)
  ...Array.from({ length: 9 }, (_, i) => ({
    id: `skill-${i + 1}`,
    question: `Câu hỏi kỹ năng số ${i + 1}: Nhận diện và giải mật thư Morse/Semaphore hoặc kỹ năng dã ngoại?`,
    options: ["Kết quả 1", "Kết quả 2", "Kết quả 3", "Kết quả 4"],
    correctAnswer: 1,
    type: 'skill' as const,
    points: i < 5 ? 2 : 1.5 // Phân bổ điểm cho đủ 60
  }))
];

export const LIBRARY_DATA: LibraryItem[] = [
  {
    id: 'morse',
    title: 'Mật thư Morse',
    description: 'Hệ thống chấm và gạch để truyền tin.',
    icon: 'MessageSquare',
    content: 'Bảng mã Morse bao gồm các ký tự được mã hóa bằng các chấm (.) và gạch (-)...'
  },
  {
    id: 'semaphore',
    title: 'Truyền tin Semaphore',
    description: 'Sử dụng cờ hiệu để truyền tin tầm xa.',
    icon: 'Flag',
    content: 'Semaphore là phương pháp truyền tin bằng hai lá cờ cầm tay...'
  },
  {
    id: 'signs',
    title: 'Dấu đường',
    description: 'Các ký hiệu hướng dẫn khi hành quân dã ngoại.',
    icon: 'Compass',
    content: 'Dấu đường giúp các đội viên nhận biết hướng đi, nguy hiểm...'
  },
  {
    id: 'stars',
    title: 'Chòm sao',
    description: 'Nhận diện các chòm sao chính để xác định phương hướng.',
    icon: 'Star',
    content: 'Cách xác định sao Bắc Đẩu, chòm sao Đại Hùng...'
  }
];
