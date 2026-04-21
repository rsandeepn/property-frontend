import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import {
  AgentProfile,
  AgentRegisterRequest,
  LoginRequest,
  LoginResponseData,
} from '../models/auth.models';
import { TokenStorageService } from './token-storage.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly tokenStorage = inject(TokenStorageService);

  login(payload: LoginRequest): Observable<LoginResponseData> {
    return this.http
      .post<ApiResponse<LoginResponseData> | LoginResponseData>(
        `${environment.apiBaseUrl}/api/auth/login`,
        payload,
      )
      .pipe(
        map((response) => this.unwrapResponse(response)),
        tap((data) => this.tokenStorage.saveAuth(data)),
      );
  }

  registerAgent(payload: AgentRegisterRequest): Observable<number> {
    return this.http
      .post<ApiResponse<number> | number>(`${environment.apiBaseUrl}/api/agent/register`, payload)
      .pipe(map((response) => this.unwrapResponse(response)));
  }

  getAgentMe(): Observable<AgentProfile> {
    return this.http
      .get<ApiResponse<AgentProfile> | AgentProfile>(`${environment.apiBaseUrl}/api/agent/me`)
      .pipe(map((response) => this.unwrapResponse(response)));
  }

  logout(): void {
    this.tokenStorage.clear();
  }

  isAuthenticated(): boolean {
    return this.tokenStorage.isLoggedIn();
  }

  getRole(): string | null {
    return this.tokenStorage.getRole();
  }

  getDisplayName(): string {
    return this.tokenStorage.getDisplayName() ?? 'User';
  }

  getAccessToken(): string | null {
    return this.tokenStorage.getAccessToken();
  }

  private unwrapResponse<T>(response: ApiResponse<T> | T): T {
    if (response && typeof response === 'object' && 'data' in response) {
      return (response as ApiResponse<T>).data;
    }

    return response as T;
  }
}
