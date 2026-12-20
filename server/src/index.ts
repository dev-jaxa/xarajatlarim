import express, { type Request, type Response, type NextFunction } from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dbPath = resolve(here, '../../data/expenses.db');
mkdirSync(dirname(dbPath), { recursive: true });
const db = new Database(dbPath);
db.pragma('journal_mode = WAL');
db.exec(`CREATE TABLE IF NOT EXISTS expenses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  amount INTEGER NOT NULL CHECK(amount > 0),
  category TEXT NOT NULL,
  expense_date TEXT NOT NULL,
  note TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
)`);
db.exec(`CREATE TABLE IF NOT EXISTS utility_payments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  service TEXT NOT NULL,
  amount INTEGER NOT NULL CHECK(amount > 0),
  due_date TEXT NOT NULL,
  paid INTEGER NOT NULL DEFAULT 0,
  note TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE TABLE IF NOT EXISTS app_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  display_name TEXT NOT NULL DEFAULT '',
  language TEXT NOT NULL DEFAULT 'uz',
  theme TEXT NOT NULL DEFAULT 'light',
  stickers TEXT NOT NULL DEFAULT '{}',
  dashboard_order TEXT NOT NULL DEFAULT '["total","pending","paid","categories","recent"]',
  avatar TEXT NOT NULL DEFAULT '',
  onboarding_complete INTEGER NOT NULL DEFAULT 0
);
INSERT OR IGNORE INTO app_settings (id) VALUES (1);`);
const settingsColumns = db.prepare('PRAGMA table_info(app_settings)').all() as { name: string }[];
if (!settingsColumns.some((column) => column.name === 'dashboard_order')) db.exec(`ALTER TABLE app_settings ADD COLUMN dashboard_order TEXT NOT NULL DEFAULT '["total","pending","paid","categories","recent"]'`);
if (!settingsColumns.some((column) => column.name === 'avatar')) db.exec(`ALTER TABLE app_settings ADD COLUMN avatar TEXT NOT NULL DEFAULT ''`);

const categories = ['Oziq-ovqat', 'Transport', 'Uy-joy', 'Sog‘liq', 'Ta’lim', 'Ko‘ngilochar', 'Boshqa'];
const utilityServices = ['Elektr', 'Gaz', 'Suv', 'Isitish', 'Internet', 'Boshqa'];
const app = express();
app.disable('x-powered-by');
const port = Number(process.env.PORT || 3001);
const allowedOrigins = new Set([
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  `http://localhost:${port}`,
  `http://127.0.0.1:${port}`,
]);
app.use(cors({ origin: (origin, callback) => callback(null, !origin || allowedOrigins.has(origin)), methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'], allowedHeaders: ['Content-Type'] }));
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'");
  next();
});
app.use(express.json({ limit: '400kb' }));

function fail(res: Response, status: number, code: string, message: string) {
  return res.status(status).json({ error: { code, message } });
}
function validDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}
function validate(body: any): string | null {
  if (!Number.isSafeInteger(body?.amount) || body.amount <= 0 || body.amount > 1_000_000_000_000) return 'Summa 0 dan katta butun so‘m bo‘lishi kerak.';
  if (!categories.includes(body?.category)) return 'Kategoriyani ro‘yxatdan tanlang.';
  if (!validDate(body?.expenseDate)) return 'Sana yaroqli bo‘lishi kerak.';
  if (body?.note != null && (typeof body.note !== 'string' || body.note.length > 300)) return 'Izoh 300 belgidan oshmasligi kerak.';
  return null;
}
const mapRow = (row: any) => ({ id: row.id, amount: row.amount, category: row.category, expenseDate: row.expense_date, note: row.note });
const dateFilter = (from: string | undefined, to: string | undefined) => ({ clause: `${from ? ' AND expense_date >= @from' : ''}${to ? ' AND expense_date <= @to' : ''}`, params: { ...(from ? { from } : {}), ...(to ? { to } : {}) } });

app.get('/api/categories', (_req, res) => res.json({ data: categories }));
app.get('/api/expenses', (req, res) => {
  const from = req.query.from as string | undefined, to = req.query.to as string | undefined;
  const category = req.query.category as string | undefined;
  if (from && !validDate(from) || to && !validDate(to)) return fail(res, 400, 'INVALID_DATE', 'Sana filtri noto‘g‘ri.');
  if (category && !categories.includes(category)) return fail(res, 400, 'INVALID_CATEGORY', 'Kategoriya topilmadi.');
  const f = dateFilter(from, to);
  const rows = db.prepare(`SELECT * FROM expenses WHERE 1=1${f.clause}${category ? ' AND category = @category' : ''} ORDER BY expense_date DESC, id DESC`).all({ ...f.params, ...(category ? { category } : {}) });
  res.json({ data: rows.map(mapRow) });
});
app.post('/api/expenses', (req, res) => {
  const error = validate(req.body); if (error) return fail(res, 400, 'VALIDATION_ERROR', error);
  const result = db.prepare('INSERT INTO expenses (amount, category, expense_date, note) VALUES (?, ?, ?, ?)').run(req.body.amount, req.body.category, req.body.expenseDate, req.body.note?.trim() || null);
  const row = db.prepare('SELECT * FROM expenses WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json({ data: mapRow(row) });
});
app.put('/api/expenses/:id', (req, res) => {
  const error = validate(req.body); if (error) return fail(res, 400, 'VALIDATION_ERROR', error);
  const result = db.prepare("UPDATE expenses SET amount=?, category=?, expense_date=?, note=?, updated_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id=?").run(req.body.amount, req.body.category, req.body.expenseDate, req.body.note?.trim() || null, Number(req.params.id));
  if (!result.changes) return fail(res, 404, 'NOT_FOUND', 'Xarajat topilmadi.');
  res.json({ data: mapRow(db.prepare('SELECT * FROM expenses WHERE id=?').get(Number(req.params.id))) });
});
app.delete('/api/expenses/:id', (req, res) => {
  const result = db.prepare('DELETE FROM expenses WHERE id=?').run(Number(req.params.id));
  if (!result.changes) return fail(res, 404, 'NOT_FOUND', 'Xarajat topilmadi.');
  res.status(204).end();
});
app.get('/api/summary', (req, res) => {
  let from = req.query.from as string | undefined, to = req.query.to as string | undefined;
  if (from && !validDate(from) || to && !validDate(to)) return fail(res, 400, 'INVALID_DATE', 'Sana filtri noto‘g‘ri.');
  if (!from && !to) {
    const now = new Date();
    from = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`;
    to = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate()).padStart(2, '0')}`;
  }
  const f = dateFilter(from, to);
  const total = db.prepare(`SELECT COALESCE(SUM(amount),0) total, COUNT(*) count FROM expenses WHERE 1=1${f.clause}`).get(f.params) as { total: number; count: number };
  const byCategory = db.prepare(`SELECT category, SUM(amount) total, COUNT(*) count FROM expenses WHERE 1=1${f.clause} GROUP BY category ORDER BY total DESC`).all(f.params);
  res.json({ ...total, byCategory });
});
app.get('/api/settings', (_req, res) => {
  const row = db.prepare('SELECT * FROM app_settings WHERE id=1').get() as any;
  res.json({ data: { name: row.display_name, language: row.language, theme: row.theme, stickers: JSON.parse(row.stickers), dashboardOrder: JSON.parse(row.dashboard_order), avatar: row.avatar ?? '', onboardingComplete: Boolean(row.onboarding_complete) } });
});
app.put('/api/settings', (req, res) => {
  const { name, language, theme, stickers, dashboardOrder, avatar, onboardingComplete } = req.body ?? {};
  if (typeof name !== 'string' || name.trim().length > 50) return fail(res, 400, 'INVALID_NAME', 'Ism 50 belgidan oshmasligi kerak.');
  if (!['uz', 'ru', 'en'].includes(language)) return fail(res, 400, 'INVALID_LANGUAGE', 'Tilni ro‘yxatdan tanlang.');
  if (!['light', 'dark'].includes(theme)) return fail(res, 400, 'INVALID_THEME', 'Temani tanlang.');
  if (typeof stickers !== 'object' || stickers === null || Array.isArray(stickers) || Object.values(stickers).some((v) => typeof v !== 'string' || v.length > 12)) return fail(res, 400, 'INVALID_STICKERS', 'Sticker sozlamalari noto‘g‘ri.');
  const widgetIds = ['total', 'pending', 'paid', 'categories', 'recent'];
  if (!Array.isArray(dashboardOrder) || dashboardOrder.length !== widgetIds.length || new Set(dashboardOrder).size !== widgetIds.length || dashboardOrder.some((id) => !widgetIds.includes(id))) return fail(res, 400, 'INVALID_DASHBOARD_ORDER', 'Vidjetlar tartibi noto‘g‘ri.');
  const avatarPreset = typeof avatar === 'string' && /^preset:(sun|leaf|moon|heart|star|sparkle)$/.test(avatar);
  const avatarImage = typeof avatar === 'string' && /^data:image\/(webp|png|jpeg);base64,/.test(avatar);
  if (typeof avatar !== 'string' || avatar.length > 350_000 || (avatar && !avatarPreset && !avatarImage)) return fail(res, 400, 'INVALID_AVATAR', 'Profil rasmi noto‘g‘ri formatda.');
  db.prepare('UPDATE app_settings SET display_name=?, language=?, theme=?, stickers=?, dashboard_order=?, avatar=?, onboarding_complete=? WHERE id=1').run(name.trim(), language, theme, JSON.stringify(stickers), JSON.stringify(dashboardOrder), avatar, onboardingComplete ? 1 : 0);
  res.json({ data: { name: name.trim(), language, theme, stickers, dashboardOrder, avatar, onboardingComplete: Boolean(onboardingComplete) } });
});
const mapUtility = (row: any) => ({ id: row.id, service: row.service, amount: row.amount, dueDate: row.due_date, paid: Boolean(row.paid), note: row.note });
function validateUtility(body: any): string | null {
  if (!utilityServices.includes(body?.service)) return 'Xizmat turini ro‘yxatdan tanlang.';
  if (!Number.isSafeInteger(body?.amount) || body.amount <= 0 || body.amount > 1_000_000_000_000) return 'Summa 0 dan katta butun so‘m bo‘lishi kerak.';
  if (!validDate(body?.dueDate)) return 'To‘lov muddatini to‘g‘ri kiriting.';
  if (typeof body?.paid !== 'boolean') return 'To‘lov holatini tanlang.';
  if (body?.note != null && (typeof body.note !== 'string' || body.note.length > 300)) return 'Izoh 300 belgidan oshmasligi kerak.';
  return null;
}
app.get('/api/utilities', (req, res) => {
  const paid = req.query.paid;
  if (paid !== undefined && paid !== 'true' && paid !== 'false') return fail(res, 400, 'INVALID_STATUS', 'To‘lov holati filtri noto‘g‘ri.');
  const rows = db.prepare(`SELECT * FROM utility_payments ${paid === undefined ? '' : 'WHERE paid=?'} ORDER BY paid ASC, due_date ASC, id DESC`).all(...(paid === undefined ? [] : [paid === 'true' ? 1 : 0]));
  res.json({ data: rows.map(mapUtility) });
});
app.post('/api/utilities', (req, res) => {
  const error = validateUtility(req.body); if (error) return fail(res, 400, 'VALIDATION_ERROR', error);
  const result = db.prepare('INSERT INTO utility_payments (service, amount, due_date, paid, note) VALUES (?, ?, ?, ?, ?)').run(req.body.service, req.body.amount, req.body.dueDate, req.body.paid ? 1 : 0, req.body.note?.trim() || null);
  res.status(201).json({ data: mapUtility(db.prepare('SELECT * FROM utility_payments WHERE id=?').get(result.lastInsertRowid)) });
});
app.put('/api/utilities/:id', (req, res) => {
  const error = validateUtility(req.body); if (error) return fail(res, 400, 'VALIDATION_ERROR', error);
  const result = db.prepare("UPDATE utility_payments SET service=?, amount=?, due_date=?, paid=?, note=?, updated_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id=?").run(req.body.service, req.body.amount, req.body.dueDate, req.body.paid ? 1 : 0, req.body.note?.trim() || null, Number(req.params.id));
  if (!result.changes) return fail(res, 404, 'NOT_FOUND', 'Kommunal to‘lov topilmadi.');
  res.json({ data: mapUtility(db.prepare('SELECT * FROM utility_payments WHERE id=?').get(Number(req.params.id))) });
});
app.delete('/api/utilities/:id', (req, res) => {
  const result = db.prepare('DELETE FROM utility_payments WHERE id=?').run(Number(req.params.id));
  if (!result.changes) return fail(res, 404, 'NOT_FOUND', 'Kommunal to‘lov topilmadi.');
  res.status(204).end();
});
app.use(express.static(resolve(here, '../../dist')));
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const parseError = err as { type?: string };
  if (parseError?.type === 'entity.too.large') return fail(res, 413, 'PAYLOAD_TOO_LARGE', 'So‘rov hajmi ruxsat etilgan chegaradan katta.');
  if (parseError?.type === 'entity.parse.failed') return fail(res, 400, 'INVALID_JSON', 'JSON ma’lumoti noto‘g‘ri formatda.');
  console.error(err);
  return fail(res, 500, 'SERVER_ERROR', 'Serverda xatolik yuz berdi. Qayta urinib ko‘ring.');
});
app.listen(port, '127.0.0.1', () => console.log(`API http://127.0.0.1:${port} | SQLite ${dbPath}`));
