import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from './api.config';

export interface Enrollment {
  id?: number;
  studentId: number;
  courseId: number;
  studentName?: string;
  courseTitle?: string;
  enrolledAt?: string;
}

@Injectable({ providedIn: 'root' })
export class EnrollmentsService {
  private http = inject(HttpClient);
  private url = `${API_BASE_URL}/enrollments`;

  getAll() {
    return this.http.get<Enrollment[]>(this.url);
  }

  create(enrollment: Enrollment) {
    return this.http.post<Enrollment>(this.url, enrollment);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
