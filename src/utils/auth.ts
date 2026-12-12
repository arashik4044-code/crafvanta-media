export interface AdminCredentials {
  username: string;
  email: string;
  password: string;
}

export const AUTH_STORAGE_KEY = 'crafvanta_admin_auth';
export const CREDENTIALS_STORAGE_KEY = 'crafvanta_admin_credentials';

export const DEFAULT_ADMIN_CREDENTIALS: AdminCredentials = {
  username: 'admin',
  email: 'arashik3456@gmail.com',
  password: 'Crafvanta@2026',
};

export function normalizeCredentials(raw: Partial<AdminCredentials> | null | undefined): AdminCredentials {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_ADMIN_CREDENTIALS };
  }

  return {
    username: typeof raw.username === 'string' && raw.username.trim() ? raw.username.trim() : DEFAULT_ADMIN_CREDENTIALS.username,
    email: typeof raw.email === 'string' && raw.email.trim() ? raw.email.trim() : DEFAULT_ADMIN_CREDENTIALS.email,
    password: typeof raw.password === 'string' && raw.password.length > 0 ? raw.password : DEFAULT_ADMIN_CREDENTIALS.password,
  };
}

export function loadStoredCredentials(): AdminCredentials {
  if (typeof window === 'undefined') {
    return { ...DEFAULT_ADMIN_CREDENTIALS };
  }
  try {
    const saved = localStorage.getItem(CREDENTIALS_STORAGE_KEY);
    if (!saved) return { ...DEFAULT_ADMIN_CREDENTIALS };
    const parsed = JSON.parse(saved) as Partial<AdminCredentials>;
    // If legacy credentials exist with old default password 'admin123' and no username set, upgrade cleanly to new defaults
    if (!parsed.username && parsed.password === 'admin123') {
      const upgraded = { ...DEFAULT_ADMIN_CREDENTIALS, email: parsed.email || DEFAULT_ADMIN_CREDENTIALS.email };
      localStorage.setItem(CREDENTIALS_STORAGE_KEY, JSON.stringify(upgraded));
      return upgraded;
    }
    return normalizeCredentials(parsed);
  } catch {
    return { ...DEFAULT_ADMIN_CREDENTIALS };
  }
}

export function saveStoredCredentials(credentials: AdminCredentials): AdminCredentials {
  const normalized = normalizeCredentials(credentials);
  if (typeof window !== 'undefined') {
    localStorage.setItem(CREDENTIALS_STORAGE_KEY, JSON.stringify(normalized));
  }
  return normalized;
}

export function validateLoginInput(
  username: string,
  password: string
): { valid: boolean; error?: string } {
  if (!username.trim()) {
    return { valid: false, error: 'Please enter your username.' };
  }
  if (!password) {
    return { valid: false, error: 'Please enter your password.' };
  }
  return { valid: true };
}

export function verifyAdminCredentials(
  inputUsername: string,
  inputPassword: string,
  stored: AdminCredentials
): boolean {
  const normalizedInputUser = inputUsername.trim().toLowerCase();
  const normalizedStoredUser = stored.username.trim().toLowerCase();
  return normalizedInputUser === normalizedStoredUser && inputPassword === stored.password;
}
