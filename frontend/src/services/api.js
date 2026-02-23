const API_BASE_URL = '/api';

// Helper pour gérer les erreurs
const handleResponse = async (response) => {
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.message || data.error || 'Une erreur est survenue');
  }
  
  return data;
};

// Helper pour les requêtes authentifiées
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return token ? { 'Authorization': `Bearer ${token}` } : {};
};

// ============ AUTH ============

export const authService = {
  async register(userData) {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return handleResponse(response);
  },

  async login(email, password) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return handleResponse(response);
  },

  async getProfile() {
    const response = await fetch(`${API_BASE_URL}/auth/profile`, {
      headers: {
        ...getAuthHeaders()
      }
    });
    return handleResponse(response);
  },

  async updateProfile(profileData) {
    const response = await fetch(`${API_BASE_URL}/auth/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders()
      },
      body: JSON.stringify(profileData)
    });
    return handleResponse(response);
  },

  async changePassword(currentPassword, newPassword) {
    const response = await fetch(`${API_BASE_URL}/auth/change-password`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders()
      },
      body: JSON.stringify({ currentPassword, newPassword })
    });
    return handleResponse(response);
  }
};

// ============ PACKS & CATEGORIES ============

export const packsService = {
  async getCategories() {
    const response = await fetch(`${API_BASE_URL}/categories`);
    return handleResponse(response);
  },

  async getPacks(filters = {}) {
    const params = new URLSearchParams();
    if (filters.category) params.append('category', filters.category);
    if (filters.featured) params.append('featured', 'true');
    
    const url = `${API_BASE_URL}/packs${params.toString() ? '?' + params.toString() : ''}`;
    const response = await fetch(url);
    return handleResponse(response);
  },

  async getPackBySlug(slug) {
    const response = await fetch(`${API_BASE_URL}/packs/${slug}`);
    return handleResponse(response);
  },

  async getFeaturedPacks() {
    const response = await fetch(`${API_BASE_URL}/packs-featured`);
    return handleResponse(response);
  },

  async checkAvailability(packId, startDate, endDate, quantity) {
    const response = await fetch(`${API_BASE_URL}/packs/${packId}/availability`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ startDate, endDate, quantity })
    });
    return handleResponse(response);
  }
};

// ============ ORDERS ============

export const ordersService = {
  async createOrder(orderData) {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders()
      },
      body: JSON.stringify(orderData)
    });
    return handleResponse(response);
  },

  async getOrders() {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      headers: {
        ...getAuthHeaders()
      }
    });
    return handleResponse(response);
  },

  async getOrderByNumber(orderNumber) {
    const response = await fetch(`${API_BASE_URL}/orders/${orderNumber}`, {
      headers: {
        ...getAuthHeaders()
      }
    });
    return handleResponse(response);
  },

  async payOrder(orderNumber) {
    const response = await fetch(`${API_BASE_URL}/orders/${orderNumber}/pay`, {
      method: 'POST',
      headers: {
        ...getAuthHeaders()
      }
    });
    return handleResponse(response);
  },

  async cancelOrder(orderNumber) {
    const response = await fetch(`${API_BASE_URL}/orders/${orderNumber}/cancel`, {
      method: 'POST',
      headers: {
        ...getAuthHeaders()
      }
    });
    return handleResponse(response);
  }
};