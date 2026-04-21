export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponseData {
  accessToken: string;
  tokenType: string;
  userId: number;
  role: 'ADMIN' | 'AGENT';
  displayName: string;
}

export interface AgentRegisterRequest {
  fullName: string;
  phone: string;
  email: string;
  password: string;
  aadhaarDocumentUrl: string;
  panDocumentUrl: string;
}

export interface AgentProfile {
  id: number;
  fullName: string;
  phone: string;
  email: string;
  kycStatus: 'PENDING' | 'APPROVED' | 'REJECTED';
  recordStatus: string;
  aadhaarDocumentUrl: string;
  panDocumentUrl: string;
  approved: boolean;
  approvalRemarks: string | null;
  createdAt?: string;
  updatedAt?: string;
}
