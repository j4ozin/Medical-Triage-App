# Medical Triage App

Sistema de triagem médica inteligente desenvolvido em Angular que utiliza IA para análise preliminar de sintomas e geração de relatórios médicos.

## 🚀 Funcionalidades

- **Landing Page Responsiva**: Interface moderna e atrativa para desktop
- **Cadastro de Paciente**: Formulário completo para registro de dados do paciente
- **Seleção de Sintomas**: Sistema de autocomplete inteligente para busca de sintomas
- **Integração com API Infermedica**: Análise de sintomas usando IA médica
- **Geração de Relatórios**: Relatórios detalhados em formato HTML/PDF para análise médica
- **Interface Responsiva**: Design otimizado com Bootstrap 5

## 🛠️ Tecnologias Utilizadas

- **Angular 17**: Framework principal
- **TypeScript**: Linguagem de programação
- **Bootstrap 5**: Framework CSS para UI responsiva
- **RxJS**: Programação reativa
- **SCSS**: Pré-processador CSS
- **Font Awesome**: Ícones
- **API Infermedica**: Inteligência artificial médica

## 📁 Estrutura do Projeto

```
medical-triage-app/
├── src/
│   ├── app/
│   │   ├── landing/
│   │   │   └── landing.component.ts
│   │   ├── patient-registration/
│   │   │   └── patient-registration.component.ts
│   │   ├── symptom-selection/
│   │   │   └── symptom-selection.component.ts
│   │   ├── report-generation/
│   │   │   └── report-generation.component.ts
│   │   ├── services/
│   │   │   └── infermedica-api.service.ts
│   │   ├── app.component.ts
│   │   └── app.routes.ts
│   ├── styles.scss
│   └── index.html
├── package.json
├── angular.json
├── tsconfig.json
└── README.md
```

## 🚀 Como Executar

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn
- Angular CLI

### Instalação

1. **Clone o repositório:**
   ```bash
   git clone <repository-url>
   cd medical-triage-app
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure a API Infermedica:**
   - Cadastre-se em [https://developer.infermedica.com/](https://developer.infermedica.com/)
   - Obtenha suas credenciais (App ID e App Key)
   - Edite o arquivo `src/app/services/infermedica-api.service.ts`:
     ```typescript
     private readonly APP_ID = 'seu-app-id';
     private readonly APP_KEY = 'sua-app-key';
     ```

4. **Execute o projeto:**
   ```bash
   npm start
   # ou
   ng serve
   ```

5. **Acesse a aplicação:**
   - Abra o navegador em `http://localhost:4200`

## 🔧 Scripts Disponíveis

- `npm start`: Inicia o servidor de desenvolvimento
- `npm run build`: Gera build de produção
- `npm run watch`: Build em modo watch
- `npm test`: Executa testes unitários

## 🎯 Fluxo da Aplicação

1. **Landing Page**: Página inicial com informações sobre o sistema
2. **Cadastro**: Usuário cadastra dados básicos do paciente
3. **Sintomas**: Seleção de sintomas com sistema de autocomplete
4. **Diagnóstico**: Requisição à API Infermedica para análise
5. **Relatório**: Geração de relatório detalhado para análise médica

## 🏥 Funcionalidades Detalhadas

### Cadastro de Paciente
- Nome completo (obrigatório)
- Idade (obrigatório, 0-120 anos)
- Sexo (obrigatório)
- E-mail (opcional, com validação)
- Telefone (opcional)

### Seleção de Sintomas
- Campo de busca com autocomplete
- Sugestões baseadas na API Infermedica
- Navegação por teclado (setas, Enter, Escape)
- Visualização de sintomas selecionados
- Remoção individual de sintomas

### Relatório Médico
- Dados completos do paciente
- Lista de sintomas relatados
- Análise diagnóstica com probabilidades
- Recomendações médicas
- Observações técnicas
- Opções de impressão e download

## 🔐 Configuração de Segurança

- Todos os dados são tratados localmente
- Integração segura com API Infermedica
- Validação de formulários
- Tratamento de erros

## 🎨 Personalização Visual

O projeto utiliza Bootstrap 5 com customizações em SCSS:

- Gradientes modernos
- Animações suaves
- Cards com sombras
- Formulários estilizados
- Componentes responsivos

## 📱 Responsividade

- Design otimizado para desktop
- Breakpoints responsivos
- Componentes adaptativos
- Navegação mobile-friendly

## ⚠️ Limitações e Avisos

- **Não substitui consulta médica**: Este sistema é apenas para triagem preliminar
- **API Demo**: Por padrão, usa dados mock da Infermedica (configure credenciais reais)
- **Validação médica necessária**: Todos os relatórios devem ser validados por profissionais
- **Uso educacional**: Destinado a fins educacionais e demonstrativos

## 🤝 Contribuição

1. Fork do projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto é destinado a fins educacionais e demonstrativos.

## 🆘 Suporte

Para dúvidas ou problemas:
- Verifique a documentação da API Infermedica
- Consulte a documentação do Angular
- Abra uma issue no repositório

## 🔄 Próximas Funcionalidades

- [ ] Histórico de pacientes
- [ ] Dashboard administrativo
- [ ] Exportação em múltiplos formatos
- [ ] Integração com prontuários eletrônicos
- [ ] Sistema de autenticação
- [ ] API própria para armazenamento

---

**Desenvolvido com ❤️ para educação médica e tecnológica**
