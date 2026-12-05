import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

export interface LoginResponse {
  token: string;
  role?: string;
  region?: string | null;
  election?: { id: number; name: string; endAt: string };
}

export interface StaffAccount {
  id: number;
  email: string;
  role: string;
  region: string | null;
  status: string;
  createdAt: string;
}

export interface ElectionInfo {
  id: number;
  name: string;
  startAt: string;
  endAt: string;
  status: string;
}

export interface RegionalResult {
  electionId: number;
  electionName: string;
  candidateId: string;
  votes: number;
}

export interface AuditEntry {
  id: number;
  actorType: string;
  actorId: number | null;
  action: string;
  metadata: string;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private readonly http: HttpClient) {}

  voterLogin(idNumber: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(
      `${this.apiUrl}/voter/login`,
      { idNumber },
    ).pipe(tap(response => localStorage.setItem('voterToken', response.token)));
  }

  staffLogin(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/staff/login`, { email, password }).pipe(
      tap(response => {
        localStorage.setItem('staffToken', response.token);
        localStorage.setItem('staffRole', response.role ?? '');
        localStorage.setItem('staffRegion', response.region ?? '');
      }),
    );
  }

  staffRegister(email: string, password: string, region: string): Observable<unknown> {
    return this.http.post(`${this.apiUrl}/staff/register`, {
      email,
      password,
      role: 'regional_counter',
      region,
    });
  }

  createAdmin(email: string, password: string): Observable<unknown> {
    return this.http.post(`${this.apiUrl}/admin/staff`, { email, password });
  }

  currentElection(): Observable<{ isOpen: boolean; message?: string; election?: ElectionInfo }> {
    return this.http.get<{ isOpen: boolean; message?: string; election?: ElectionInfo }>(
      `${this.apiUrl}/elections/current`,
    );
  }

  castVote(candidateId: string): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.apiUrl}/vote`, { candidateId });
  }

  pendingStaff(): Observable<StaffAccount[]> {
    return this.http.get<StaffAccount[]>(`${this.apiUrl}/admin/staff?status=pending`);
  }

  approveStaff(id: number): Observable<unknown> {
    return this.http.patch(`${this.apiUrl}/admin/staff/${id}/approve`, {});
  }

  disableStaff(id: number): Observable<unknown> {
    return this.http.patch(`${this.apiUrl}/admin/staff/${id}/disable`, {});
  }

  elections(): Observable<ElectionInfo[]> {
    return this.http.get<ElectionInfo[]>(`${this.apiUrl}/admin/elections`);
  }

  createElection(name: string, startAt: string, endAt: string): Observable<unknown> {
    return this.http.post(`${this.apiUrl}/admin/elections`, { name, startAt, endAt });
  }

  setElectionStatus(id: number, status: 'open' | 'closed'): Observable<unknown> {
    return this.http.patch(`${this.apiUrl}/admin/elections/${id}/status`, { status });
  }

  auditLog(): Observable<AuditEntry[]> {
    return this.http.get<AuditEntry[]>(`${this.apiUrl}/admin/audit-log`);
  }

  adminResults(electionId: number): Observable<unknown> {
    return this.http.get(`${this.apiUrl}/admin/results?electionId=${electionId}`);
  }

  regionalResults(): Observable<{ region: string; results: RegionalResult[] }> {
    return this.http.get<{ region: string; results: RegionalResult[] }>(`${this.apiUrl}/results`);
  }

  hasRole(role: string): boolean {
    if (role === 'voter') {
      return !!localStorage.getItem('voterToken');
    }
    return localStorage.getItem('staffRole') === role && !!localStorage.getItem('staffToken');
  }

  logout(): void {
    localStorage.removeItem('voterToken');
    localStorage.removeItem('staffToken');
    localStorage.removeItem('staffRole');
    localStorage.removeItem('staffRegion');
  }
}
