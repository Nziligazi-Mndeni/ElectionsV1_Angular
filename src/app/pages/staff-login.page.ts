import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { apiErrorMessage } from '../shared/api-error';

@Component({
  selector: 'app-staff-login',
  templateUrl: './staff-login.page.html',
  standalone: false,
})
export class StaffLoginPage {
  email = '';
  password = '';
  error = '';
  loading = false;

  constructor(private readonly auth: AuthService, private readonly router: Router) {}

  login(): void {
    this.error = '';
    this.loading = true;
    this.auth.staffLogin(this.email, this.password).subscribe({
      next: result => {
        this.loading = false;
        void this.router.navigate([result.role === 'systems_admin' ? '/admin' : '/results']);
      },
      error: error => {
        this.loading = false;
        this.error = apiErrorMessage(error);
      },
    });
  }
}
