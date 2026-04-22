import { Request, Response } from 'express';

// Let's define the types here as well for the mock file's self-containment
type Course = {
  id: number;
  name: string;
  instructor: string;
  studentCount: number;
  status: 'Đang mở' | 'Đã kết thúc' | 'Tạm dừng';
  description?: string;
};

type Instructor = {
    id: number;
    name: string;
};

const instructors: Instructor[] = [
    { id: 1, name: 'Trần Văn A' },
    { id: 2, name: 'Nguyễn Thị B' },
    { id: 3, name: 'Lê Văn C' },
    { id: 4, name: 'Phạm Thị D' },
    { id: 5, name: 'Hoàng Văn E' },
];

let courses: Course[] = [
  { id: 1, name: 'Lập trình ReactJS', instructor: 'Nguyễn Thị B', studentCount: 150, status: 'Đang mở', description: 'Khóa học về ReactJS cơ bản.' },
  { id: 2, name: 'Lập trình NodeJS', instructor: 'Trần Văn A', studentCount: 100, status: 'Đang mở', description: 'Khóa học về NodeJS và Express.' },
  { id: 3, name: 'Thiết kế UI/UX', instructor: 'Lê Văn C', studentCount: 200, status: 'Đã kết thúc', description: 'Khóa học về thiết kế giao diện.' },
  { id: 4, name: 'Quản trị cơ sở dữ liệu', instructor: 'Trần Văn A', studentCount: 80, status: 'Tạm dừng', description: 'Khóa học về SQL và NoSQL.' },
  { id: 5, name: 'Kiểm thử phần mềm', instructor: 'Nguyễn Thị B', studentCount: 0, status: 'Đang mở', description: 'Khóa học về kiểm thử tự động và thủ công.' },
  { id: 6, name: 'Khoa học dữ liệu với Python', instructor: 'Phạm Thị D', studentCount: 250, status: 'Đang mở', description: 'Giới thiệu về Pandas, NumPy và Matplotlib.' },
  { id: 7, name: 'Lập trình di động với Flutter', instructor: 'Hoàng Văn E', studentCount: 180, status: 'Đang mở', description: 'Xây dựng ứng dụng cho cả iOS và Android.' },
  { id: 8, name: 'DevOps cơ bản', instructor: 'Trần Văn A', studentCount: 120, status: 'Đã kết thúc', description: 'Tìm hiểu về CI/CD, Docker và Kubernetes.' },
  { id: 9, name: 'An ninh mạng cho người mới bắt đầu', instructor: 'Phạm Thị D', studentCount: 0, status: 'Tạm dừng', description: 'Các khái niệm cơ bản về an ninh mạng.' },
  { id: 10, name: 'Quản lý dự án Agile', instructor: 'Lê Văn C', studentCount: 90, status: 'Đang mở', description: 'Học về Scrum và Kanban.' },
];

const getCourses = (req: Request, res: Response) => {
  const { name, instructor, status, _sort, _order } = req.query;

  let filteredCourses = [...courses];

  if (name) {
    filteredCourses = filteredCourses.filter(course => course.name.toLowerCase().includes((name as string).toLowerCase()));
  }

  if (instructor) {
    filteredCourses = filteredCourses.filter(course => course.instructor === instructor);
  }

  if (status) {
    filteredCourses = filteredCourses.filter(course => course.status === status);
  }

  if (_sort === 'studentCount' && _order) {
    filteredCourses.sort((a, b) => {
      if (_order === 'asc') {
        return a.studentCount - b.studentCount;
      }
      return b.studentCount - a.studentCount;
    });
  }

  return res.json({
    data: filteredCourses,
    success: true,
  });
};

const addCourse = (req: Request, res: Response) => {
  const { name, instructor, studentCount, status, description } = req.body;

  if (!name || !instructor || studentCount === undefined || !status) {
    return res.status(400).json({
      success: false,
      errorMessage: 'Thông tin không hợp lệ.',
    });
  }

  if (courses.some(c => c.name.toLowerCase() === name.toLowerCase())) {
      return res.status(400).json({
          success: false,
          errorMessage: `Tên khóa học "${name}" đã tồn tại.`,
      });
  }

  const newCourse: Course = {
    id: courses.length > 0 ? Math.max(...courses.map(c => c.id)) + 1 : 1,
    name,
    instructor,
    studentCount,
    status,
    description,
  };

  courses.push(newCourse);

  return res.json({
    data: newCourse,
    success: true,
  });
};

const updateCourse = (req: Request, res: Response) => {
  const { id } = req.params;
  const courseData = req.body;

  const courseIndex = courses.findIndex(c => c.id === parseInt(id, 10));

  if (courseIndex === -1) {
    return res.status(404).json({
      success: false,
      errorMessage: 'Không tìm thấy khóa học.',
    });
  }
  
  if (courses.some(c => c.name.toLowerCase() === courseData.name.toLowerCase() && c.id !== parseInt(id, 10))) {
    return res.status(400).json({
        success: false,
        errorMessage: `Tên khóa học "${courseData.name}" đã tồn tại.`,
    });
  }

  courses[courseIndex] = { ...courses[courseIndex], ...courseData };

  return res.json({
    data: courses[courseIndex],
    success: true,
  });
};

const deleteCourse = (req: Request, res: Response) => {
  const { id } = req.params;
  const courseIndex = courses.findIndex(c => c.id === parseInt(id, 10));

  if (courseIndex === -1) {
    return res.status(404).json({
      success: false,
      errorMessage: 'Không tìm thấy khóa học.',
    });
  }

  if (courses[courseIndex].studentCount > 0) {
      return res.status(400).json({
          success: false,
          errorMessage: 'Không thể xóa khóa học đã có học viên.',
      });
  }

  courses = courses.filter(c => c.id !== parseInt(id, 10));

  return res.json({
    success: true,
  });
};

const getInstructors = (req: Request, res: Response) => {
    return res.json({
        data: instructors,
        success: true,
    });
};

export default {
  'GET /api/courses': getCourses,
  'POST /api/courses': addCourse,
  'PUT /api/courses/:id': updateCourse,
  'DELETE /api/courses/:id': deleteCourse,
  'GET /api/instructors': getInstructors,
};