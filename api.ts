import {
  CareerInquiryDTO,
  ContactInquiryDTO,
  PortfolioDTO,
  ServiceDTO,
  TestimonialDTO,
} from '../data/techData';

const TOKEN_KEY = 'tt_admin_token';

export function getAdminToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAdminToken(token: string | null) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const token = getAdminToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> | undefined),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(url, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || `Request failed with status ${res.status}`);
  }
  return data as T;
}

export const api = {
  getHealth: () => request<{ status: string; dbEngine: string }>('/api/health'),

  // Public content endpoints
  getServices: () => request<ServiceDTO[]>('/api/services'),
  getPortfolio: () => request<PortfolioDTO[]>('/api/portfolio'),
  getTestimonials: () => request<TestimonialDTO[]>('/api/testimonials'),

  // Public inquiry forms
  submitContact: (payload: {
    full_name: string;
    email: string;
    phone: string;
    company_name: string;
    service_required: string;
    project_details: string;
    message: string;
  }) => request<{ id: number; message: string }>('/api/contacts', {
    method: 'POST',
    body: JSON.stringify(payload),
  }),

  submitCareer: (payload: {
    full_name: string;
    email: string;
    phone: string;
    track: string;
    experience_level: string;
    portfolio_url: string;
    message: string;
  }) => request<{ id: number; message: string }>('/api/careers', {
    method: 'POST',
    body: JSON.stringify(payload),
  }),

  // Admin authentication
  loginAdmin: (email: string, password: string) =>
    request<{ token: string; admin: { email: string } }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  // Admin Services CRUD
  createService: (payload: Omit<ServiceDTO, 'id'>) =>
    request<ServiceDTO>('/api/admin/services', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateService: (id: number, payload: Omit<ServiceDTO, 'id'>) =>
    request<ServiceDTO>(`/api/admin/services/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteService: (id: number) =>
    request<{ ok: boolean }>(`/api/admin/services/${id}`, { method: 'DELETE' }),

  // Admin Portfolio CRUD
  createPortfolio: (payload: Omit<PortfolioDTO, 'id'>) =>
    request<PortfolioDTO>('/api/admin/portfolio', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updatePortfolio: (id: number, payload: Omit<PortfolioDTO, 'id'>) =>
    request<PortfolioDTO>(`/api/admin/portfolio/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deletePortfolio: (id: number) =>
    request<{ ok: boolean }>(`/api/admin/portfolio/${id}`, { method: 'DELETE' }),

  // Admin Testimonials CRUD
  createTestimonial: (payload: Omit<TestimonialDTO, 'id'>) =>
    request<TestimonialDTO>('/api/admin/testimonials', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateTestimonial: (id: number, payload: Omit<TestimonialDTO, 'id'>) =>
    request<TestimonialDTO>(`/api/admin/testimonials/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteTestimonial: (id: number) =>
    request<{ ok: boolean }>(`/api/admin/testimonials/${id}`, { method: 'DELETE' }),

  // Admin Contact & Career Enquiries
  getContacts: () => request<ContactInquiryDTO[]>('/api/admin/contacts'),
  updateContactStatus: (id: number, status: ContactInquiryDTO['status']) =>
    request<{ ok: boolean }>(`/api/admin/contacts/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  deleteContact: (id: number) =>
    request<{ ok: boolean }>(`/api/admin/contacts/${id}`, { method: 'DELETE' }),

  getCareers: () => request<CareerInquiryDTO[]>('/api/admin/careers'),
  updateCareerStatus: (id: number, status: CareerInquiryDTO['status']) =>
    request<{ ok: boolean }>(`/api/admin/careers/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  deleteCareer: (id: number) =>
    request<{ ok: boolean }>(`/api/admin/careers/${id}`, { method: 'DELETE' }),
};
