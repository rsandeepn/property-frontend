export interface PendingAgent {
  id: number;
  fullName: string;
  phone: string;
  email: string;
  kycStatus: 'PENDING' | 'APPROVED' | 'REJECTED';
  approved: boolean;
}

export interface AgentReviewRequest {
  action: 'APPROVE' | 'REJECT';
  remarks: string;
}

export interface ReviewedAgentResponse {
  id: number;
  fullName: string;
  phone: string;
  email: string;
  kycStatus: 'PENDING' | 'APPROVED' | 'REJECTED';
  recordStatus: string;
  approved: boolean;
  approvalRemarks: string;
}
