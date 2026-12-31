import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Enrollment, EnrollmentsService } from './enrollments.service';
import { Student, StudentsService } from './students.service';
import { Course, CoursesService } from './courses.service';

@Component({
  selector: 'app-enrollments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div style="max-width:850px;margin:30px auto;font-family:sans-serif">
      <h2>تسجيلات الطلاب في الدورات</h2>

      <form (ngSubmit)="add()" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px">
        <select [(ngModel)]="studentId" name="studentId" required style="padding:8px;flex:1;min-width:200px">
          <option [ngValue]="0" disabled>اختر الطالب</option>
          @for (s of students; track s.id) {
            <option [ngValue]="s.id">{{ s.fullName }}</option>
          }
        </select>

        <select [(ngModel)]="courseId" name="courseId" required style="padding:8px;flex:1;min-width:200px">
          <option [ngValue]="0" disabled>اختر الدورة</option>
          @for (c of courses; track c.id) {
            <option [ngValue]="c.id">{{ c.title }}</option>
          }
        </select>

        <button type="submit" style="padding:8px 14px">تسجيل</button>
      </form>

      @if (error) {
        <p style="color:#c00">{{ error }}</p>
      }

      <table border="1" cellpadding="8" cellspacing="0" width="100%">
        <thead>
          <tr>
            <th>الطالب</th>
            <th>الدورة</th>
            <th>تاريخ التسجيل</th>
            <th>إجراءات</th>
          </tr>
        </thead>
        <tbody>
          @for (e of enrollments; track e.id) {
            <tr>
              <td>{{ e.studentName || ('#' + e.studentId) }}</td>
              <td>{{ e.courseTitle || ('#' + e.courseId) }}</td>
              <td>{{ e.enrolledAt ? (e.enrolledAt | date:'shortDate') : '-' }}</td>
              <td>
                <button (click)="remove(e.id!)">إلغاء التسجيل</button>
              </td>
            </tr>
          } @empty {
            <tr><td colspan="4" align="center">لا توجد تسجيلات بعد</td></tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class EnrollmentsComponent implements OnInit {
  private enrollmentsService = inject(EnrollmentsService);
  private studentsService = inject(StudentsService);
  private coursesService = inject(CoursesService);

  enrollments: Enrollment[] = [];
  students: Student[] = [];
  courses: Course[] = [];

  studentId = 0;
  courseId = 0;
  error = '';

  ngOnInit() {
    this.loadLookups();
    this.loadEnrollments();
  }

  loadLookups() {
    this.studentsService.getAll().subscribe({
      next: (data) => (this.students = data),
      error: () => (this.error = 'تعذر تحميل قائمة الطلاب'),
    });
    this.coursesService.getAll().subscribe({
      next: (data) => (this.courses = data),
      error: () => (this.error = 'تعذر تحميل قائمة الدورات'),
    });
  }

  loadEnrollments() {
    this.error = '';
    this.enrollmentsService.getAll().subscribe({
      next: (data) => (this.enrollments = data),
      error: () => (this.error = 'تعذر تحميل التسجيلات'),
    });
  }

  add() {
    if (!this.studentId || !this.courseId) return;
    this.error = '';

    this.enrollmentsService
      .create({ studentId: this.studentId, courseId: this.courseId })
      .subscribe({
        next: () => {
          this.studentId = 0;
          this.courseId = 0;
          this.loadEnrollments();
        },
        error: () => (this.error = 'فشل تسجيل الطالب في الدورة'),
      });
  }

  remove(id: number) {
    this.enrollmentsService.delete(id).subscribe({
      next: () => this.loadEnrollments(),
      error: () => (this.error = 'فشل إلغاء التسجيل'),
    });
  }
}
