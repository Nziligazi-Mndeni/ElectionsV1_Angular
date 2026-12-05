import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RouteReuseStrategy } from '@angular/router';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular/lazy';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { AuthInterceptor } from './auth/auth.interceptor';
import { AdminPage } from './pages/admin.page';
import { ResultsPage } from './pages/results.page';
import { StaffLoginPage } from './pages/staff-login.page';
import { StaffRegisterPage } from './pages/staff-register.page';
import { VotePage } from './pages/vote.page';
import { VoterLoginPage } from './pages/voter-login.page';

@NgModule({
  declarations: [
    AppComponent,
    AdminPage,
    ResultsPage,
    StaffLoginPage,
    StaffRegisterPage,
    VotePage,
    VoterLoginPage,
  ],
  imports: [BrowserModule, CommonModule, FormsModule, HttpClientModule, IonicModule.forRoot(), AppRoutingModule],
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
