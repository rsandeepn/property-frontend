import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';
import { agentGuard } from './core/guards/agent.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./../features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'agent/register',
    loadComponent: () =>
      import('./features/auth/register/agent-register.component').then(
        (m) => m.AgentRegisterComponent,
      ),
  },
  {
    path: 'properties',
    loadComponent: () =>
      import('./features/property/pages/property-list/property-list.component').then(
        (m) => m.PropertyListComponent,
      ),
  },
  {
    path: 'properties/:slug',
    loadComponent: () =>
      import('./features/property/pages/property-detail/property-detail.component').then(
        (m) => m.PropertyDetailComponent,
      ),
  },
  {
    path: 'admin/dashboard',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./features/admin/pages/admin-dashboard/admin-dashboard.component').then(
        (m) => m.AdminDashboardComponent,
      ),
  },
  {
    path: 'agent/dashboard',
    canActivate: [agentGuard],
    loadComponent: () => import('./../features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () => import('./../features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'admin/agents/pending',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./features/admin/pages/pending-agents/pending-agents.component').then(
        (m) => m.PendingAgentsComponent,
      ),
  },
  {
    path: 'admin/properties/pending',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./features/admin/pages/pending-properties/pending-properties.component').then(
        (m) => m.PendingPropertiesComponent,
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
