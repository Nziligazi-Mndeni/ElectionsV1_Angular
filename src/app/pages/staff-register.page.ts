import { Component } from '@angular/core';
import { AuthService } from '../auth/auth.service';
import { apiErrorMessage } from '../shared/api-error';

@Component({
  selector: 'app-staff-register',
  templateUrl: './staff-register.page.html',
  standalone: false,
})
export class StaffRegisterPage {
  email = '';
  password = '';
  region = '';
  message = '';
  error = '';

  constructor(private readonly auth: AuthService) {}

  register(): void {
    this.error = '';
    this.message = '';
    this.auth.staffRegister(this.email, this.password, this.region).subscribe({
      next: result => {
        this.message = (result as { message?: string }).message ?? 'Registration submitted for approval.';
      },
      error: error => { this.error = apiErrorMessage(error); },
    });
  }
}
