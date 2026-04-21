import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import {
  PendingAdminProperty,
  PropertyReviewRequest,
  PropertyStatusRequest,
  PropertyVerificationRequest,
  ReviewedPropertyResponse,
} from '../models/admin-property.models';

@Injectable({
  providedIn: 'root',
})
export class AdminPropertyService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/api/admin/properties`;

  getPendingProperties(): Observable<PendingAdminProperty[]> {
    return this.http
      .get<ApiResponse<PendingAdminProperty[]>>(`${this.baseUrl}/pending`)
      .pipe(map((response) => response.data));
  }

  reviewProperty(
    propertyId: number,
    payload: PropertyReviewRequest,
  ): Observable<ReviewedPropertyResponse> {
    return this.http
      .post<ApiResponse<ReviewedPropertyResponse>>(`${this.baseUrl}/${propertyId}/review`, payload)
      .pipe(map((response) => response.data));
  }

  updateVerification(
    propertyId: number,
    payload: PropertyVerificationRequest,
  ): Observable<ReviewedPropertyResponse> {
    return this.http
      .post<
        ApiResponse<ReviewedPropertyResponse>
      >(`${this.baseUrl}/${propertyId}/verification`, payload)
      .pipe(map((response) => response.data));
  }

  updateStatus(
    propertyId: number,
    payload: PropertyStatusRequest,
  ): Observable<ReviewedPropertyResponse> {
    return this.http
      .post<ApiResponse<ReviewedPropertyResponse>>(`${this.baseUrl}/${propertyId}/status`, payload)
      .pipe(map((response) => response.data));
  }
}
