import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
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
            <option [ngValue]="s.id">{{ s.name }}</option>
          }
        </select>

        <select [(ngModel)]="courseId" name="courseId" required style="padding:8px;flex:1;min-width:200px">
          <option [ngValue]="0" disabled>اختر الدورة</option>
          @for (c of courses; track c.id) {
            <option [ngValue]="c.id">{{ c.title }}</option>
          }
        </select>

        <button type="submit" [disabled]="loading || !studentId || !courseId" style="padding:8px 14px">
          تسجيل
        </button>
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
                <button (click)="remove(e.id!)" [disabled]="loading">إلغاء التسجيل</button>
              </td>
            </tr>
          } @empty {
            <tr>
              <td colspan="4" align="center">
                {{ loading ? 'جاري التحميل...' : 'لا توجد تسجيلات بعد' }}
              </td>
            </tr>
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
  private cdr = inject(ChangeDetectorRef);

  enrollments: Enrollment[] = [];
  students: Student[] = [];
  courses: Course[] = [];

  studentId = 0;
  courseId = 0;
  error = '';
  loading = false;

  ngOnInit() {
    this.loadLookups();
    this.loadEnrollments();
  }

  loadLookups() {
    this.studentsService.getAll().subscribe({
      next: (data) => {
        this.students = data ?? [];
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Students lookup error:', err);
        this.error = 'تعذر تحميل قائمة الطلاب';
        this.cdr.detectChanges();
      },
    });

    this.coursesService.getAll().subscribe({
      next: (data) => {
        this.courses = data ?? [];
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Courses lookup error:', err);
        this.error = 'تعذر تحميل قائمة الدورات';
        this.cdr.detectChanges();
      },
    });
  }

  loadEnrollments() {
    this.loading = true;
    this.error = '';

    this.enrollmentsService.getAll().subscribe({
      next: (data) => {
        this.enrollments = data ?? [];
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Enrollments load error:', err);
        this.error = 'تعذر تحميل التسجيلات';
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }

  add() {
    if (!this.studentId || !this.courseId) return;
    this.loading = true;
    this.error = '';

    this.enrollmentsService
      .create({ studentId: this.studentId, courseId: this.courseId })
      .subscribe({
        next: () => {
          this.studentId = 0;
          this.courseId = 0;
          this.loadEnrollments();
        },
        error: (err) => {
          console.error('Enrollment create error:', err);
          this.error = 'فشل تسجيل الطالب في الدورة';
          this.loading = false;
          this.cdr.detectChanges();
        },
      });
  }

  remove(id: number) {
    this.loading = true;
    this.error = '';

    this.enrollmentsService.delete(id).subscribe({
      next: () => this.loadEnrollments(),
      error: (err) => {
        console.error('Enrollment delete error:', err);
        this.error = 'فشل إلغاء التسجيل';
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }
}
