import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from './api.config';

export interface Student {
  id?: number;
  name: string;
  email?: string;
  phone: string;
  major?: string;
}

@Injectable({ providedIn: 'root' })
export class StudentsService {
  private http = inject(HttpClient);
  private url = `${API_BASE_URL}/students`;

  getAll() {
    return this.http.get<Student[]>(this.url);
  }

  create(student: Student) {
    return this.http.post<Student>(this.url, student);
  }

  update(id: number, student: Student) {
    return this.http.put<void>(`${this.url}/${id}`, student);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
