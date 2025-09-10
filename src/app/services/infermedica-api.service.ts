import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';

export interface Patient {
  id: string;
  name: string;
  age: number;
  sex: 'male' | 'female';
  email?: string;
  phone?: string;
  createdAt: Date;
}

export interface Symptom {
  id: string;
  name: string;
  category?: string;
}

export interface Evidence {
  id: string;
  choice_id: 'present' | 'absent' | 'unknown';
}

export interface DiagnosisRequest {
  sex: 'male' | 'female';
  age: { value: number };
  evidence: Evidence[];
}

export interface Condition {
  id: string;
  name: string;
  common_name: string;
  probability: number;
}

export interface DiagnosisResponse {
  conditions: Condition[];
  question?: {
    type: string;
    text: string;
    items: Array<{
      id: string;
      name: string;
      choices: Array<{
        id: string;
        label: string;
      }>;
    }>;
  };
}

export interface TriageSession {
  id: string;
  patient: Patient;
  symptoms: Symptom[];
  evidence: Evidence[];
  diagnosis?: DiagnosisResponse;
  createdAt: Date;
  completedAt?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class InfermedicaApiService {
  private readonly API_URL = 'https://api.infermedica.com/v3';
  private readonly APP_ID = 'your-app-id'; // Substitua pelo seu App ID
  private readonly APP_KEY = 'your-app-key'; // Substitua pela sua App Key
  
  private currentSession = new BehaviorSubject<TriageSession | null>(null);
  currentSession$ = this.currentSession.asObservable();

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'App-Id': this.APP_ID,
      'App-Key': this.APP_KEY,
      'Content-Type': 'application/json'
    });
  }

  // Buscar sintomas com autocomplete
  searchSymptoms(query: string): Observable<Symptom[]> {
    // Para demonstração, retornamos dados mock
    // Em produção, você faria uma chamada real para a API
    return new Observable(observer => {
      const mockSymptoms: Symptom[] = [
        { id: 's_1', name: 'Dor de cabeça', category: 'neurological' },
        { id: 's_2', name: 'Febre', category: 'general' },
        { id: 's_3', name: 'Dor no peito', category: 'cardiovascular' },
        { id: 's_4', name: 'Dor abdominal', category: 'gastrointestinal' },
        { id: 's_5', name: 'Tosse', category: 'respiratory' },
        { id: 's_6', name: 'Náusea', category: 'gastrointestinal' },
        { id: 's_7', name: 'Fadiga', category: 'general' },
        { id: 's_8', name: 'Dor nas costas', category: 'musculoskeletal' },
        { id: 's_9', name: 'Dificuldade para respirar', category: 'respiratory' },
        { id: 's_10', name: 'Tontura', category: 'neurological' }
      ];

      const filtered = mockSymptoms.filter(symptom => 
        symptom.name.toLowerCase().includes(query.toLowerCase())
      );

      setTimeout(() => {
        observer.next(filtered);
        observer.complete();
      }, 300);
    });
  }

  // Obter diagnóstico
  getDiagnosis(request: DiagnosisRequest): Observable<DiagnosisResponse> {
    // Para demonstração, retornamos dados mock
    // Em produção, você faria: return this.http.post<DiagnosisResponse>(`${this.API_URL}/diagnosis`, request, { headers: this.getHeaders() });
    
    return new Observable(observer => {
      const mockResponse: DiagnosisResponse = {
        conditions: [
          {
            id: 'c_1',
            name: 'Common cold',
            common_name: 'Resfriado comum',
            probability: 0.75
          },
          {
            id: 'c_2',
            name: 'Influenza',
            common_name: 'Gripe',
            probability: 0.65
          },
          {
            id: 'c_3',
            name: 'Tension headache',
            common_name: 'Dor de cabeça tensional',
            probability: 0.45
          }
        ]
      };

      setTimeout(() => {
        observer.next(mockResponse);
        observer.complete();
      }, 1500);
    });
  }

  // Criar novo paciente
  createPatient(patientData: Omit<Patient, 'id' | 'createdAt'>): Patient {
    const patient: Patient = {
      ...patientData,
      id: this.generateId(),
      createdAt: new Date()
    };
    
    return patient;
  }

  // Criar nova sessão de triagem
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

  // Atualizar sessão atual
  updateCurrentSession(updates: Partial<TriageSession>): void {
    const current = this.currentSession.value;
    if (current) {
      const updated = { ...current, ...updates };
      this.currentSession.next(updated);
    }
  }

  // Finalizar sessão
  completeSession(diagnosis: DiagnosisResponse): void {
    const current = this.currentSession.value;
    if (current) {
      const completed = {
        ...current,
        diagnosis,
        completedAt: new Date()
      };
      this.currentSession.next(completed);
    }
  }

  // Obter sessão atual
  getCurrentSession(): TriageSession | null {
    return this.currentSession.value;
  }

  // Gerar ID único
  private generateId(): string {
    return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
  }
}
