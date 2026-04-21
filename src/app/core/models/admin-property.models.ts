export type PropertyReviewAction = 'APPROVE' | 'REJECT';

export type PropertyStatus =
  | 'PENDING_REVIEW'
  | 'AVAILABLE'
  | 'UNDER_NEGOTIATION'
  | 'SOLD'
  | 'REJECTED';

export type VerificationStage =
  | 'BASIC_DETAILS_CONFIRMED'
  | 'LOCATION_CONFIRMED'
  | 'DOCUMENTS_SHARED'
  | 'DOCUMENTS_REVIEWED';

export interface PendingAdminProperty {
  id: number;
  propertyCode: string;
  title: string;
  slug: string;
  district: string;
  category: string;
  propertyStatus: PropertyStatus;
  verificationStage: VerificationStage;
  price: number;
  landSize: number;
  surveyNumber?: string;
  layoutName?: string;
  plotNumber?: string;
  agentId: number;
}

export interface PropertyReviewRequest {
  action: PropertyReviewAction;
  remarks: string;
}

export interface PropertyVerificationRequest {
  verificationStage: VerificationStage;
}

export interface PropertyStatusRequest {
  propertyStatus: Exclude<PropertyStatus, 'PENDING_REVIEW'>;
}

export interface ReviewedPropertyResponse {
  id: number;
  propertyCode: string;
  title?: string;
  propertyStatus: PropertyStatus;
  verificationStage: VerificationStage;
  approvedByAdminId: number;
}
