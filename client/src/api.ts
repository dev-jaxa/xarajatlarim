import type { AppSettings, Expense, ExpenseInput, Summary, UtilityInput, UtilityPayment } from './types';
async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`/api${path}`, { ...options, headers: { 'Content-Type': 'application/json', ...options?.headers } });
  if (!response.ok) {
    const result = await response.json().catch(() => null);
    throw new Error(result?.error?.message || 'So‘rovni bajarib bo‘lmadi.');
  }
  if (response.status === 204) return undefined as T;
  return response.json();
}
export const api = {
  expenses: async (query: string) => (await request<{ data: Expense[] }>(`/expenses${query}`)).data,
  summary: (query: string) => request<Summary>(`/summary${query}`),
  create: (input: ExpenseInput) => request<{ data: Expense }>('/expenses', { method: 'POST', body: JSON.stringify(input) }),
  update: (id: number, input: ExpenseInput) => request<{ data: Expense }>(`/expenses/${id}`, { method: 'PUT', body: JSON.stringify(input) }),
  remove: (id: number) => request<void>(`/expenses/${id}`, { method: 'DELETE' }),
  settings: () => request<{ data: AppSettings }>('/settings'),
  saveSettings: (settings: AppSettings) => request<{ data: AppSettings }>('/settings', { method: 'PUT', body: JSON.stringify(settings) }),
  utilities: async () => (await request<{ data: UtilityPayment[] }>('/utilities')).data,
  createUtility: (input: UtilityInput) => request<{ data: UtilityPayment }>('/utilities', { method: 'POST', body: JSON.stringify(input) }),
  updateUtility: (id: number, input: UtilityInput) => request<{ data: UtilityPayment }>(`/utilities/${id}`, { method: 'PUT', body: JSON.stringify(input) }),
  removeUtility: (id: number) => request<void>(`/utilities/${id}`, { method: 'DELETE' }),
};
