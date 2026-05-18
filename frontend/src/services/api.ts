import axios, { AxiosInstance } from 'axios';
import { useAuthStore } from '../store/useAuthStore';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

class APIClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add token to requests
    this.client.interceptors.request.use((config) => {
      const token = useAuthStore.getState().token;
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Handle errors
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          useAuthStore.getState().logout();
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async register(email: string, name: string, password: string) {
    const res = await this.client.post('/auth/register', {
      email,
      name,
      password,
    });
    return res.data;
  }

  async login(email: string, password: string) {
    const res = await this.client.post('/auth/login', {
      email,
      password,
    });
    return res.data;
  }

  async getCurrentUser() {
    const res = await this.client.get('/auth/me');
    return res.data;
  }

  // Budget endpoints
  async getBudgets() {
    const res = await this.client.get('/budgets');
    return res.data;
  }

  async getBudget(budgetId: string) {
    const res = await this.client.get(`/budgets/${budgetId}`);
    return res.data;
  }

  async createBudget(data: any) {
    const res = await this.client.post('/budgets', data);
    return res.data;
  }

  async updateBudget(budgetId: string, data: any) {
    const res = await this.client.put(`/budgets/${budgetId}`, data);
    return res.data;
  }

  async deleteBudget(budgetId: string) {
    const res = await this.client.delete(`/budgets/${budgetId}`);
    return res.data;
  }

  // Envelope endpoints
  async getEnvelopes(budgetId: string) {
    const res = await this.client.get(`/budgets/${budgetId}/envelopes`);
    return res.data;
  }

  async createEnvelope(budgetId: string, data: any) {
    const res = await this.client.post(`/budgets/${budgetId}/envelopes`, data);
    return res.data;
  }

  async updateEnvelope(envelopeId: string, data: any) {
    const res = await this.client.put(`/envelopes/${envelopeId}`, data);
    return res.data;
  }

  async deleteEnvelope(envelopeId: string) {
    const res = await this.client.delete(`/envelopes/${envelopeId}`);
    return res.data;
  }

  // Transaction endpoints
  async getTransactions(budgetId: string, startDate?: string, endDate?: string) {
    let url = `/budgets/${budgetId}/transactions`;
    if (startDate && endDate) {
      url += `?startDate=${startDate}&endDate=${endDate}`;
    }
    const res = await this.client.get(url);
    return res.data;
  }

  async createTransaction(budgetId: string, data: any) {
    const res = await this.client.post(`/budgets/${budgetId}/transactions`, data);
    return res.data;
  }

  async updateTransaction(budgetId: string, transactionId: string, data: any) {
    const res = await this.client.put(
      `/budgets/${budgetId}/transactions/${transactionId}`,
      data
    );
    return res.data;
  }

  async deleteTransaction(budgetId: string, transactionId: string) {
    const res = await this.client.delete(
      `/budgets/${budgetId}/transactions/${transactionId}`
    );
    return res.data;
  }

  // Savings Goals endpoints
  async getSavingsGoals(budgetId: string) {
    const res = await this.client.get(`/budgets/${budgetId}/savings-goals`);
    return res.data;
  }

  async createSavingsGoal(budgetId: string, data: any) {
    const res = await this.client.post(`/budgets/${budgetId}/savings-goals`, data);
    return res.data;
  }

  // OFX endpoints
  async uploadOFX(budgetId: string, fileContent: string) {
    const res = await this.client.post('/ofx/upload', {
      budgetId,
      fileContent,
    });
    return res.data;
  }

  async confirmOFXImport(importId: string, budgetId: string, envelopeId: string, transactions: any[]) {
    const res = await this.client.post(`/ofx/${importId}/confirm`, {
      budgetId,
      envelopeId,
      transactionsToImport: transactions,
    });
    return res.data;
  }

  async getOFXHistory(budgetId: string) {
    const res = await this.client.get(`/ofx/history/${budgetId}`);
    return res.data;
  }
}

export const api = new APIClient();
