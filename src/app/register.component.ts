import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div style="max-width:380px;margin:60px auto;font-family:sans-serif">
      <h2>إنشاء حساب</h2>
      <form (ngSubmit)="submit()">
        <div style="margin-bottom:10px">
          <input type="text" [(ngModel)]="fullName" name="fullName" placeholder="Full Name" required style="width:100%;padding:8px" />
        </div>
        <div style="margin-bottom:10px">
          <input type="email" [(ngModel)]="email" name="email" placeholder="Email" required style="width:100%;padding:8px" />
        </div>
        <div style="margin-bottom:10px">
          <input type="password" [(ngModel)]="password" name="password" placeholder="Password" required style="width:100%;padding:8px" />
        </div>
        <button type="submit" [disabled]="loading" style="width:100%;padding:10px">
          {{ loading ? '...جاري الإنشاء' : 'إنشاء حساب' }}
        </button>
      </form>
      @if (error) {
        <p style="color:#c00;margin-top:10px">{{ error }}</p>
      }
      <p style="margin-top:12px">
        لديك حساب؟ <a routerLink="/login">تسجيل الدخول</a>
      </p>
    </div>
  `,
})
export class RegisterComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  fullName = '';
  email = '';
  password = '';
  loading = false;
  error = '';

  submit() {
    this.loading = true;
    this.error = '';
    this.auth.register(this.fullName, this.email, this.password).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/courses']);
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'تعذر إنشاء الحساب';
      },
    });
  }
}
