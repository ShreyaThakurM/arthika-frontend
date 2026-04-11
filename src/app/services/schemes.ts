import api from './api';

export interface Scheme {
  id: string;
  name: string;
  description: string;
  short_description: string;
  eligibility: any;
  benefits: string[];
  category: string;
  state: string;
  type: string;
  status: string;
  source_url: string;
  ministry: string;
  deadline: string;
  tags: string[];
  created_at: string;
  updated_at: string;
}

export interface SchemesResponse {
  total: number;
  page: number;
  page_size: number;
  schemes: Scheme[];
}

export interface SchemeFilters {
  state?: string;
  category?: string;
  type?: string;
  status?: string;
  search?: string;
  page?: number;
  page_size?: number;
}

export const schemesService = {
  getAll: async (filters: SchemeFilters = {}): Promise<SchemesResponse> => {
    const params = new URLSearchParams();
    if (filters.state) params.append('state', filters.state);
    if (filters.category) params.append('category', filters.category);
    if (filters.type) params.append('type', filters.type);
    if (filters.status) params.append('status', filters.status);
    if (filters.search) params.append('search', filters.search);
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.page_size) params.append('page_size', filters.page_size.toString());
    const response = await api.get(`/schemes?${params.toString()}`);
    return response.data;
  },

  getById: async (id: string): Promise<Scheme> => {
    const response = await api.get(`/schemes/${id}`);
    return response.data;
  },

  getCategories: async (): Promise<{ categories: string[] }> => {
    const response = await api.get('/categories');
    return response.data;
  },

  getStates: async (): Promise<{ states: string[] }> => {
    const response = await api.get('/states');
    return response.data;
  },
};