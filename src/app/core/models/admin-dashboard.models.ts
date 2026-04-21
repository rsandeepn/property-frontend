export interface AdminDashboardMetrics {
  totalAgents: number;
  approvedAgents: number;
  pendingAgents: number;
  totalProperties: number;
  pendingProperties: number;
  availableProperties: number;
  underNegotiationProperties: number;
  soldProperties: number;
  rejectedProperties: number;
  totalLeads: number;
  newLeads: number;
  contactedLeads: number;
  negotiationLeads: number;
  closedLeads: number;
  lostLeads: number;
}

export interface PendingAgentSummary {
  id: number;
  fullName: string;
  phone: string;
  email: string;
  kycStatus: 'PENDING' | 'APPROVED' | 'REJECTED';
  approved: boolean;
}

export interface PendingPropertySummary {
  id: number;
  propertyCode: string;
  title: string;
  slug: string;
  district: string;
  category: string;
  propertyStatus: string;
  verificationStage: string;
}

export interface RecentLeadSummary {
  id: number;
  buyerName: string;
  phone: string;
  propertyId: number;
  assignedAgentId: number;
  status: string;
  source: string;
}

export interface AdminDashboardRecentActivity {
  recentPendingAgents: PendingAgentSummary[];
  recentPendingProperties: PendingPropertySummary[];
  recentLeads: RecentLeadSummary[];
}
