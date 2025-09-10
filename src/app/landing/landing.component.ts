import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="hero-section">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6">
            <div class="hero-content">
              <h1>Triagem Médica Inteligente</h1>
              <p class="lead">
                Sistema avançado de triagem médica que utiliza inteligência artificial 
                para análise preliminar de sintomas e geração de relatórios para profissionais de saúde.
              </p>
              <div class="d-flex gap-3">
                <a routerLink="/patient-registration" class="btn btn-primary btn-lg">
                  <i class="fas fa-user-plus me-2"></i>
                  Iniciar Triagem
                </a>
                <button class="btn btn-outline-light btn-lg">
                  <i class="fas fa-info-circle me-2"></i>
                  Saiba Mais
                </button>
              </div>
            </div>
          </div>
          <div class="col-lg-6">
            <div class="hero-image text-center">
              <i class="fas fa-heartbeat" style="font-size: 15rem; opacity: 0.3;"></i>
            </div>
          </div>
        </div>
      </div>
    </div>

    <section class="py-5">
      <div class="container">
        <div class="row text-center mb-5">
          <div class="col-12">
            <h2 class="h1 mb-4">Como Funciona</h2>
            <p class="lead text-muted">
              Processo simples e rápido para triagem médica eficiente
            </p>
          </div>
        </div>

        <div class="row g-4">
          <div class="col-md-4">
            <div class="card h-100 text-center">
              <div class="card-body p-4">
                <div class="mb-3">
                  <i class="fas fa-user-edit text-primary" style="font-size: 3rem;"></i>
                </div>
                <h5 class="card-title">1. Cadastro do Paciente</h5>
                <p class="card-text">
                  Cadastre as informações básicas do paciente de forma rápida e segura.
                </p>
              </div>
            </div>
          </div>

          <div class="col-md-4">
            <div class="card h-100 text-center">
              <div class="card-body p-4">
                <div class="mb-3">
                  <i class="fas fa-stethoscope text-primary" style="font-size: 3rem;"></i>
                </div>
                <h5 class="card-title">2. Seleção de Sintomas</h5>
                <p class="card-text">
                  Selecione os sintomas apresentados usando nosso sistema de autocomplete inteligente.
                </p>
              </div>
            </div>
          </div>

          <div class="col-md-4">
            <div class="card h-100 text-center">
              <div class="card-body p-4">
                <div class="mb-3">
                  <i class="fas fa-file-medical-alt text-primary" style="font-size: 3rem;"></i>
                </div>
                <h5 class="card-title">3. Relatório Médico</h5>
                <p class="card-text">
                  Gere um relatório completo com análise de sintomas e possíveis diagnósticos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-light py-5">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6">
            <h2 class="h1 mb-4">Tecnologia Avançada</h2>
            <div class="mb-4">
              <h5><i class="fas fa-brain text-primary me-2"></i>Inteligência Artificial</h5>
              <p>Utiliza a API Infermedica para análise precisa de sintomas e sugestões de diagnóstico.</p>
            </div>
            <div class="mb-4">
              <h5><i class="fas fa-shield-alt text-primary me-2"></i>Segurança</h5>
              <p>Todos os dados são tratados com máxima segurança e confidencialidade médica.</p>
            </div>
            <div class="mb-4">
              <h5><i class="fas fa-clock text-primary me-2"></i>Rapidez</h5>
              <p>Triagem rápida e eficiente, otimizando o tempo de atendimento médico.</p>
            </div>
          </div>
          <div class="col-lg-6 text-center">
            <i class="fas fa-laptop-medical text-primary" style="font-size: 12rem; opacity: 0.7;"></i>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero-section {
      min-height: 100vh;
    }
    
    .card {
      transition: transform 0.2s ease-in-out;
    }
    
    .card:hover {
      transform: translateY(-5px);
    }
  `]
})
export class LandingComponent {}
