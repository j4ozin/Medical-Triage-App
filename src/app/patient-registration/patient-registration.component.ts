import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { InfermedicaApiService, Patient } from '../services/infermedica-api.service';

@Component({
  selector: 'app-patient-registration',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="container py-5">
      <div class="row justify-content-center">
        <div class="col-lg-8">
          <div class="card">
            <div class="card-header">
              <h3 class="mb-0">
                <i class="fas fa-user-plus me-2"></i>
                Cadastro do Paciente
              </h3>
            </div>
            <div class="card-body p-4">
              <form [formGroup]="patientForm" (ngSubmit)="onSubmit()">
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label for="name" class="form-label">Nome Completo *</label>
                    <input 
                      type="text" 
                      class="form-control" 
                      id="name"
                      formControlName="name"
                      [class.is-invalid]="patientForm.get('name')?.invalid && patientForm.get('name')?.touched"
                      placeholder="Digite o nome completo">
                    <div class="invalid-feedback" *ngIf="patientForm.get('name')?.invalid && patientForm.get('name')?.touched">
                      Nome é obrigatório
                    </div>
                  </div>

                  <div class="col-md-3 mb-3">
                    <label for="age" class="form-label">Idade *</label>
                    <input 
                      type="number" 
                      class="form-control" 
                      id="age"
                      formControlName="age"
                      [class.is-invalid]="patientForm.get('age')?.invalid && patientForm.get('age')?.touched"
                      placeholder="Idade"
                      min="0" max="120">
                    <div class="invalid-feedback" *ngIf="patientForm.get('age')?.invalid && patientForm.get('age')?.touched">
                      <span *ngIf="patientForm.get('age')?.errors?.['required']">Idade é obrigatória</span>
                      <span *ngIf="patientForm.get('age')?.errors?.['min']">Idade deve ser maior que 0</span>
                      <span *ngIf="patientForm.get('age')?.errors?.['max']">Idade deve ser menor que 120</span>
                    </div>
                  </div>

                  <div class="col-md-3 mb-3">
                    <label for="sex" class="form-label">Sexo *</label>
                    <select 
                      class="form-select" 
                      id="sex"
                      formControlName="sex"
                      [class.is-invalid]="patientForm.get('sex')?.invalid && patientForm.get('sex')?.touched">
                      <option value="">Selecione</option>
                      <option value="male">Masculino</option>
                      <option value="female">Feminino</option>
                    </select>
                    <div class="invalid-feedback" *ngIf="patientForm.get('sex')?.invalid && patientForm.get('sex')?.touched">
                      Sexo é obrigatório
                    </div>
                  </div>
                </div>

                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label for="email" class="form-label">E-mail</label>
                    <input 
                      type="email" 
                      class="form-control" 
                      id="email"
                      formControlName="email"
                      [class.is-invalid]="patientForm.get('email')?.invalid && patientForm.get('email')?.touched"
                      placeholder="exemplo@email.com">
                    <div class="invalid-feedback" *ngIf="patientForm.get('email')?.invalid && patientForm.get('email')?.touched">
                      Digite um e-mail válido
                    </div>
                  </div>

                  <div class="col-md-6 mb-3">
                    <label for="phone" class="form-label">Telefone</label>
                    <input 
                      type="tel" 
                      class="form-control" 
                      id="phone"
                      formControlName="phone"
                      placeholder="(11) 99999-9999">
                  </div>
                </div>

                <div class="mb-4">
                  <div class="alert alert-info">
                    <i class="fas fa-info-circle me-2"></i>
                    <strong>Informação:</strong> Os dados coletados são utilizados exclusivamente para 
                    triagem médica e são tratados com máxima confidencialidade.
                  </div>
                </div>

                <div class="d-flex justify-content-between">
                  <button type="button" class="btn btn-secondary" (click)="goBack()">
                    <i class="fas fa-arrow-left me-2"></i>
                    Voltar
                  </button>
                  <button 
                    type="submit" 
                    class="btn btn-primary"
                    [disabled]="patientForm.invalid || isLoading">
                    <span *ngIf="isLoading" class="spinner-border spinner-border-sm me-2"></span>
                    <i *ngIf="!isLoading" class="fas fa-arrow-right me-2"></i>
                    Continuar para Sintomas
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .card {
      border: none;
      box-shadow: 0 0 20px rgba(0,0,0,0.1);
    }
    
    .form-control:focus, .form-select:focus {
      border-color: #667eea;
      box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
    }
    
    .alert-info {
      border-color: #667eea;
      background-color: rgba(102, 126, 234, 0.1);
      color: #495057;
    }
  `]
})
export class PatientRegistrationComponent implements OnInit {
  patientForm!: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private infermedicaService: InfermedicaApiService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  private initializeForm(): void {
    this.patientForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      age: ['', [Validators.required, Validators.min(0), Validators.max(120)]],
      sex: ['', Validators.required],
      email: ['', [Validators.email]],
      phone: ['']
    });
  }

  onSubmit(): void {
    if (this.patientForm.valid) {
      this.isLoading = true;

      // Simular delay de processamento
      setTimeout(() => {
        const patientData = this.patientForm.value;
        
        // Criar paciente
        const patient = this.infermedicaService.createPatient(patientData);
        
        // Criar sessão de triagem
        const session = this.infermedicaService.createTriageSession(patient);
        
        // Navegar para seleção de sintomas
        this.router.navigate(['/symptom-selection', patient.id]);
        
        this.isLoading = false;
      }, 1000);
    } else {
      // Marcar todos os campos como touched para mostrar erros
      this.markFormGroupTouched();
    }
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  private markFormGroupTouched(): void {
    Object.keys(this.patientForm.controls).forEach(key => {
      const control = this.patientForm.get(key);
      control?.markAsTouched();
    });
  }
}
