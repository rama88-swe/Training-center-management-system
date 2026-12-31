import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Student, StudentsService } from './students.service';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div style="max-width:800px;margin:30px auto;font-family:sans-serif">
      <h2>الطلاب</h2>

      <form (ngSubmit)="save()" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px">
        <input [(ngModel)]="form.name" name="name" placeholder="الاسم الكامل" required style="padding:8px;flex:1;min-width:180px" />
        <input type="email" [(ngModel)]="form.email" name="email" placeholder="البريد الإلكتروني" style="padding:8px;flex:1;min-width:180px" />
        <input [(ngModel)]="form.major" name="major" placeholder="رقم الهاتف" style="padding:8px;flex:1;min-width:150px" />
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
            <th>الهاتف</th>
            <th>إجراءات</th>
          </tr>
        </thead>
        <tbody>
          @for (s of students; track s.id) {
            <tr>
              <td>{{ s.name }}</td>
              <td>{{ s.email || '-' }}</td>
              <td>{{ s.major || '-' }}</td>
              <td>
                <button (click)="startEdit(s)">تعديل</button>
                <button (click)="remove(s.id!)" style="margin-inline-start:6px">حذف</button>
              </td>
            </tr>
          } @empty {
            <tr><td colspan="4" align="center">لا يوجد طلاب بعد</td></tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class StudentsComponent implements OnInit {
  private service = inject(StudentsService);

  students: Student[] = [];
  form: Student = { name: '', email: '', major: '', phone: '' };
  editingId: number | null = null;
  error = '';

  ngOnInit() {
    this.load();
  }

  load() {
    this.error = '';
    this.service.getAll().subscribe({
      next: (data) => (this.students = data),
      error: () => (this.error = 'تعذر تحميل الطلاب'),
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
        error: () => (this.error = 'فشل تحديث الطالب'),
      });
    } else {
      this.service.create(this.form).subscribe({
        next: () => {
          this.reset();
          this.load();
        },
        error: () => (this.error = 'فشل إضافة الطالب'),
      });
    }
  }

  startEdit(s: Student) {
    this.editingId = s.id ?? null;
this.form = {
  name: s.name,
  email: s.email ?? '',
  phone: s.phone ?? '',
  major: s.major ?? ''
};  }

  remove(id: number) {
    this.service.delete(id).subscribe({
      next: () => this.load(),
      error: () => (this.error = 'فشل حذف الطالب'),
    });
  }

  reset() {
  this.editingId = null;
  this.form = {
    name: '',
    email: '',
    phone: '',
    major: ''
  };
}

}
