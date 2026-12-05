import { Component, OnInit } from '@angular/core';
import { AuthService, AuditEntry, ElectionInfo, StaffAccount } from '../auth/auth.service';
import { apiErrorMessage } from '../shared/api-error';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.page.html',
  standalone: false,
})
export class AdminPage implements OnInit {
  pendingStaff: StaffAccount[] = [];
  elections: ElectionInfo[] = [];
  auditEntries: AuditEntry[] = [];
  selectedElectionId = 0;
  results: unknown;
  adminEmail = '';
  adminPassword = '';
  electionName = '';
  startAt = '';
  endAt = '';
  message = '';
  error = '';

  constructor(private readonly auth: AuthService) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.error = '';
    this.auth.pendingStaff().subscribe({
      next: rows => { this.pendingStaff = rows; },
      error: error => { this.error = apiErrorMessage(error); },
    });
    this.auth.elections().subscribe({
      next: rows => {
        this.elections = rows;
        if (!this.selectedElectionId && rows.length) {
          this.selectedElectionId = rows[0].id;
        }
      },
      error: error => { this.error = apiErrorMessage(error); },
    });
    this.auth.auditLog().subscribe({
      next: rows => { this.auditEntries = rows; },
      error: error => { this.error = apiErrorMessage(error); },
    });
  }

  approve(id: number): void {
    this.auth.approveStaff(id).subscribe({
      next: () => { this.message = 'Staff account approved.'; this.reload(); },
      error: error => { this.error = apiErrorMessage(error); },
    });
  }

  disable(id: number): void {
    this.auth.disableStaff(id).subscribe({
      next: () => { this.message = 'Staff account disabled.'; this.reload(); },
      error: error => { this.error = apiErrorMessage(error); },
    });
  }

  setStatus(election: ElectionInfo, status: 'open' | 'closed'): void {
    this.auth.setElectionStatus(election.id, status).subscribe({
      next: () => { this.message = `Election status set to ${status}.`; this.reload(); },
      error: error => { this.error = apiErrorMessage(error); },
    });
  }

  createElection(): void {
    this.auth.createElection(
      this.electionName,
      new Date(this.startAt).toISOString(),
      new Date(this.endAt).toISOString(),
    ).subscribe({
      next: () => {
        this.message = 'Election scheduled.';
        this.electionName = '';
        this.reload();
      },
      error: error => { this.error = apiErrorMessage(error); },
    });
  }

  createAdmin(): void {
    this.auth.createAdmin(this.adminEmail, this.adminPassword).subscribe({
      next: () => {
        this.message = 'Systems administrator created.';
        this.adminEmail = '';
        this.adminPassword = '';
        this.reload();
      },
      error: error => { this.error = apiErrorMessage(error); },
    });
  }

  viewResults(): void {
    this.auth.adminResults(this.selectedElectionId).subscribe({
      next: result => { this.results = result; },
      error: error => { this.error = apiErrorMessage(error); },
    });
  }
}
