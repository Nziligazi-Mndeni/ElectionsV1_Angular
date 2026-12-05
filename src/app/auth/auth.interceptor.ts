import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const voterRequest = request.url.endsWith('/vote');
    const staffRequest = request.url.includes('/admin/') || request.url.endsWith('/results');
    const token = voterRequest
      ? localStorage.getItem('voterToken')
      : staffRequest
        ? localStorage.getItem('staffToken')
        : null;
    return next.handle(token
      ? request.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
      : request);
  }
}
