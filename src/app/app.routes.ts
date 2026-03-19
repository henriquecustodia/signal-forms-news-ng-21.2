import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '1-debounce-blur', pathMatch: 'full' },
  { path: '1-debounce-blur', loadComponent: () => import('./pages/1-debounce-blur/debounce-blur').then(m => m.DebounceBlur) },
  { path: '2-provide-signal-forms-config', loadComponent: () => import('./pages/2-provide-signal-forms-config/provide-signal-forms-config').then(m => m.ProvideSignalFormsConfig) },
  { path: '3-focus-bound-control', loadComponent: () => import('./pages/3-focus-bound-control/focus-bound-control').then(m => m.FocusBoundControl) },
  { path: '4-submission-api', loadComponent: () => import('./pages/4-submission-api/submission-api').then(m => m.SubmissionApi) },
  { path: '5-form-root', loadComponent: () => import('./pages/5-form-root/form-root').then(m => m.FormRoot) },
  { path: '6-signal-form-control', loadComponent: () => import('./pages/6-signal-form-control/signal-form-control').then(m => m.SignalFormControlPage) },
  { path: '7-compat-form', loadComponent: () => import('./pages/7-compat-form/compat-form').then(m => m.CompatFormPage) }
];
