import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import {
  AgentReviewRequest,
  PendingAgent,
  ReviewedAgentResponse,
} from '../models/admin-agent.models';

@Injectable({
  providedIn: 'root',
})
export class AdminAgentService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/api/admin/agents`;

  getPendingAgents(): Observable<PendingAgent[]> {
    return this.http
      .get<ApiResponse<PendingAgent[]> | PendingAgent[]>(`${this.baseUrl}/pending`)
      .pipe(map((response) => this.unwrapResponse(response)));
  }

  reviewAgent(agentId: number, payload: AgentReviewRequest): Observable<ReviewedAgentResponse> {
    return this.http
      .post<ApiResponse<ReviewedAgentResponse> | ReviewedAgentResponse>(
        `${this.baseUrl}/${agentId}/review`,
        payload,
      )
      .pipe(map((response) => this.unwrapResponse(response)));
  }

  private unwrapResponse<T>(response: ApiResponse<T> | T): T {
    if (response && typeof response === 'object' && 'data' in response) {
      return (response as ApiResponse<T>).data;
    }

    return response as T;
  }
}
