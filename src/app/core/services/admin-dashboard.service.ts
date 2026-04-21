import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import {
  AdminDashboardMetrics,
  AdminDashboardRecentActivity,
} from '../models/admin-dashboard.models';

@Injectable({
  providedIn: 'root',
})
export class AdminDashboardService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/api/admin/dashboard`;

  getMetrics(): Observable<AdminDashboardMetrics> {
    return this.http
      .get<ApiResponse<AdminDashboardMetrics> | AdminDashboardMetrics>(`${this.baseUrl}/metrics`)
      .pipe(map((response) => this.unwrapResponse(response)));
  }

  getRecentActivity(limit = 5): Observable<AdminDashboardRecentActivity> {
    const params = new HttpParams().set('limit', String(limit));

    return this.http
      .get<ApiResponse<AdminDashboardRecentActivity> | AdminDashboardRecentActivity>(
        `${this.baseUrl}/recent-activity`,
        { params },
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
