import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./landing/landing.component').then(m => m.LandingComponent)
  },
  {
    path: 'patient-registration',
    loadComponent: () => import('./patient-registration/patient-registration.component').then(m => m.PatientRegistrationComponent)
  },
  {
    path: 'symptom-selection/:patientId',
    loadComponent: () => import('./symptom-selection/symptom-selection.component').then(m => m.SymptomSelectionComponent)
  },
  {
    path: 'report/:sessionId',
    loadComponent: () => import('./report-generation/report-generation.component').then(m => m.ReportGenerationComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
