export type PropertyCategory = 'NEW_PROJECT' | 'RESALE' | 'FARM_LAND';

export type PropertyStatus =
  | 'PENDING_REVIEW'
  | 'AVAILABLE'
  | 'UNDER_NEGOTIATION'
  | 'SOLD'
  | 'REJECTED';

export type VerificationStageType =
  | 'BASIC_DETAILS_CONFIRMED'
  | 'LOCATION_CONFIRMED'
  | 'DOCUMENTS_SHARED'
  | 'DOCUMENTS_REVIEWED';

export type MediaType = 'IMAGE' | 'VIDEO' | 'DOCUMENT';

export interface PropertySummary {
  id: number;
  propertyCode: string;
  title: string;
  slug: string;
  district: string;
  category: PropertyCategory;
  propertyStatus: PropertyStatus;
  verificationStage: VerificationStageType;
  price: number;
  landSize: number;
}

export interface PropertyMedia {
  id: number;
  propertyId: number;
  mediaType: MediaType;
  mediaUrl: string;
  displayOrder: number;
  coverImage: boolean;
  active: boolean;
}

export interface PropertyDetail extends PropertySummary {
  description: string;
  surveyNumber?: string;
  layoutName?: string;
  plotNumber?: string;
  latitude?: number;
  longitude?: number;
  agentId: number;
  media: PropertyMedia[];
}

export interface PagedResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
}

export interface PropertySearchParams {
  district?: string;
  category?: string;
  propertyStatus?: string;
  verificationStage?: string;
  minPrice?: number | null;
  maxPrice?: number | null;
  minLandSize?: number | null;
  maxLandSize?: number | null;
  keyword?: string;
  page?: number;
  size?: number;
  sortBy?: string;
  sortDirection?: 'asc' | 'desc';
}
