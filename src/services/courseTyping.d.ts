export type Course = {
  id: number;
  name: string;
  instructor: string;
  studentCount: number;
  status: 'Đang mở' | 'Đã kết thúc' | 'Tạm dừng';
  description?: string;
};

export type Instructor = {
  id: number;
  name: string;
};