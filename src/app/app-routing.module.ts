import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { roleGuard } from './auth/role.guard';
import { AdminPage } from './pages/admin.page';
import { ResultsPage } from './pages/results.page';
import { StaffLoginPage } from './pages/staff-login.page';
import { StaffRegisterPage } from './pages/staff-register.page';
import { VotePage } from './pages/vote.page';
import { VoterLoginPage } from './pages/voter-login.page';

const routes: Routes = [
  { path: 'voter-login', component: VoterLoginPage },
  { path: 'staff-login', component: StaffLoginPage },
  { path: 'staff-register', component: StaffRegisterPage },
  {
    path: 'vote',
    component: VotePage,
    canActivate: [roleGuard],
    data: { role: 'voter' },
  },
  {
    path: 'results',
    component: ResultsPage,
    canActivate: [roleGuard],
    data: { role: 'regional_counter' },
  },
  {
    path: 'admin',
    component: AdminPage,
    canActivate: [roleGuard],
    data: { role: 'systems_admin' },
  },
  {
    path: '',
    redirectTo: 'voter-login',
    pathMatch: 'full'
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes)
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
