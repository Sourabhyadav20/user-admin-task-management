import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { adminGuard } from './guards/admin-guard';
import { LoginComponent } from './auth/login/login';
import { RegisterComponent } from './auth/register/register';
import { DashboardComponent as AdminDashboard } from './admin/dashboard/dashboard';
import { Users } from './admin/users/users';
import { AddUserComponent } from "./admin/add-user/add-user";
import { EditUserComponent } from './admin/edit-user/edit-user';
import { DashboardComponent as UserDashboard } from './user/dashboard/dashboard';
import { ProfileComponent } from './user/profile/profile';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'register',
    component: RegisterComponent
  },




  // Admin Routes
  {
    path: 'admin/dashboard',
    component: AdminDashboard,
    canActivate: [authGuard, adminGuard]
  },

  {
    path: 'admin/users',
    component: Users,
    canActivate: [authGuard, adminGuard]
  },

  {
    path: 'admin/add-user',
    component: AddUserComponent,
    canActivate: [authGuard, adminGuard]
  },

  {
    path: 'admin/edit-user/:id',
    component: EditUserComponent,
    canActivate: [authGuard, adminGuard]
  },





  
  // User Routes
  {
    path: 'user/dashboard',
    component: UserDashboard,
    canActivate: [authGuard]
  },

  {
    path: 'user/profile',
    component: ProfileComponent,
    canActivate: [authGuard]
  },

  {
    path: '**',
    redirectTo: 'login'
  }

];
