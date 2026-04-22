import { request } from 'umi';
import type { Course, Instructor } from './courseTyping';

export async function getCourses(
  params?: {
    name?: string;
    instructor?: string;
    status?: string;
    // for sorting
    _sort?: string;
    _order?: 'asc' | 'desc';
  },
  options?: { [key: string]: any },
) {
  return request<{
    data: Course[];
    /** 列表的内容总数 */
    total?: number;
    success?: boolean;
  }>('/api/courses', {
    method: 'GET',
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function getInstructors(options?: { [key: string]: any }) {
    return request<{
        data: Instructor[];
        success?: boolean;
    }>('/api/instructors', {
      method: 'GET',
      ...(options || {}),
    });
}

export async function addCourse(body: Omit<Course, 'id'>, options?: { [key: string]: any }) {
  return request<{
    data: Course;
    success?: boolean;
    errorMessage?: string;
  }>('/api/courses', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

export async function updateCourse(id: number, body: Partial<Omit<Course, 'id'>>, options?: { [key:string]: any }) {
    return request<{
        data: Course;
        success?: boolean;
        errorMessage?: string;
    }>(`/api/courses/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        data: body,
        ...(options || {}),
    });
}

export async function deleteCourse(id: number, options?: { [key: string]: any }) {
    return request<{
        success?: boolean;
        errorMessage?: string;
    }>(`/api/courses/${id}`, {
        method: 'DELETE',
        ...(options || {}),
    });
}