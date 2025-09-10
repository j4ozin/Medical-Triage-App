import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { InfermedicaApiService, TriageSession } from '../services/infermedica-api.service';

@Component({
  selector: 'app-report-generation',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container py-5" *ngIf="session">
      <div class="row justify-content-center">
        <div class="col-lg-10">
          
          <!-- Header com botões de ação -->
          <div class="d-flex justify-content-between align-items-center mb-4">
            <h2>
              <i class="fas fa-file-medical-alt text-primary me-2"></i>
              Relatório de Triagem Médica
            </h2>
            <div class="btn-group">
              <button type="button" class="btn btn-outline-primary" (click)="printReport()">
                <i class="fas fa-print me-2"></i>
                Imprimir
              </button>
              <button type="button" class="btn btn-primary" (click)="downloadReport()">
                <i class="fas fa-download me-2"></i>
                Download PDF
              </button>
            </div>
          </div>

          <!-- Relatório -->
          <div class="report-container" #reportContent>
            
            <!-- Cabeçalho do Relatório -->
            <div class="report-header">
              <div class="row">
                <div class="col-6">
                  <h3 class="text-primary">TRIAGEM MÉDICA</h3>
                  <p class="mb-0">Sistema de Análise Preliminar</p>
                </div>
                <div class="col-6 text-end">
                  <p class="mb-1"><strong>Data:</strong> {{ session.createdAt | date:'dd/MM/yyyy HH:mm' }}</p>
                  <p class="mb-1"><strong>ID da Sessão:</strong> {{ session.id }}</p>
                  <p class="mb-0"><strong>Status:</strong> 
                    <span class="badge bg-success">Completo</span>
                  </p>
                </div>
              </div>
            </div>

            <!-- Dados do Paciente -->
            <div class="section mb-4">
              <h4 class="section-title">
                <i class="fas fa-user me-2"></i>
                Dados do Paciente
              </h4>
              <div class="row">
                <div class="col-md-6">
                  <table class="table table-borderless">
                    <tr>
                      <td><strong>Nome:</strong></td>
                      <td>{{ session.patient.name }}</td>
                    </tr>
                    <tr>
                      <td><strong>Idade:</strong></td>
                      <td>{{ session.patient.age }} anos</td>
                    </tr>
                    <tr>
                      <td><strong>Sexo:</strong></td>
                      <td>{{ session.patient.sex === 'male' ? 'Masculino' : 'Feminino' }}</td>
                    </tr>
                  </table>
                </div>
                <div class="col-md-6" *ngIf="session.patient.email || session.patient.phone">
                  <table class="table table-borderless">
                    <tr *ngIf="session.patient.email">
                      <td><strong>E-mail:</strong></td>
                      <td>{{ session.patient.email }}</td>
                    </tr>
                    <tr *ngIf="session.patient.phone">
                      <td><strong>Telefone:</strong></td>
                      <td>{{ session.patient.phone }}</td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>

            <!-- Sintomas Relatados -->
            <div class="section mb-4">
              <h4 class="section-title">
                <i class="fas fa-list-check me-2"></i>
                Sintomas Relatados ({{ session.symptoms.length }})
              </h4>
              <div class="symptoms-grid">
                <div 
                  class="symptom-item" 
                  *ngFor="let symptom of session.symptoms">
                  <i class="fas fa-check-circle text-success me-2"></i>
                  {{ symptom.name }}
                  <small class="text-muted ms-2">({{ symptom.category }})</small>
                </div>
              </div>
            </div>

            <!-- Análise Diagnóstica -->
            <div class="section mb-4" *ngIf="session.diagnosis">
              <h4 class="section-title">
                <i class="fas fa-diagnoses me-2"></i>
                Análise Diagnóstica
              </h4>
              
              <div class="alert alert-warning mb-3">
                <i class="fas fa-exclamation-triangle me-2"></i>
                <strong>Importante:</strong> Esta análise é apenas uma sugestão baseada em IA e não substitui a avaliação médica profissional.
              </div>

              <div class="diagnosis-results">
                <h5 class="mb-3">Possíveis Condições (ordenadas por probabilidade):</h5>
                
                <div class="condition-list">
                  <div 
                    class="condition-item"
                    *ngFor="let condition of session.diagnosis.conditions; let i = index"
                    [class]="getConditionClass(condition.probability)">
                    
                    <div class="condition-header">
                      <div class="condition-rank">#{{ i + 1 }}</div>
                      <div class="condition-info">
                        <h6 class="condition-name mb-1">{{ condition.common_name }}</h6>
                        <small class="condition-technical">{{ condition.name }}</small>
                      </div>
                      <div class="condition-probability">
                        <span class="probability-value">{{ (condition.probability * 100) | number:'1.1-1' }}%</span>
                        <div class="progress" style="width: 100px; height: 8px;">
                          <div 
                            class="progress-bar" 
                            [style.width.%]="condition.probability * 100"
                            [class]="getProgressBarClass(condition.probability)">
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Recomendações -->
            <div class="section mb-4">
              <h4 class="section-title">
                <i class="fas fa-clipboard-list me-2"></i>
                Recomendações Médicas
              </h4>
              
              <div class="recommendations">
                <div class="recommendation-item high-priority">
                  <i class="fas fa-user-md me-2"></i>
                  <strong>Avaliação Médica:</strong> 
                  Recomenda-se consulta médica presencial para confirmação diagnóstica e definição de tratamento apropriado.
                </div>
                
                <div class="recommendation-item medium-priority" *ngIf="hasHighProbabilityCondition()">
                  <i class="fas fa-clock me-2"></i>
                  <strong>Urgência:</strong> 
                  Devido à alta probabilidade de certas condições, busque atendimento médico em até 24 horas.
                </div>
                
                <div class="recommendation-item low-priority">
                  <i class="fas fa-notes-medical me-2"></i>
                  <strong>Monitoramento:</strong> 
                  Continue monitorando os sintomas e procure atendimento imediato se houver piora do quadro.
                </div>
              </div>
            </div>

            <!-- Observações Técnicas -->
            <div class="section">
              <h4 class="section-title">
                <i class="fas fa-info-circle me-2"></i>
                Observações Técnicas
              </h4>
              
              <div class="technical-notes">
                <p><strong>Metodologia:</strong> Análise baseada em algoritmos de inteligência artificial da plataforma Infermedica.</p>
                <p><strong>Limitações:</strong> Este relatório não considera histórico médico completo, exames físicos ou laboratoriais.</p>
                <p><strong>Validade:</strong> Este relatório é válido apenas para triagem inicial e não constitui diagnóstico médico definitivo.</p>
                <p><strong>Confidencialidade:</strong> Todas as informações são tratadas com sigilo médico conforme legislação vigente.</p>
              </div>
            </div>

            <!-- Rodapé -->
            <div class="report-footer text-center mt-4 pt-3 border-top">
              <p class="mb-1">Relatório gerado automaticamente pelo Sistema de Triagem Médica</p>
              <p class="text-muted small mb-0">
                Data de geração: {{ currentDate | date:'dd/MM/yyyy HH:mm:ss' }}
              </p>
            </div>
          </div>

          <!-- Botões de navegação -->
          <div class="d-flex justify-content-between mt-4">
            <button type="button" class="btn btn-secondary" (click)="startNewTriage()">
              <i class="fas fa-plus me-2"></i>
              Nova Triagem
            </button>
            <button type="button" class="btn btn-outline-primary" (click)="goHome()">
              <i class="fas fa-home me-2"></i>
              Página Inicial
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Loading -->
    <div class="container py-5" *ngIf="!session">
      <div class="row justify-content-center">
        <div class="col-12 text-center">
          <div class="spinner-border text-primary" style="width: 3rem; height: 3rem;"></div>
          <p class="mt-3">Carregando relatório...</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .report-container {
      background: white;
      border-radius: 15px;
      padding: 40px;
      box-shadow: 0 5px 15px rgba(0,0,0,.08);
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }
    
    .report-header {
      border-bottom: 2px solid #e9ecef;
      padding-bottom: 20px;
      margin-bottom: 30px;
    }
    
    .section-title {
      color: #495057;
      border-bottom: 1px solid #dee2e6;
      padding-bottom: 10px;
      margin-bottom: 20px;
    }
    
    .symptoms-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 10px;
    }
    
    .symptom-item {
      padding: 8px 12px;
      background: #f8f9fa;
      border-radius: 8px;
      border-left: 3px solid #28a745;
    }
    
    .condition-list {
      space-y: 15px;
    }
    
    .condition-item {
      border: 1px solid #dee2e6;
      border-radius: 10px;
      padding: 15px;
      margin-bottom: 15px;
      transition: all 0.2s ease;
    }
    
    .condition-item.high-probability {
      border-color: #dc3545;
      background: rgba(220, 53, 69, 0.05);
    }
    
    .condition-item.medium-probability {
      border-color: #ffc107;
      background: rgba(255, 193, 7, 0.05);
    }
    
    .condition-item.low-probability {
      border-color: #6c757d;
      background: rgba(108, 117, 125, 0.05);
    }
    
    .condition-header {
      display: flex;
      align-items: center;
      gap: 15px;
    }
    
    .condition-rank {
      background: #667eea;
      color: white;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 0.9rem;
    }
    
    .condition-info {
      flex: 1;
    }
    
    .condition-name {
      font-weight: 600;
      color: #495057;
    }
    
    .condition-technical {
      color: #6c757d;
      font-style: italic;
    }
    
    .condition-probability {
      text-align: center;
    }
    
    .probability-value {
      font-weight: bold;
      font-size: 1.1rem;
      color: #495057;
    }
    
    .progress-bar.bg-danger {
      background-color: #dc3545 !important;
    }
    
    .progress-bar.bg-warning {
      background-color: #ffc107 !important;
    }
    
    .progress-bar.bg-secondary {
      background-color: #6c757d !important;
    }
    
    .recommendations {
      space-y: 10px;
    }
    
    .recommendation-item {
      padding: 12px 15px;
      border-radius: 8px;
      margin-bottom: 10px;
    }
    
    .recommendation-item.high-priority {
      background: rgba(220, 53, 69, 0.1);
      border-left: 4px solid #dc3545;
    }
    
    .recommendation-item.medium-priority {
      background: rgba(255, 193, 7, 0.1);
      border-left: 4px solid #ffc107;
    }
    
    .recommendation-item.low-priority {
      background: rgba(23, 162, 184, 0.1);
      border-left: 4px solid #17a2b8;
    }
    
    .technical-notes p {
      margin-bottom: 8px;
      font-size: 0.9rem;
      color: #6c757d;
    }
    
    .report-footer {
      color: #6c757d;
      font-size: 0.9rem;
    }
    
    @media print {
      .btn-group, .d-flex:last-child {
        display: none !important;
      }
      
      .report-container {
        box-shadow: none;
        padding: 20px;
      }
    }
  `]
})
export class ReportGenerationComponent implements OnInit {
  session: TriageSession | null = null;
  currentDate = new Date();

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private infermedicaService: InfermedicaApiService
  ) {}

  ngOnInit(): void {
    this.loadSession();
  }

  private loadSession(): void {
    // Para esta demonstração, vamos usar a sessão atual
    // Em um cenário real, você buscaria a sessão pelo ID da rota
    this.session = this.infermedicaService.getCurrentSession();
    
    if (!this.session || !this.session.diagnosis) {
      // Se não há sessão ou diagnóstico, redirecionar para início
      this.router.navigate(['/']);
    }
  }

  getConditionClass(probability: number): string {
    if (probability >= 0.7) return 'high-probability';
    if (probability >= 0.4) return 'medium-probability';
    return 'low-probability';
  }

  getProgressBarClass(probability: number): string {
    if (probability >= 0.7) return 'bg-danger';
    if (probability >= 0.4) return 'bg-warning';
    return 'bg-secondary';
  }

  hasHighProbabilityCondition(): boolean {
    if (!this.session?.diagnosis?.conditions) return false;
    return this.session.diagnosis.conditions.some(condition => condition.probability >= 0.7);
  }

  printReport(): void {
    window.print();
  }

  downloadReport(): void {
    // Implementação simplificada - em produção você usaria uma biblioteca como jsPDF
    const reportContent = document.querySelector('.report-container') as HTMLElement;
    if (reportContent) {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>Relatório de Triagem - ${this.session?.patient.name}</title>
              <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                .report-container { max-width: 100%; }
                .section-title { color: #495057; border-bottom: 1px solid #dee2e6; padding-bottom: 10px; }
                .condition-item { border: 1px solid #ddd; padding: 15px; margin: 10px 0; }
                .recommendation-item { padding: 10px; margin: 10px 0; border-left: 4px solid #007bff; }
                table { border-collapse: collapse; width: 100%; }
                td { padding: 5px 10px; }
              </style>
            </head>
            <body>
              ${reportContent.innerHTML}
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.print();
      }
    }
  }

  startNewTriage(): void {
    this.router.navigate(['/patient-registration']);
  }

  goHome(): void {
    this.router.navigate(['/']);
  }
}
