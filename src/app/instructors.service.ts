import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from './api.config';

export interface Instructor {
  id?: number;
  fullName: string;
  email?: string;
  specialty?: string;
}

@Injectable({ providedIn: 'root' })
export class InstructorsService {
  private http = inject(HttpClient);
  private url = `${API_BASE_URL}/instructors`;

  getAll() {
    return this.http.get<Instructor[]>(this.url);
  }

  create(instructor: Instructor) {
    return this.http.post<Instructor>(this.url, instructor);
  }

  update(id: number, instructor: Instructor) {
    return this.http.put<void>(`${this.url}/${id}`, instructor);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
