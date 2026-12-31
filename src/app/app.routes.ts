import { Routes } from '@angular/router';
import { LoginComponent } from './login.component';
import { RegisterComponent } from './register.component';
import { CoursesComponent } from './courses.component';
import { InstructorsComponent } from './instructors.component';
import { StudentsComponent } from './students.component';
import { EnrollmentsComponent } from './enrollments.component';
import { authGuard } from './auth.interceptor';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'courses', component: CoursesComponent, canActivate: [authGuard] },
  { path: 'instructors', component: InstructorsComponent, canActivate: [authGuard] },
  { path: 'students', component: StudentsComponent, canActivate: [authGuard] },
  { path: 'enrollments', component: EnrollmentsComponent, canActivate: [authGuard] },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' },
];
