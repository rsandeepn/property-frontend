export interface OtpSendRequest {
  phone: string;
}

export interface OtpSendResponseData {
  referenceId: string;
}

export interface OtpVerifyRequest {
  referenceId: string;
  phone: string;
  otp: string;
}

export interface CreateLeadRequest {
  buyerName: string;
  phone: string;
  propertyId: number;
  otpReferenceId: string;
}

export interface LeadResponseData {
  id: number;
  buyerName: string;
  phone: string;
  propertyId: number;
  assignedAgentId: number;
  status: 'NEW' | 'CONTACTED' | 'NEGOTIATION' | 'CLOSED' | 'LOST';
  source: string;
  notes: string | null;
}

export interface RevealContactResponseData {
  propertyId: number;
  agentId: number;
  message: string;
}
