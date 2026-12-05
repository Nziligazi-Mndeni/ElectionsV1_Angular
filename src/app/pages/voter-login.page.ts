import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { apiErrorMessage } from '../shared/api-error';

@Component({
  selector: 'app-voter-login',
  templateUrl: './voter-login.page.html',
  standalone: false,
})
export class VoterLoginPage implements OnInit {
  idNumber = '';
  error = '';
  closedMessage = '';
  loading = false;

  constructor(private readonly auth: AuthService, private readonly router: Router) {}

  ngOnInit(): void {
    this.auth.currentElection().subscribe({
      next: result => {
        this.closedMessage = result.isOpen ? '' : (result.message ?? 'Voting is currently closed');
      },
      error: error => { this.error = apiErrorMessage(error); },
    });
  }

  login(): void {
    this.error = '';
    this.loading = true;
    this.auth.voterLogin(this.idNumber.trim()).subscribe({
      next: () => {
        this.loading = false;
        void this.router.navigate(['/vote']);
      },
      error: error => {
        this.loading = false;
        this.error = apiErrorMessage(error);
      },
    });
  }
}
