import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Course, CoursesService } from './courses.service';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div style="max-width:800px;margin:30px auto;font-family:sans-serif">
      <h2>الدورات التدريبية</h2>

      <form (ngSubmit)="save()" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px">
        <input [(ngModel)]="form.title" name="title" placeholder="اسم الدورة" required style="padding:8px;flex:1;min-width:180px" />
        <input [(ngModel)]="form.description" name="description" placeholder="الوصف" style="padding:8px;flex:2;min-width:200px" />
        <input type="number" [(ngModel)]="form.price" name="price" placeholder="السعر" style="padding:8px;width:110px" />
        <button type="submit" style="padding:8px 14px">{{ editingId ? 'تحديث' : 'إضافة' }}</button>
        @if (editingId) {
          <button type="button" (click)="reset()" style="padding:8px 14px">إلغاء</button>
        }
      </form>

      @if (error) {
        <p style="color:#c00">{{ error }}</p>
      }

      <table border="1" cellpadding="8" cellspacing="0" width="100%">
        <thead>
          <tr>
            <th>العنوان</th>
            <th>الوصف</th>
            <th>السعر</th>
            <th>إجراءات</th>
          </tr>
        </thead>
        <tbody>
          @for (c of courses; track c.id) {
            <tr>
              <td>{{ c.title }}</td>
              <td>{{ c.description || '-' }}</td>
              <td>{{ c.price ?? '-' }}</td>
              <td>
                <button (click)="startEdit(c)">تعديل</button>
                <button (click)="remove(c.id!)" style="margin-inline-start:6px">حذف</button>
              </td>
            </tr>
          } @empty {
            <tr><td colspan="4" align="center">لا توجد دورات بعد</td></tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class CoursesComponent implements OnInit {
  private service = inject(CoursesService);

  courses: Course[] = [];
  form: Course = { title: '', description: '', price: undefined };
  editingId: number | null = null;
  error = '';

  ngOnInit() {
    this.load();
  }

  load() {
    this.error = '';
    this.service.getAll().subscribe({
      next: (data) => (this.courses = data),
      error: () => (this.error = 'تعذر تحميل الدورات'),
    });
  }

  save() {
    if (!this.form.title.trim()) return;
    this.error = '';

    if (this.editingId !== null) {
      this.service.update(this.editingId, this.form).subscribe({
        next: () => {
          this.reset();
          this.load();
        },
        error: () => (this.error = 'فشل تحديث الدورة'),
      });
    } else {
      this.service.create(this.form).subscribe({
        next: () => {
          this.reset();
          this.load();
        },
        error: () => (this.error = 'فشل إضافة الدورة'),
      });
    }
  }

  startEdit(c: Course) {
    this.editingId = c.id ?? null;
    this.form = { title: c.title, description: c.description ?? '', price: c.price };
  }

  remove(id: number) {
    this.service.delete(id).subscribe({
      next: () => this.load(),
      error: () => (this.error = 'فشل حذف الدورة'),
    });
  }

  reset() {
    this.editingId = null;
    this.form = { title: '', description: '', price: undefined };
  }
}
