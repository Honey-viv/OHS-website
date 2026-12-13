import type {
  InquiryPriority,
  InquiryStatus,
  UserBranch,
  UserRole,
} from './auth';

export interface AdminAssignee {
  id: string;
  displayName: string;
  email: string;
  role: UserRole | '';
  branch: UserBranch;
  phone?: string;
}

export interface AdminInternalNote {
  id: string;
  text: string;
  authorId: string;
  authorName: string;
  authorEmail: string;
  createdAt: string;
}

export interface AdminInquiry {
  id: string;
  fullName: string;
  userEmail: string;
  userPhone: string;
  userId: string | null;
  service: string;
  serviceId: string;
  message: string;
  deskId: string;
  deskDisplay: string;
  branch: 'gurugram' | 'una';
  language: string;
  source: string;
  status: InquiryStatus;
  priority: InquiryPriority;
  assignedTo: AdminAssignee | null;
  assignedBy: { id: string; displayName: string; email: string } | null;
  internalNotesCount: number;
  internalNotes: AdminInternalNote[];
  contactedAt: string | null;
  resolvedAt: string | null;
  closedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface InquiryHistoryItem {
  id: string;
  inquiryId: string;
  action: string;
  previousValue: string;
  newValue: string;
  actorId?: string | null;
  actorName: string;
  actorEmail: string;
  actorRole: string;
  createdAt: string;
}

export interface DashboardActivityItem extends InquiryHistoryItem {
  inquiryName: string;
  inquiryService: string;
}

export interface AdminDashboardResponse {
  stats: {
    total: number;
    new: number;
    contacted: number;
    in_progress: number;
    resolved: number;
    closed: number;
  };
  statusDistribution: Array<{ status: InquiryStatus; count: number }>;
  byService: Array<{ service: string; count: number }>;
  byBranch: Array<{ branch: 'gurugram' | 'una'; label: string; count: number }>;
  recentInquiries: AdminInquiry[];
  pendingAttention: AdminInquiry[];
  recentActivity: DashboardActivityItem[];
}

export interface AdminStaffMember {
  id: string;
  username: string;
  displayName: string;
  initial: string;
  email: string;
  phone: string;
  role: UserRole;
  branch: UserBranch;
  isActive: boolean;
  createdAt: string;
  totalAssigned?: number;
  activeAssigned?: number;
}

export interface AdminReviewItem {
  _id: string;
  name: string;
  role: string;
  userEmail: string;
  serviceTag: string;
  rating: number;
  quote: string;
  hasInquiry: boolean;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface AdminInquiriesQuery {
  search?: string;
  service?: string;
  branch?: string;
  status?: string;
  priority?: string;
  assignedTo?: string;
  dateFrom?: string;
  dateTo?: string;
  sort?: string;
  page?: number;
  limit?: number;
}

export interface AdminInquiriesResponse {
  inquiries: AdminInquiry[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  filterOptions: {
    services: string[];
  };
}

function getApiBaseUrl(): string {
  const env = (import.meta as { env?: { VITE_API_BASE_URL?: string } }).env;
  return env?.VITE_API_BASE_URL ? env.VITE_API_BASE_URL.replace(/\/+$/, '') : '';
}

async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    ...init,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest',
      ...(init.headers || {}),
    },
  });

  const data = (await response.json().catch(() => ({}))) as T & { error?: string };
  if (!response.ok) {
    throw new Error(data.error || 'Request failed. Please try again.');
  }
  return data;
}

export async function fetchAdminDashboard(): Promise<AdminDashboardResponse> {
  return apiRequest<AdminDashboardResponse>('/api/admin/dashboard', { method: 'GET' });
}

export async function fetchAdminInquiries(
  params: AdminInquiriesQuery
): Promise<AdminInquiriesResponse> {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([key, val]) => {
    if (val !== undefined && val !== null && String(val).trim() !== '') {
      qs.set(key, String(val));
    }
  });
  const suffix = qs.toString() ? `?${qs.toString()}` : '';
  return apiRequest<AdminInquiriesResponse>(`/api/admin/inquiries${suffix}`, { method: 'GET' });
}

export async function fetchAdminInquiryDetail(
  id: string
): Promise<{ inquiry: AdminInquiry; history: InquiryHistoryItem[] }> {
  return apiRequest<{ inquiry: AdminInquiry; history: InquiryHistoryItem[] }>(
    `/api/admin/inquiries/${encodeURIComponent(id)}`,
    { method: 'GET' }
  );
}

export async function fetchAdminInquiryHistory(
  id: string
): Promise<InquiryHistoryItem[]> {
  const res = await apiRequest<{ history: InquiryHistoryItem[] }>(
    `/api/admin/inquiries/${encodeURIComponent(id)}/history`,
    { method: 'GET' }
  );
  return res.history;
}

export async function updateAdminInquiryStatus(
  id: string,
  status: InquiryStatus
): Promise<AdminInquiry> {
  const res = await apiRequest<{ inquiry: AdminInquiry }>(
    `/api/admin/inquiries/${encodeURIComponent(id)}/status`,
    {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }
  );
  return res.inquiry;
}

export async function assignAdminInquiry(
  id: string,
  assignedTo: string | null
): Promise<AdminInquiry> {
  const res = await apiRequest<{ inquiry: AdminInquiry }>(
    `/api/admin/inquiries/${encodeURIComponent(id)}/assign`,
    {
      method: 'PATCH',
      body: JSON.stringify({ assignedTo }),
    }
  );
  return res.inquiry;
}

export async function updateAdminInquiryPriority(
  id: string,
  priority: InquiryPriority
): Promise<AdminInquiry> {
  const res = await apiRequest<{ inquiry: AdminInquiry }>(
    `/api/admin/inquiries/${encodeURIComponent(id)}/priority`,
    {
      method: 'PATCH',
      body: JSON.stringify({ priority }),
    }
  );
  return res.inquiry;
}

export async function addAdminInquiryNote(
  id: string,
  text: string
): Promise<AdminInquiry> {
  const res = await apiRequest<{ inquiry: AdminInquiry }>(
    `/api/admin/inquiries/${encodeURIComponent(id)}/notes`,
    {
      method: 'POST',
      body: JSON.stringify({ text }),
    }
  );
  return res.inquiry;
}

export async function fetchAssignableStaff(): Promise<AdminStaffMember[]> {
  const res = await apiRequest<{ staff: AdminStaffMember[] }>(
    '/api/admin/staff/assignable',
    { method: 'GET' }
  );
  return res.staff;
}

export async function fetchAdminStaff(): Promise<AdminStaffMember[]> {
  const res = await apiRequest<{ staff: AdminStaffMember[] }>('/api/admin/staff', {
    method: 'GET',
  });
  return res.staff;
}

export async function createAdminStaff(input: {
  username: string;
  email: string;
  password: string;
  phone: string;
  role: 'employee' | 'branch_manager' | 'super_admin';
  branch: 'gurugram' | 'una' | 'all';
}): Promise<AdminStaffMember> {
  const res = await apiRequest<{ staff: AdminStaffMember }>('/api/admin/staff', {
    method: 'POST',
    body: JSON.stringify(input),
  });
  return res.staff;
}

export async function updateAdminStaff(
  id: string,
  input: {
    username?: string;
    phone?: string;
    role?: 'employee' | 'branch_manager' | 'super_admin';
    branch?: 'gurugram' | 'una' | 'all';
  }
): Promise<AdminStaffMember> {
  const res = await apiRequest<{ staff: AdminStaffMember }>(
    `/api/admin/staff/${encodeURIComponent(id)}`,
    {
      method: 'PATCH',
      body: JSON.stringify(input),
    }
  );
  return res.staff;
}

export async function toggleAdminStaffStatus(
  id: string,
  isActive: boolean
): Promise<AdminStaffMember> {
  const res = await apiRequest<{ staff: AdminStaffMember }>(
    `/api/admin/staff/${encodeURIComponent(id)}/status`,
    {
      method: 'PATCH',
      body: JSON.stringify({ isActive }),
    }
  );
  return res.staff;
}

export async function fetchAdminReviews(
  status?: 'pending' | 'approved' | 'rejected' | ''
): Promise<AdminReviewItem[]> {
  const suffix = status ? `?status=${encodeURIComponent(status)}` : '';
  const res = await apiRequest<{ reviews: AdminReviewItem[] }>(
    `/api/reviews/admin${suffix}`,
    { method: 'GET' }
  );
  return res.reviews;
}

export async function updateAdminReviewStatus(
  id: string,
  status: 'pending' | 'approved' | 'rejected'
): Promise<AdminReviewItem> {
  const res = await apiRequest<{ review: AdminReviewItem }>(
    `/api/reviews/admin/${encodeURIComponent(id)}`,
    {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }
  );
  return res.review;
}
