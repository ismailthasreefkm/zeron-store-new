// API client utility for making requests to backend endpoints

const API_BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  error?: string;
  data?: T;
  count?: number;
}

export interface ApiError {
  success: false;
  error: string;
}

/**
 * Get Authorization header with JWT token
 */
function getAuthHeader(): Record<string, string> {
  if (typeof window === 'undefined') {
    return {};
  }

  const token = localStorage.getItem('authToken');
  if (!token) {
    return {};
  }

  return {
    'Authorization': `Bearer ${token}`,
  };
}

/**
 * Make an API request
 */
async function apiRequest<T = any>(
  endpoint: string,
  options: RequestInit & { params?: Record<string, string | number | boolean> } = {}
): Promise<ApiResponse<T>> {
  const { params, ...fetchOptions } = options;

  // Build URL with query parameters
  let url = `${API_BASE_URL}/api${endpoint}`;
  if (params) {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        query.append(key, String(value));
      }
    });
    if (query.toString()) {
      url += `?${query.toString()}`;
    }
  }

  // Set default headers
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...getAuthHeader(),
    ...(fetchOptions.headers as Record<string, string> || {}),
  };

  try {
    const response = await fetch(url, {
      ...fetchOptions,
      headers,
    });

    const data: ApiResponse<T> = await response.json();

    // Check if response is not ok
    if (!response.ok) {
      return {
        success: false,
        error: data.error || `Error: ${response.statusText}`,
      };
    }

    return data;
  } catch (error) {
    console.error('API request error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to make API request',
    };
  }
}

/**
 * GET request
 */
export async function apiGet<T = any>(
  endpoint: string,
  params?: Record<string, string | number | boolean>
): Promise<ApiResponse<T>> {
  return apiRequest<T>(endpoint, { method: 'GET', params });
}

/**
 * POST request
 */
export async function apiPost<T = any>(
  endpoint: string,
  data?: any,
  params?: Record<string, string | number | boolean>
): Promise<ApiResponse<T>> {
  return apiRequest<T>(endpoint, {
    method: 'POST',
    body: data ? JSON.stringify(data) : undefined,
    params,
  });
}

/**
 * PUT request
 */
export async function apiPut<T = any>(
  endpoint: string,
  data?: any
): Promise<ApiResponse<T>> {
  return apiRequest<T>(endpoint, {
    method: 'PUT',
    body: data ? JSON.stringify(data) : undefined,
  });
}

/**
 * DELETE request
 */
export async function apiDelete<T = any>(
  endpoint: string
): Promise<ApiResponse<T>> {
  return apiRequest<T>(endpoint, {
    method: 'DELETE',
  });
}

/**
 * Auth API calls
 */
export const authApi = {
  register: (data: {
    email: string;
    firstName: string;
    lastName: string;
    password: string;
    confirmPassword: string;
  }) => apiPost<{ user: any; token: string }>('/auth/register', data),

  login: (data: { email: string; password: string }) =>
    apiPost<{ user: any; token: string }>('/auth/login', data),

  verify: () => apiPost<any>('/auth/verify'),

  profile: () => apiGet<any>('/auth/profile'),

  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
    }
  },
};

/**
 * Products API calls
 */
export const productsApi = {
  getAll: (params?: { category?: string; search?: string }) =>
    apiGet<any[]>('/products', params),

  getById: (id: string) => apiGet<any>(`/products/${id}`),

  create: (data: any) => apiPost<any>('/products', data),

  update: (id: string, data: any) => apiPut<any>(`/products/${id}`, data),

  delete: (id: string) => apiDelete<any>(`/products/${id}`),
};

/**
 * Orders API calls
 */
export const ordersApi = {
  create: (data: {
    userEmail: string;
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    paymentMethod: string;
    items: Array<{ productId: string; quantity: number }>;
  }) => apiPost<any>('/orders', data),

  getByEmail: (email: string) => apiGet<any[]>('/orders', { email }),
};

/**
 * Store token in localStorage
 */
export function storeToken(token: string) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('authToken', token);
  }
}

/**
 * Get token from localStorage
 */
export function getToken(): string | null {
  if (typeof window === 'undefined') {
    return null;
  }
  return localStorage.getItem('authToken');
}

/**
 * Store user in localStorage
 */
export function storeUser(user: any) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('user', JSON.stringify(user));
  }
}

/**
 * Get user from localStorage
 */
export function getUser(): any {
  if (typeof window === 'undefined') {
    return null;
  }
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  return getToken() !== null;
}
