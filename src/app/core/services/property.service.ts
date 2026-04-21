import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import {
  PagedResponse,
  PropertyDetail,
  PropertySearchParams,
  PropertySummary,
} from '../models/property.models';

@Injectable({
  providedIn: 'root',
})
export class PropertyService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/api/public/properties`;

  getAllProperties(): Observable<PropertySummary[]> {
    return this.http
      .get<ApiResponse<PropertySummary[]> | PropertySummary[]>(this.baseUrl)
      .pipe(map((response) => this.unwrapResponse(response)));
  }

  searchProperties(searchParams: PropertySearchParams): Observable<PagedResponse<PropertySummary>> {
    let params = new HttpParams();

    Object.entries(searchParams).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, String(value));
      }
    });

    return this.http
      .get<ApiResponse<PagedResponse<PropertySummary>> | PagedResponse<PropertySummary>>(
        `${this.baseUrl}/search`,
        { params },
      )
      .pipe(map((response) => this.normalizePagedResponse(this.unwrapResponse(response))));
  }

  getPropertyBySlug(slug: string): Observable<PropertyDetail> {
    return this.http
      .get<ApiResponse<PropertyDetail> | PropertyDetail>(`${this.baseUrl}/${slug}`)
      .pipe(map((response) => this.unwrapResponse(response)));
  }

  private unwrapResponse<T>(response: ApiResponse<T> | T): T {
    if (response && typeof response === 'object' && 'data' in response) {
      return (response as ApiResponse<T>).data;
    }

    return response as T;
  }

  private normalizePagedResponse<T>(response: PagedResponse<T>): PagedResponse<T> {
    const springPage = response as PagedResponse<T> & { number?: number };

    return {
      content: response?.content ?? [],
      page: response?.page ?? springPage?.number ?? 0,
      size: response?.size ?? 0,
      totalElements: response?.totalElements ?? 0,
      totalPages: response?.totalPages ?? 0,
      first: response?.first ?? true,
      last: response?.last ?? true,
    };
  }
}
