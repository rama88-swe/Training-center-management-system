import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';import { AuthService } from './auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
imports: [FormsModule, RouterLink],  template: `
    <div style="max-width:380px;margin:60px auto;font-family:sans-serif">
      <h2>تسجيل الدخول</h2>
      <form (ngSubmit)="submit()">
        <div style="margin-bottom:10px">
          <input
            type="email"
            [(ngModel)]="email"
            name="email"
            placeholder="Email"
            required
            style="width:100%;padding:8px"
          />
        </div>
        <div style="margin-bottom:10px">
          <input
            type="password"
            [(ngModel)]="password"
            name="password"
            placeholder="Password"
            required
            style="width:100%;padding:8px"
          />
        </div>
        <button type="submit" [disabled]="loading" style="width:100%;padding:10px">
          {{ loading ? 'جاري الدخول...' : 'دخول' }}
        </button>


      </form>

      <p style="margin-top:12px">
        ليس لديك حساب؟ <a routerLink="/register">إنشاء حساب</a>
      </p>
      @if (error) {
        <p style="color:#c00;margin-top:10px">{{ error }}</p>
      }
    </div>


  `,
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  loading = false;
  error = '';

  submit() {
    this.loading = true;
    this.error = '';
    this.auth.login(this.email, this.password).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/courses']);
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'بيانات الدخول غير صحيحة';
      },
    });
  }
}
