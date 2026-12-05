import { Component, OnInit } from '@angular/core';
import { AuthService, RegionalResult } from '../auth/auth.service';
import { apiErrorMessage } from '../shared/api-error';

@Component({
  selector: 'app-results',
  templateUrl: './results.page.html',
  standalone: false,
})
export class ResultsPage implements OnInit {
  region = '';
  results: RegionalResult[] = [];
  error = '';

  constructor(private readonly auth: AuthService) {}

  ngOnInit(): void {
    this.auth.regionalResults().subscribe({
      next: response => {
        this.region = response.region;
        this.results = response.results;
      },
      error: error => { this.error = apiErrorMessage(error); },
    });
  }
}
