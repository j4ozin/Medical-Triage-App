# DOC-SISTEMA - Medical Triage App

**Desenvolvido por:** João Basante  
**Data:** 10 de Setembro de 2025  
**Versão:** 1.0.0  

## 📋 Índice

1. [Visão Geral do Sistema](#visão-geral-do-sistema)
2. [Arquitetura do Projeto](#arquitetura-do-projeto)
3. [Componentes Implementados](#componentes-implementados)
4. [Serviços e Integração](#serviços-e-integração)
5. [Fluxo de Funcionamento](#fluxo-de-funcionamento)
6. [Tecnologias Utilizadas](#tecnologias-utilizadas)
7. [Estrutura de Arquivos](#estrutura-de-arquivos)
8. [Funcionalidades Detalhadas](#funcionalidades-detalhadas)
9. [Decisões de Design](#decisões-de-design)
10. [Considerações de Segurança](#considerações-de-segurança)

---

## 1. Visão Geral do Sistema

O **Medical Triage App** é um sistema web desenvolvido em Angular que realiza triagem médica automatizada utilizando inteligência artificial. O objetivo principal é fornecer uma análise preliminar de sintomas médicos e gerar relatórios estruturados para análise posterior por profissionais de saúde.

### Objetivos do Sistema:
- Automatizar o processo inicial de triagem médica
- Reduzir tempo de atendimento em unidades de saúde
- Fornecer análise preliminar baseada em IA médica
- Gerar relatórios padronizados para profissionais
- Facilitar o registro e acompanhamento de casos

---

## 2. Arquitetura do Projeto

### Padrão Arquitetural:
- **Single Page Application (SPA)** com Angular
- **Component-Based Architecture** com componentes standalone
- **Lazy Loading** para otimização de performance
- **Reactive Programming** com RxJS
- **Service-Oriented Architecture** para lógica de negócio

### Estrutura de Camadas:
```
┌─────────────────────────────────────┐
│           PRESENTATION LAYER        │
│  (Components, Templates, Styles)    │
├─────────────────────────────────────┤
│           SERVICE LAYER             │
│  (Business Logic, API Integration)  │
├─────────────────────────────────────┤
│           DATA LAYER                │
│  (Models, Interfaces, Types)        │
└─────────────────────────────────────┘
```

---

## 3. Componentes Implementados

### 3.1 AppComponent (Raiz)
**Arquivo:** `src/app/app.component.ts`

- Componente principal da aplicação
- Gerencia navegação global
- Implementa navbar responsiva
- Fornece estrutura base para roteamento

**Funcionalidades:**
- Barra de navegação fixa
- Outlet para componentes roteados
- Design responsivo

### 3.2 LandingComponent (Página Inicial)
**Arquivo:** `src/app/landing/landing.component.ts`

- Página inicial do sistema
- Interface atrativa com call-to-action
- Informações sobre funcionalidades

**Características:**
- Hero section com gradiente
- Cards explicativos do processo
- Seção de tecnologias utilizadas
- Botões de navegação intuitivos

### 3.3 PatientRegistrationComponent (Cadastro)
**Arquivo:** `src/app/patient-registration/patient-registration.component.ts`

- Formulário de cadastro de pacientes
- Validação completa de dados
- Interface responsiva

**Campos Implementados:**
- Nome completo (obrigatório)
- Idade (obrigatório, 0-120 anos)
- Sexo (obrigatório)
- E-mail (opcional, com validação)
- Telefone (opcional)

**Validações:**
- Campos obrigatórios
- Formato de e-mail
- Limites de idade
- Feedback visual de erros

### 3.4 SymptomSelectionComponent (Sintomas)
**Arquivo:** `src/app/symptom-selection/symptom-selection.component.ts`

- Sistema de busca e seleção de sintomas
- Autocomplete inteligente
- Interface de tags para sintomas selecionados

**Funcionalidades:**
- Busca em tempo real de sintomas
- Dropdown com sugestões
- Navegação por teclado (setas, Enter, Escape)
- Adição/remoção de sintomas
- Visualização em tags coloridas
- Debounce para otimização de performance

### 3.5 ReportGenerationComponent (Relatório)
**Arquivo:** `src/app/report-generation/report-generation.component.ts`

- Geração de relatórios médicos completos
- Visualização de diagnósticos
- Opções de impressão e download

**Seções do Relatório:**
- Dados do paciente
- Sintomas relatados
- Análise diagnóstica com probabilidades
- Recomendações médicas
- Observações técnicas
- Informações de auditoria

---

## 4. Serviços e Integração

### 4.1 InfermedicaApiService
**Arquivo:** `src/app/services/infermedica-api.service.ts`

Serviço principal para integração com a API Infermedica e gerenciamento de dados.

**Responsabilidades:**
- Comunicação com API externa
- Gerenciamento de sessões de triagem
- Busca de sintomas
- Processamento de diagnósticos
- Armazenamento temporário de dados

**Métodos Principais:**
```typescript
// Busca de sintomas com autocomplete
searchSymptoms(query: string): Observable<Symptom[]>

// Obtenção de diagnóstico
getDiagnosis(request: DiagnosisRequest): Observable<DiagnosisResponse>

// Gerenciamento de pacientes
createPatient(patientData: Omit<Patient, 'id' | 'createdAt'>): Patient

// Gerenciamento de sessões
createTriageSession(patient: Patient): TriageSession
updateCurrentSession(updates: Partial<TriageSession>): void
completeSession(diagnosis: DiagnosisResponse): void
```

---

## 5. Fluxo de Funcionamento

### Fluxo Principal do Sistema:

```mermaid
graph TD
    A[Landing Page] --> B[Cadastro do Paciente]
    B --> C[Validação dos Dados]
    C --> D[Seleção de Sintomas]
    D --> E[Busca de Sintomas na API]
    E --> F[Adição de Sintomas]
    F --> G[Solicitação de Diagnóstico]
    G --> H[Processamento na API Infermedica]
    H --> I[Geração do Relatório]
    I --> J[Visualização/Download]
```

### Detalhamento dos Passos:

1. **Entrada no Sistema**: Usuário acessa landing page
2. **Cadastro**: Preenchimento de dados básicos do paciente
3. **Validação**: Sistema valida dados antes de prosseguir
4. **Sintomas**: Interface de busca e seleção de sintomas
5. **API**: Consulta à API Infermedica para sugestões
6. **Diagnóstico**: Processamento dos dados para diagnóstico
7. **Relatório**: Geração de documento estruturado
8. **Finalização**: Opções de impressão, download ou nova triagem

---

## 6. Tecnologias Utilizadas

### Frontend Framework:
- **Angular 17**: Framework principal
- **TypeScript**: Linguagem de programação
- **RxJS**: Programação reativa
- **Angular Router**: Roteamento
- **Angular Forms**: Formulários reativos

### UI/UX:
- **Bootstrap 5**: Framework CSS
- **SCSS**: Pré-processador CSS
- **Font Awesome**: Biblioteca de ícones
- **CSS Grid/Flexbox**: Layout responsivo

### Ferramentas de Desenvolvimento:
- **Angular CLI**: Ferramenta de desenvolvimento
- **Node.js**: Runtime JavaScript
- **npm**: Gerenciador de pacotes
- **TypeScript Compiler**: Compilação

### API Externa:
- **Infermedica API**: Inteligência artificial médica

---

## 7. Estrutura de Arquivos

```
medical-triage-app/
├── src/
│   ├── app/
│   │   ├── landing/
│   │   │   └── landing.component.ts           # Página inicial
│   │   ├── patient-registration/
│   │   │   └── patient-registration.component.ts  # Cadastro
│   │   ├── symptom-selection/
│   │   │   └── symptom-selection.component.ts     # Sintomas
│   │   ├── report-generation/
│   │   │   └── report-generation.component.ts     # Relatório
│   │   ├── services/
│   │   │   └── infermedica-api.service.ts         # Serviço API
│   │   ├── app.component.ts                       # Componente raiz
│   │   └── app.routes.ts                          # Configuração de rotas
│   ├── styles.scss                                # Estilos globais
│   └── index.html                                 # Página HTML principal
├── package.json                                   # Dependências do projeto
├── angular.json                                   # Configuração do Angular
├── tsconfig.json                                  # Configuração TypeScript
└── README.md                                      # Documentação do projeto
```

---

## 8. Funcionalidades Detalhadas

### 8.1 Sistema de Autocomplete

**Implementação:**
- Busca em tempo real com debounce (300ms)
- Filtragem local de resultados
- Navegação por teclado
- Highlight de opções ativas
- Cache de resultados

**Características Técnicas:**
```typescript
// Debounce implementado com setTimeout
this.searchTimeout = setTimeout(() => {
  this.infermedicaService.searchSymptoms(query).subscribe({
    next: (symptoms) => {
      this.filteredSymptoms = symptoms.filter(symptom => 
        !this.selectedSymptoms.some(selected => selected.id === symptom.id)
      );
    }
  });
}, 300);
```

### 8.2 Gerenciamento de Estado

**Padrão Utilizado:**
- BehaviorSubject para sessão atual
- Armazenamento reativo de dados
- Propagação automática de mudanças

**Implementação:**
```typescript
private currentSession = new BehaviorSubject<TriageSession | null>(null);
currentSession$ = this.currentSession.asObservable();
```

### 8.3 Validação de Formulários

**Estratégia:**
- Validação reativa em tempo real
- Feedback visual imediato
- Mensagens de erro contextuais
- Prevenção de submissão inválida

---

## 9. Decisões de Design

### 9.1 Arquitetura de Componentes

**Componentes Standalone:**
- Escolhidos para facilitar lazy loading
- Melhor performance de carregamento
- Modularidade aprimorada

**Lazy Loading:**
- Implementado para otimizar carregamento inicial
- Cada rota carrega apenas o necessário
- Melhoria significativa em performance

### 9.2 Padrões de UI/UX

**Design System:**
- Paleta de cores consistente com gradientes
- Tipografia hierárquica
- Espaçamento padronizado
- Feedback visual para interações

**Responsividade:**
- Mobile-first approach
- Breakpoints Bootstrap
- Componentes adaptativos
- Grid system flexível

### 9.3 Gerenciamento de Dados

**Estado Local:**
- Dados temporários em serviços
- Não persistência intencional (segurança)
- Reset automático entre sessões

---

## 10. Considerações de Segurança

### 10.1 Proteção de Dados

**Implementações:**
- Não armazenamento permanente de dados sensíveis
- Validação client-side e server-side
- Sanitização de inputs
- Proteção contra XSS

### 10.2 API Security

**Medidas:**
- Headers de autenticação configurados
- HTTPS obrigatório para produção
- Rate limiting (via API externa)
- Tratamento de erros sem exposição de dados

### 10.3 Privacidade

**Conformidade:**
- Dados processados localmente
- Limpeza automática de sessões
- Não tracking de usuários
- Conformidade com LGPD

---

## 📊 Métricas do Projeto

### Linhas de Código:
- **TypeScript**: ~1,200 linhas
- **SCSS**: ~400 linhas
- **HTML Templates**: ~800 linhas
- **Total**: ~2,400 linhas

### Componentes:
- **4 Componentes principais**
- **1 Serviço especializado**
- **15+ Interfaces TypeScript**
- **5 Rotas configuradas**

### Performance:
- **Carregamento inicial**: ~3.5MB
- **Lazy chunks**: 5 chunks otimizados
- **Build time**: ~20 segundos
- **Compilação**: Webpack + esbuild

---

## 🔮 Roadmap Futuro

### Melhorias Planejadas:
1. **Persistência de Dados**: Implementação de banco de dados
2. **Autenticação**: Sistema de login para profissionais
3. **Dashboard**: Painel administrativo com estatísticas
4. **API Própria**: Backend customizado para recursos específicos
5. **PWA**: Progressive Web App para uso offline
6. **Internacionalização**: Suporte a múltiplos idiomas

### Otimizações Técnicas:
1. **Service Worker**: Cache estratégico
2. **SSR**: Server-Side Rendering
3. **Micro-frontends**: Arquitetura escalável
4. **GraphQL**: API layer mais eficiente

---

**Documento criado por João Basante**  
**Versão 1.0.0 - 10/09/2025**
