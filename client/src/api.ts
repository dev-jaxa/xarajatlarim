import type { AppSettings, Expense, ExpenseInput, Summary, UtilityInput, UtilityPayment } from './types';

const staticMode = import.meta.env.VITE_STATIC_MODE === 'true';
const keys = { expenses: 'xarajatlarim.expenses.v1', utilities: 'xarajatlarim.utilities.v1', settings: 'xarajatlarim.settings.v1' };
const defaults: AppSettings = { name: '', language: 'uz', theme: 'light', stickers: {}, dashboardOrder: ['total', 'pending', 'paid', 'categories', 'recent'], avatar: '', onboardingComplete: false };
function read<T>(key: string, fallback: T): T {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) as T : fallback; } catch { return fallback; }
}
function write<T>(key: string, value: T) { localStorage.setItem(key, JSON.stringify(value)); }
function filterExpenses(query: string) {
  const params = new URLSearchParams(query);
  return read<Expense[]>(keys.expenses, []).filter(row => (!params.get('from') || row.expenseDate >= params.get('from')!) && (!params.get('to') || row.expenseDate <= params.get('to')!) && (!params.get('category') || row.category === params.get('category'))).sort((a, b) => b.expenseDate.localeCompare(a.expenseDate) || b.id - a.id);
}
function makeSummary(query: string): Summary {
  const rows = filterExpenses(query); const grouped = new Map<string, { category: Expense['category']; total: number; count: number }>();
  for (const row of rows) { const item = grouped.get(row.category) ?? { category: row.category, total: 0, count: 0 }; item.total += row.amount; item.count++; grouped.set(row.category, item); }
  return { total: rows.reduce((sum, row) => sum + row.amount, 0), count: rows.length, byCategory: [...grouped.values()].sort((a, b) => b.total - a.total) };
}
const nextId = (rows: { id: number }[]) => rows.reduce((max, row) => Math.max(max, row.id), 0) + 1;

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
  expenses: async (query: string) => staticMode ? filterExpenses(query) : (await request<{ data: Expense[] }>(`/expenses${query}`)).data,
  summary: async (query: string) => staticMode ? makeSummary(query) : request<Summary>(`/summary${query}`),
  create: async (input: ExpenseInput) => {
    if (!staticMode) return request<{ data: Expense }>('/expenses', { method: 'POST', body: JSON.stringify(input) });
    const rows = read<Expense[]>(keys.expenses, []); const data = { ...input, id: nextId(rows) }; write(keys.expenses, [data, ...rows]); return { data };
  },
  update: async (id: number, input: ExpenseInput) => {
    if (!staticMode) return request<{ data: Expense }>(`/expenses/${id}`, { method: 'PUT', body: JSON.stringify(input) });
    const rows = read<Expense[]>(keys.expenses, []); const data = { ...input, id }; write(keys.expenses, rows.map(row => row.id === id ? data : row)); return { data };
  },
  remove: async (id: number) => { if (!staticMode) return request<void>(`/expenses/${id}`, { method: 'DELETE' }); write(keys.expenses, read<Expense[]>(keys.expenses, []).filter(row => row.id !== id)); },
  settings: async () => staticMode ? { data: read<AppSettings>(keys.settings, defaults) } : request<{ data: AppSettings }>('/settings'),
  saveSettings: async (settings: AppSettings) => { if (!staticMode) return request<{ data: AppSettings }>('/settings', { method: 'PUT', body: JSON.stringify(settings) }); const data = { ...settings, name: settings.name.trim() }; write(keys.settings, data); return { data }; },
  utilities: async () => staticMode ? read<UtilityPayment[]>(keys.utilities, []).sort((a, b) => b.dueDate.localeCompare(a.dueDate) || b.id - a.id) : (await request<{ data: UtilityPayment[] }>('/utilities')).data,
  createUtility: async (input: UtilityInput) => {
    if (!staticMode) return request<{ data: UtilityPayment }>('/utilities', { method: 'POST', body: JSON.stringify(input) });
    const rows = read<UtilityPayment[]>(keys.utilities, []); const data = { ...input, id: nextId(rows) }; write(keys.utilities, [data, ...rows]); return { data };
  },
  updateUtility: async (id: number, input: UtilityInput) => {
    if (!staticMode) return request<{ data: UtilityPayment }>(`/utilities/${id}`, { method: 'PUT', body: JSON.stringify(input) });
    const rows = read<UtilityPayment[]>(keys.utilities, []); const data = { ...input, id }; write(keys.utilities, rows.map(row => row.id === id ? data : row)); return { data };
  },
  removeUtility: async (id: number) => { if (!staticMode) return request<void>(`/utilities/${id}`, { method: 'DELETE' }); write(keys.utilities, read<UtilityPayment[]>(keys.utilities, []).filter(row => row.id !== id)); },
};
