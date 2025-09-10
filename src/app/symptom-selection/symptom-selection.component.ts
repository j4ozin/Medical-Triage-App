import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { InfermedicaApiService, Symptom, TriageSession } from '../services/infermedica-api.service';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';

@Component({
  selector: 'app-symptom-selection',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="container py-5">
      <div class="row justify-content-center">
        <div class="col-lg-10">
          <div class="card">
            <div class="card-header">
              <h3 class="mb-0">
                <i class="fas fa-stethoscope me-2"></i>
                Seleção de Sintomas
              </h3>
              <p class="mb-0 mt-2 text-muted" *ngIf="currentSession">
                Paciente: <strong>{{ currentSession.patient.name }}</strong>
              </p>
            </div>
            <div class="card-body p-4">
              
              <!-- Busca de Sintomas -->
              <div class="mb-4">
                <label for="symptomSearch" class="form-label">
                  <i class="fas fa-search me-2"></i>
                  Buscar Sintomas
                </label>
                <div class="autocomplete-container">
                  <input 
                    type="text" 
                    class="form-control" 
                    id="symptomSearch"
                    formControlName="symptomSearch"
                    placeholder="Digite um sintoma (ex: dor de cabeça, febre, náusea...)"
                    (input)="onSearchInput($event)"
                    (focus)="showDropdown = true">
                  
                  <!-- Dropdown de sugestões -->
                  <div class="autocomplete-dropdown" *ngIf="showDropdown && filteredSymptoms.length > 0">
                    <div 
                      class="autocomplete-item"
                      *ngFor="let symptom of filteredSymptoms; trackBy: trackBySymptomId"
                      (click)="selectSymptom(symptom)"
                      [class.active]="selectedIndex === filteredSymptoms.indexOf(symptom)">
                      <i class="fas fa-plus-circle text-primary me-2"></i>
                      {{ symptom.name }}
                      <small class="text-muted ms-2">({{ symptom.category }})</small>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Sintomas Selecionados -->
              <div class="mb-4" *ngIf="selectedSymptoms.length > 0">
                <h5>
                  <i class="fas fa-list-check me-2"></i>
                  Sintomas Selecionados ({{ selectedSymptoms.length }})
                </h5>
                <div class="selected-symptoms">
                  <div 
                    class="symptom-tag" 
                    *ngFor="let symptom of selectedSymptoms; trackBy: trackBySymptomId">
                    {{ symptom.name }}
                    <button 
                      type="button" 
                      class="remove-btn"
                      (click)="removeSymptom(symptom)"
                      title="Remover sintoma">
                      ×
                    </button>
                  </div>
                </div>
              </div>

              <!-- Mensagem quando não há sintomas -->
              <div class="alert alert-info" *ngIf="selectedSymptoms.length === 0">
                <i class="fas fa-info-circle me-2"></i>
                <strong>Como usar:</strong> Digite na caixa de busca acima para encontrar e selecionar os sintomas apresentados pelo paciente.
              </div>

              <!-- Informações adicionais -->
              <div class="mb-4" *ngIf="selectedSymptoms.length > 0">
                <div class="alert alert-warning">
                  <i class="fas fa-exclamation-triangle me-2"></i>
                  <strong>Importante:</strong> Certifique-se de adicionar todos os sintomas relevantes antes de prosseguir para o diagnóstico.
                </div>
              </div>

              <!-- Loading -->
              <div class="loading-spinner" *ngIf="isSearching">
                <div class="spinner-border text-primary" role="status">
                  <span class="visually-hidden">Buscando sintomas...</span>
                </div>
              </div>

              <!-- Botões de navegação -->
              <div class="d-flex justify-content-between">
                <button type="button" class="btn btn-secondary" (click)="goBack()">
                  <i class="fas fa-arrow-left me-2"></i>
                  Voltar ao Cadastro
                </button>
                <button 
                  type="button" 
                  class="btn btn-primary"
                  [disabled]="selectedSymptoms.length === 0 || isProcessing"
                  (click)="proceedToDiagnosis()">
                  <span *ngIf="isProcessing" class="spinner-border spinner-border-sm me-2"></span>
                  <i *ngIf="!isProcessing" class="fas fa-diagnoses me-2"></i>
                  Solicitar Diagnóstico
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .autocomplete-container {
      position: relative;
    }
    
    .autocomplete-dropdown {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      background: white;
      border: 1px solid #ddd;
      border-radius: 0 0 10px 10px;
      max-height: 300px;
      overflow-y: auto;
      z-index: 1000;
      box-shadow: 0 4px 6px rgba(0,0,0,.1);
    }
    
    .autocomplete-item {
      padding: 12px 15px;
      cursor: pointer;
      border-bottom: 1px solid #f8f9fa;
      transition: background-color 0.2s;
    }
    
    .autocomplete-item:hover {
      background-color: #f8f9fa;
    }
    
    .autocomplete-item.active {
      background-color: #667eea;
      color: white;
    }
    
    .autocomplete-item.active .text-muted {
      color: rgba(255,255,255,0.8) !important;
    }
    
    .selected-symptoms {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    
    .symptom-tag {
      display: inline-flex;
      align-items: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 8px 15px;
      border-radius: 20px;
      font-size: 0.9rem;
      animation: fadeIn 0.3s ease-in;
    }
    
    .remove-btn {
      background: none;
      border: none;
      color: white;
      margin-left: 8px;
      cursor: pointer;
      font-weight: bold;
      font-size: 1.2rem;
      line-height: 1;
      transition: transform 0.2s;
    }
    
    .remove-btn:hover {
      transform: scale(1.2);
    }
    
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    .loading-spinner {
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 20px;
    }
  `]
})
export class SymptomSelectionComponent implements OnInit {
  symptomForm!: FormGroup;
  currentSession: TriageSession | null = null;
  selectedSymptoms: Symptom[] = [];
  filteredSymptoms: Symptom[] = [];
  showDropdown = false;
  selectedIndex = -1;
  isSearching = false;
  isProcessing = false;
  searchTimeout: any;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private infermedicaService: InfermedicaApiService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.loadCurrentSession();
    this.setupSearchListener();
  }

  private initializeForm(): void {
    this.symptomForm = this.fb.group({
      symptomSearch: ['']
    });
  }

  private loadCurrentSession(): void {
    this.currentSession = this.infermedicaService.getCurrentSession();
    if (this.currentSession) {
      this.selectedSymptoms = [...this.currentSession.symptoms];
    }
  }

  private setupSearchListener(): void {
    // Listener para teclas de navegação
    document.addEventListener('keydown', (event) => {
      if (this.showDropdown && this.filteredSymptoms.length > 0) {
        switch (event.key) {
          case 'ArrowDown':
            event.preventDefault();
            this.selectedIndex = Math.min(this.selectedIndex + 1, this.filteredSymptoms.length - 1);
            break;
          case 'ArrowUp':
            event.preventDefault();
            this.selectedIndex = Math.max(this.selectedIndex - 1, -1);
            break;
          case 'Enter':
            event.preventDefault();
            if (this.selectedIndex >= 0) {
              this.selectSymptom(this.filteredSymptoms[this.selectedIndex]);
            }
            break;
          case 'Escape':
            this.hideDropdown();
            break;
        }
      }
    });

    // Listener para cliques fora do dropdown
    document.addEventListener('click', (event) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.autocomplete-container')) {
        this.hideDropdown();
      }
    });
  }

  onSearchInput(event: any): void {
    const query = event.target.value.trim();
    
    // Limpar timeout anterior
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }

    if (query.length >= 2) {
      this.isSearching = true;
      this.showDropdown = true;
      this.selectedIndex = -1;

      // Debounce da busca
      this.searchTimeout = setTimeout(() => {
        this.infermedicaService.searchSymptoms(query).subscribe({
          next: (symptoms) => {
            // Filtrar sintomas já selecionados
            this.filteredSymptoms = symptoms.filter(symptom => 
              !this.selectedSymptoms.some(selected => selected.id === symptom.id)
            );
            this.isSearching = false;
          },
          error: (error) => {
            console.error('Erro ao buscar sintomas:', error);
            this.filteredSymptoms = [];
            this.isSearching = false;
          }
        });
      }, 300);
    } else {
      this.hideDropdown();
    }
  }

  selectSymptom(symptom: Symptom): void {
    if (!this.selectedSymptoms.some(s => s.id === symptom.id)) {
      this.selectedSymptoms.push(symptom);
      this.updateSession();
    }
    
    // Limpar busca e esconder dropdown
    this.symptomForm.get('symptomSearch')?.setValue('');
    this.hideDropdown();
  }

  removeSymptom(symptom: Symptom): void {
    this.selectedSymptoms = this.selectedSymptoms.filter(s => s.id !== symptom.id);
    this.updateSession();
  }

  private updateSession(): void {
    if (this.currentSession) {
      this.infermedicaService.updateCurrentSession({
        symptoms: [...this.selectedSymptoms]
      });
    }
  }

  private hideDropdown(): void {
    this.showDropdown = false;
    this.filteredSymptoms = [];
    this.selectedIndex = -1;
    this.isSearching = false;
  }

  proceedToDiagnosis(): void {
    if (this.selectedSymptoms.length === 0 || !this.currentSession) {
      return;
    }

    this.isProcessing = true;

    // Preparar dados para diagnóstico
    const diagnosisRequest = {
      sex: this.currentSession.patient.sex,
      age: { value: this.currentSession.patient.age },
      evidence: this.selectedSymptoms.map(symptom => ({
        id: symptom.id,
        choice_id: 'present' as const
      }))
    };

    // Solicitar diagnóstico
    this.infermedicaService.getDiagnosis(diagnosisRequest).subscribe({
      next: (diagnosis) => {
        // Atualizar sessão com diagnóstico
        this.infermedicaService.completeSession(diagnosis);
        
        // Navegar para relatório
        this.router.navigate(['/report', this.currentSession!.id]);
        
        this.isProcessing = false;
      },
      error: (error) => {
        console.error('Erro ao obter diagnóstico:', error);
        this.isProcessing = false;
        // Aqui você poderia mostrar uma mensagem de erro para o usuário
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/patient-registration']);
  }

  trackBySymptomId(index: number, symptom: Symptom): string {
    return symptom.id;
  }
}
