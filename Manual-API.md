 Manual API - Integração Infermedica

**Desenvolvido por:** João Basante  
**Data:** 10 de Setembro de 2025  
**Versão:** 1.0.0  

## 📋 Índice

1. [Introdução](#introdução)
2. [Sobre a API Infermedica](#sobre-a-api-infermedica)
3. [Configuração Inicial](#configuração-inicial)
4. [Estrutura do Serviço](#estrutura-do-serviço)
5. [Implementação Passo a Passo](#implementação-passo-a-passo)
6. [Métodos da API](#métodos-da-api)
7. [Tratamento de Dados](#tratamento-de-dados)
8. [Gerenciamento de Erros](#gerenciamento-de-erros)
9. [Testes e Debugging](#testes-e-debugging)
10. [Modo Produção](#modo-produção)

---

## 1. Introdução

Este manual explica de forma simplificada como foi implementada a integração entre o **Medical Triage App** e a **API Infermedica**. A integração permite ao sistema realizar triagem médica automatizada usando inteligência artificial.

### O que você aprenderá:
- Como conectar com a API Infermedica
- Como implementar busca de sintomas
- Como processar diagnósticos
- Como tratar erros e exceções
- Como configurar para produção

---

## 2. Sobre a API Infermedica

### 2.1 O que é a Infermedica?

A **Infermedica** é uma plataforma de IA médica que oferece:
- Base de dados com milhares de sintomas
- Algoritmos de diagnóstico médico
- API RESTful para integração
- Suporte a múltiplos idiomas
- Precisão clinicamente validada

### 2.2 Endpoints Utilizados

```
Base URL: https://api.infermedica.com/v3/

Endpoints principais:
├── /symptoms          # Busca de sintomas
├── /diagnosis         # Análise diagnóstica
├── /explain           # Explicação de diagnósticos
└── /conditions        # Informações sobre condições
```

### 2.3 Autenticação

A API utiliza **App-based authentication** com:
- **App-Id**: Identificador da aplicação
- **App-Key**: Chave secreta de acesso

---

## 3. Configuração Inicial

### 3.1 Criando Conta na Infermedica

**Passo 1:** Acesse o portal de desenvolvedores
```
URL: https://developer.infermedica.com/
```

**Passo 2:** Registre-se como desenvolvedor
- Clique em "Sign Up"
- Preencha dados pessoais
- Confirme e-mail

**Passo 3:** Crie uma aplicação
- Acesse o dashboard
- Clique em "Create Application"
- Escolha "Medical Triage" como tipo
- Anote App-Id e App-Key

### 3.2 Configuração no Projeto

**Arquivo:** `src/app/services/infermedica-api.service.ts`

```typescript
export class InfermedicaApiService {
  private readonly API_URL = 'https://api.infermedica.com/v3';
  private readonly APP_ID = 'seu-app-id-aqui';      // ⬅️ Substitua
  private readonly APP_KEY = 'sua-app-key-aqui';    // ⬅️ Substitua
  
  // ... resto do código
}
```

**⚠️ IMPORTANTE:** Nunca commite credenciais no código!

### 3.3 Configuração Segura (Recomendado)

**Opção 1:** Variáveis de Ambiente
```typescript
// environment.ts
export const environment = {
  production: false,
  infermedica: {
    appId: 'YOUR_APP_ID',
    appKey: 'YOUR_APP_KEY'
  }
};
```

**Opção 2:** Arquivo de Configuração
```typescript
// config/api.config.ts
export const API_CONFIG = {
  infermedica: {
    baseUrl: 'https://api.infermedica.com/v3',
    appId: process.env['INFERMEDICA_APP_ID'],
    appKey: process.env['INFERMEDICA_APP_KEY']
  }
};
```

---

## 4. Estrutura do Serviço

### 4.1 Arquivo Principal

**Localização:** `src/app/services/infermedica-api.service.ts`

### 4.2 Estrutura do Serviço

```typescript
@Injectable({
  providedIn: 'root'
})
export class InfermedicaApiService {
  // 1. Configurações da API
  private readonly API_URL = '...';
  private readonly APP_ID = '...';
  private readonly APP_KEY = '...';
  
  // 2. Gerenciamento de Estado
  private currentSession = new BehaviorSubject<TriageSession | null>(null);
  
  // 3. Injeção de Dependências
  constructor(private http: HttpClient) {}
  
  // 4. Métodos Privados
  private getHeaders(): HttpHeaders { ... }
  private generateId(): string { ... }
  
  // 5. Métodos Públicos
  searchSymptoms(query: string): Observable<Symptom[]> { ... }
  getDiagnosis(request: DiagnosisRequest): Observable<DiagnosisResponse> { ... }
  createPatient(data: any): Patient { ... }
  
  // 6. Gerenciamento de Sessão
  createTriageSession(patient: Patient): TriageSession { ... }
  updateCurrentSession(updates: Partial<TriageSession>): void { ... }
}
```

---

## 5. Implementação Passo a Passo

### 5.1 Passo 1: Configurar Headers HTTP

```typescript
private getHeaders(): HttpHeaders {
  return new HttpHeaders({
    'App-Id': this.APP_ID,           // Identificação da app
    'App-Key': this.APP_KEY,         // Chave de autenticação
    'Content-Type': 'application/json'  // Tipo de conteúdo
  });
}
```

**Explicação:**
- `App-Id` e `App-Key`: Credenciais obrigatórias
- `Content-Type`: Define formato JSON
- Headers são incluídos em toda requisição

### 5.2 Passo 2: Implementar Busca de Sintomas

```typescript
searchSymptoms(query: string): Observable<Symptom[]> {
  // Para demonstração, usando dados mock
  // Em produção, substitua por chamada real à API
  
  return new Observable(observer => {
    // Dados simulados para desenvolvimento
    const mockSymptoms: Symptom[] = [
      { id: 's_1', name: 'Dor de cabeça', category: 'neurological' },
      { id: 's_2', name: 'Febre', category: 'general' },
      // ... mais sintomas
    ];

    // Filtrar baseado na busca
    const filtered = mockSymptoms.filter(symptom => 
      symptom.name.toLowerCase().includes(query.toLowerCase())
    );

    // Simular delay de rede
    setTimeout(() => {
      observer.next(filtered);
      observer.complete();
    }, 300);
  });
}
```

**Versão para Produção:**
```typescript
searchSymptoms(query: string): Observable<Symptom[]> {
  const url = `${this.API_URL}/symptoms`;
  const params = { phrase: query, max_results: '10' };
  
  return this.http.get<Symptom[]>(url, {
    headers: this.getHeaders(),
    params: params
  });
}
```

### 5.3 Passo 3: Implementar Diagnóstico

```typescript
getDiagnosis(request: DiagnosisRequest): Observable<DiagnosisResponse> {
  // Versão de desenvolvimento (mock)
  return new Observable(observer => {
    const mockResponse: DiagnosisResponse = {
      conditions: [
        {
          id: 'c_1',
          name: 'Common cold',
          common_name: 'Resfriado comum',
          probability: 0.75
        }
        // ... mais condições
      ]
    };

    setTimeout(() => {
      observer.next(mockResponse);
      observer.complete();
    }, 1500);
  });
}
```

**Versão para Produção:**
```typescript
getDiagnosis(request: DiagnosisRequest): Observable<DiagnosisResponse> {
  const url = `${this.API_URL}/diagnosis`;
  
  return this.http.post<DiagnosisResponse>(url, request, {
    headers: this.getHeaders()
  });
}
```

### 5.4 Passo 4: Gerenciar Estado da Sessão

```typescript
// BehaviorSubject para estado reativo
private currentSession = new BehaviorSubject<TriageSession | null>(null);
currentSession$ = this.currentSession.asObservable();

// Criar nova sessão
createTriageSession(patient: Patient): TriageSession {
  const session: TriageSession = {
    id: this.generateId(),
    patient,
    symptoms: [],
    evidence: [],
    createdAt: new Date()
  };

  this.currentSession.next(session);
  return session;
}

// Atualizar sessão existente
updateCurrentSession(updates: Partial<TriageSession>): void {
  const current = this.currentSession.value;
  if (current) {
    const updated = { ...current, ...updates };
    this.currentSession.next(updated);
  }
}
```

---

## 6. Métodos da API

### 6.1 Busca de Sintomas

**Endpoint:** `GET /symptoms`

**Parâmetros:**
- `phrase`: Texto para busca
- `max_results`: Máximo de resultados (padrão: 8)
- `language`: Idioma (pt-br, en, etc.)

**Exemplo de Requisição:**
```typescript
const url = `${this.API_URL}/symptoms`;
const params = {
  phrase: 'dor de cabeça',
  max_results: '10',
  language: 'pt-br'
};

this.http.get(url, { headers: this.getHeaders(), params })
```

**Resposta Esperada:**
```json
[
  {
    "id": "s_1",
    "name": "Headache",
    "common_name": "Dor de cabeça",
    "category": "neurological"
  }
]
```

### 6.2 Diagnóstico

**Endpoint:** `POST /diagnosis`

**Payload:**
```json
{
  "sex": "male",
  "age": {"value": 30},
  "evidence": [
    {
      "id": "s_1",
      "choice_id": "present"
    }
  ]
}
```

**Resposta:**
```json
{
  "conditions": [
    {
      "id": "c_1",
      "name": "Common cold",
      "common_name": "Resfriado comum",
      "probability": 0.7524
    }
  ]
}
```

---

## 7. Tratamento de Dados

### 7.1 Interfaces TypeScript

**Arquivo:** `src/app/services/infermedica-api.service.ts`

```typescript
// Interface para Sintoma
export interface Symptom {
  id: string;
  name: string;
  category?: string;
}

// Interface para Evidência
export interface Evidence {
  id: string;
  choice_id: 'present' | 'absent' | 'unknown';
}

// Interface para Requisição de Diagnóstico
export interface DiagnosisRequest {
  sex: 'male' | 'female';
  age: { value: number };
  evidence: Evidence[];
}

// Interface para Condição Médica
export interface Condition {
  id: string;
  name: string;
  common_name: string;
  probability: number;
}
```

### 7.2 Transformação de Dados

```typescript
// Converter sintomas selecionados em evidências
prepareEvidence(symptoms: Symptom[]): Evidence[] {
  return symptoms.map(symptom => ({
    id: symptom.id,
    choice_id: 'present' as const
  }));
}

// Converter dados do paciente para formato da API
preparePatientData(patient: Patient): any {
  return {
    sex: patient.sex,
    age: { value: patient.age }
  };
}
```

---

## 8. Gerenciamento de Erros

### 8.1 Tratamento de Erros HTTP

```typescript
searchSymptoms(query: string): Observable<Symptom[]> {
  return this.http.get<Symptom[]>(url, options).pipe(
    catchError(error => {
      console.error('Erro ao buscar sintomas:', error);
      
      // Retornar array vazio em caso de erro
      return of([]);
    }),
    retry(2) // Tentar novamente 2 vezes
  );
}
```

### 8.2 Códigos de Erro Comuns

| Código | Descrição | Solução |
|--------|-----------|---------|
| 401 | Unauthorized | Verificar App-Id e App-Key |
| 429 | Rate Limit | Implementar retry com delay |
| 500 | Server Error | Usar dados mock temporariamente |
| Network | Sem conexão | Mostrar mensagem ao usuário |

### 8.3 Fallback Strategy

```typescript
searchSymptoms(query: string): Observable<Symptom[]> {
  return this.http.get<Symptom[]>(url, options).pipe(
    catchError(error => {
      console.warn('API indisponível, usando dados locais');
      return this.getLocalSymptoms(query);
    })
  );
}

private getLocalSymptoms(query: string): Observable<Symptom[]> {
  // Retornar sintomas de um banco de dados local
  return of(this.localSymptomsDatabase.filter(s => 
    s.name.includes(query)
  ));
}
```

---

## 9. Testes e Debugging

### 9.1 Teste de Conectividade

```typescript
// Método para testar conexão com API
testConnection(): Observable<boolean> {
  return this.http.get(`${this.API_URL}/info`, {
    headers: this.getHeaders()
  }).pipe(
    map(() => true),
    catchError(() => of(false))
  );
}
```

### 9.2 Logs para Debug

```typescript
searchSymptoms(query: string): Observable<Symptom[]> {
  console.log('🔍 Buscando sintomas:', query);
  
  return this.http.get<Symptom[]>(url, options).pipe(
    tap(results => console.log('✅ Resultados:', results.length)),
    catchError(error => {
      console.error('❌ Erro na busca:', error);
      return of([]);
    })
  );
}
```

### 9.3 Console de Desenvolvimento

**Abrir DevTools (F12) e testar:**
```javascript
// Testar busca de sintomas
app.infermedicaService.searchSymptoms('febre').subscribe(
  results => console.log('Sintomas encontrados:', results)
);

// Verificar sessão atual
app.infermedicaService.currentSession$.subscribe(
  session => console.log('Sessão atual:', session)
);
```

---

## 10. Modo Produção

### 10.1 Checklist de Produção

**✅ Credenciais**
- [ ] App-Id configurado
- [ ] App-Key configurado
- [ ] Credenciais em variáveis de ambiente
- [ ] HTTPS habilitado

**✅ Performance**
- [ ] Cache implementado
- [ ] Rate limiting respeitado
- [ ] Timeouts configurados
- [ ] Retry logic implementado

**✅ Segurança**
- [ ] Headers seguros
- [ ] Validação de dados
- [ ] Logs sem informações sensíveis
- [ ] CORS configurado

### 10.2 Configuração de Produção

**environment.prod.ts:**
```typescript
export const environment = {
  production: true,
  api: {
    infermedica: {
      baseUrl: 'https://api.infermedica.com/v3',
      appId: process.env['INFERMEDICA_APP_ID'],
      appKey: process.env['INFERMEDICA_APP_KEY'],
      timeout: 10000,
      retries: 3
    }
  }
};
```

### 10.3 Monitoramento

```typescript
// Adicionar métricas de uso
searchSymptoms(query: string): Observable<Symptom[]> {
  const startTime = Date.now();
  
  return this.http.get<Symptom[]>(url, options).pipe(
    tap(() => {
      const duration = Date.now() - startTime;
      console.log(`API call duration: ${duration}ms`);
    })
  );
}
```

---

## 🔧 Comandos Úteis

### Instalação de Dependências
```bash
# Instalar HttpClient (já incluído no Angular)
npm install @angular/common

# Para desenvolvimento
npm install --save-dev @types/node
```

### Teste da API
```bash
# Testar endpoint com curl
curl -X GET \
  "https://api.infermedica.com/v3/symptoms?phrase=headache" \
  -H "App-Id: YOUR_APP_ID" \
  -H "App-Key: YOUR_APP_KEY"
```

### Debug Mode
```bash
# Executar em modo debug
ng serve --configuration=development --verbose
```

---

## 📚 Recursos Adicionais

### Documentação Oficial
- [Infermedica API Docs](https://developer.infermedica.com/docs/api)
- [Angular HttpClient Guide](https://angular.io/guide/http)
- [RxJS Documentation](https://rxjs.dev/)

### Exemplos de Código
- [GitHub Samples](https://github.com/infermedica/api-examples)
- [Postman Collection](https://documenter.getpostman.com/view/2311671/infermedica-api/7TFGvSV)

### Suporte
- [Developer Forum](https://community.infermedica.com/)
- [Support Email](mailto:support@infermedica.com)

---

**⚠️ Avisos Importantes:**

1. **Nunca exponha credenciais no código**
2. **Sempre valide dados antes de enviar para API**
3. **Implemente cache para reduzir chamadas**
4. **Respeite os limites de rate limiting**
5. **Use HTTPS em produção**

---

**Manual criado por João Basante**  
**Versão 1.0.0 - 10/09/2025**

---

## 🎯 Resumo Rápido

1. **Cadastre-se** na Infermedica
2. **Obtenha** App-Id e App-Key
3. **Configure** credenciais no serviço
4. **Implemente** métodos de busca e diagnóstico
5. **Trate** erros e exceções
6. **Teste** em desenvolvimento
7. **Configure** para produção
8. **Monitore** performance e uso
