import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import {
  CreateLeadRequest,
  LeadResponseData,
  OtpSendRequest,
  OtpSendResponseData,
  OtpVerifyRequest,
  RevealContactResponseData,
} from '../models/lead.models';

@Injectable({
  providedIn: 'root',
})
export class PublicLeadService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/api/public`;

  sendOtp(payload: OtpSendRequest): Observable<OtpSendResponseData> {
    return this.http
      .post<ApiResponse<OtpSendResponseData>>(`${this.baseUrl}/otp/send`, payload)
      .pipe(map((response) => response.data));
  }

  verifyOtp(payload: OtpVerifyRequest): Observable<string> {
    return this.http
      .post<ApiResponse<string>>(`${this.baseUrl}/otp/verify`, payload)
      .pipe(map((response) => response.data));
  }

  createLead(payload: CreateLeadRequest): Observable<LeadResponseData> {
    return this.http
      .post<ApiResponse<LeadResponseData>>(`${this.baseUrl}/leads`, payload)
      .pipe(map((response) => response.data));
  }

  revealContact(
    propertyId: number,
    otpReferenceId: string,
    phone: string,
  ): Observable<RevealContactResponseData> {
    const params = new HttpParams()
      .set('propertyId', propertyId)
      .set('otpReferenceId', otpReferenceId)
      .set('phone', phone);

    return this.http
      .get<
        ApiResponse<RevealContactResponseData>
      >(`${this.baseUrl}/leads/reveal-contact`, { params })
      .pipe(map((response) => response.data));
  }
}
