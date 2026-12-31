import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from './api.config';

export interface Course {
  id?: number;
  title: string;
  description?: string;
  price?: number;
  instructorId?: number | null;
}

@Injectable({ providedIn: 'root' })
export class CoursesService {
  private http = inject(HttpClient);
  private url = `${API_BASE_URL}/courses`;

  getAll() {
    return this.http.get<Course[]>(this.url);
  }

  create(course: Course) {
    return this.http.post<Course>(this.url, course);
  }

  update(id: number, course: Course) {
    return this.http.put<void>(`${this.url}/${id}`, course);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
