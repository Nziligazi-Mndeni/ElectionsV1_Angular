import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { apiErrorMessage } from '../shared/api-error';

@Component({
  selector: 'app-vote',
  templateUrl: './vote.page.html',
  standalone: false,
})
export class VotePage {
  candidateId = '';
  message = '';
  error = '';
  submitting = false;

  constructor(private readonly auth: AuthService, private readonly router: Router) {}

  submitVote(): void {
    this.error = '';
    this.submitting = true;
    this.auth.castVote(this.candidateId.trim()).subscribe({
      next: result => {
        this.message = result.message;
        this.submitting = false;
      },
      error: error => {
        this.error = apiErrorMessage(error);
        this.submitting = false;
      },
    });
  }

  finish(): void {
    this.auth.logout();
    void this.router.navigate(['/voter-login']);
  }
}
