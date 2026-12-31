import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Instructor, InstructorsService } from './instructors.service';

@Component({
  selector: 'app-instructors',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div style="max-width:800px;margin:30px auto;font-family:sans-serif">
      <h2>المدربون</h2>

      <form (ngSubmit)="save()" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px">
        <input [(ngModel)]="form.name" name="name" placeholder="الاسم الكامل" required style="padding:8px;flex:1;min-width:180px" />
        <input type="email" [(ngModel)]="form.email" name="email" placeholder="البريد الإلكتروني" style="padding:8px;flex:1;min-width:180px" />
        <input [(ngModel)]="form.specialization" name="specialization" placeholder="التخصص" style="padding:8px;flex:1;min-width:160px" />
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
            <th>الاسم</th>
            <th>البريد</th>
            <th>التخصص</th>
            <th>إجراءات</th>
          </tr>
        </thead>
        <tbody>
          @for (i of instructors; track i.id) {
            <tr>
              <td>{{ i.name }}</td>
              <td>{{ i.email || '-' }}</td>
              <td>{{ i.specialization || '-' }}</td>
              <td>
                <button (click)="startEdit(i)">تعديل</button>
                <button (click)="remove(i.id!)" style="margin-inline-start:6px">حذف</button>
              </td>
            </tr>
          } @empty {
            <tr><td colspan="4" align="center">لا يوجد مدربون بعد</td></tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class InstructorsComponent implements OnInit {
  private service = inject(InstructorsService);

  instructors: Instructor[] = [];
  form: Instructor = { name: '', email: '', specialization: '' };
  editingId: number | null = null;
  error = '';

  ngOnInit() {
    this.load();
  }

  load() {
    this.error = '';
    this.service.getAll().subscribe({
      next: (data) => (this.instructors = data),
      error: () => (this.error = 'تعذر تحميل المدربين'),
    });
  }

  save() {
    if (!this.form.name.trim()) return;
    this.error = '';

    if (this.editingId !== null) {
      this.service.update(this.editingId, this.form).subscribe({
        next: () => {
          this.reset();
          this.load();
        },
        error: () => (this.error = 'فشل تحديث المدرب'),
      });
    } else {
      this.service.create(this.form).subscribe({
        next: () => {
          this.reset();
          this.load();
        },
        error: () => (this.error = 'فشل إضافة المدرب'),
      });
    }
  }

  startEdit(i: Instructor) {
    this.editingId = i.id ?? null;
    this.form = { name: i.name, email: i.email ?? '', specialization: i.specialization ?? '' };
  }

  remove(id: number) {
    this.service.delete(id).subscribe({
      next: () => this.load(),
      error: () => (this.error = 'فشل حذف المدرب'),
    });
  }

  reset() {
    this.editingId = null;
    this.form = { name: '', email: '', specialization: '' };
  }
}
