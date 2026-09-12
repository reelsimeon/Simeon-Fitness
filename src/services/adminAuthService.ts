/**
 * Admin Authentication Service
 * Manages admin access and authorization for Coach Simeon
 */

export interface AdminUser {
  email: string;
  isAdmin: boolean;
  lastLogin: string;
  permissions: AdminPermission[];
}

export type AdminPermission = 
  | 'github_integration'
  | 'email_broadcast'
  | 'athlete_management'
  | 'admin_panel'
  | 'analytics';

const AUTHORIZED_ADMIN_EMAIL = 'aondoaversimeon.business@gmail.com';
const ADMIN_SESSION_KEY = 'simeon_fitness_admin_session_v1';

/**
 * Validate admin credentials
 */
export function validateAdminEmail(email: string): boolean {
  return email.toLowerCase().trim() === AUTHORIZED_ADMIN_EMAIL.toLowerCase();
}

/**
 * Create admin session
 */
export function createAdminSession(email: string): AdminUser | null {
  if (!validateAdminEmail(email)) {
    console.warn(`⚠️ Unauthorized admin login attempt: ${email}`);
    return null;
  }

  const adminUser: AdminUser = {
    email,
    isAdmin: true,
    lastLogin: new Date().toISOString(),
    permissions: [
      'github_integration',
      'email_broadcast',
      'athlete_management',
      'admin_panel',
      'analytics',
    ],
  };

  try {
    localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(adminUser));
    console.log('✅ Admin session created for:', email);
    return adminUser;
  } catch (err) {
    console.error('Failed to create admin session:', err);
    return null;
  }
}

/**
 * Get current admin session
 */
export function getAdminSession(): AdminUser | null {
  try {
    const raw = localStorage.getItem(ADMIN_SESSION_KEY);
    if (!raw) return null;

    const session: AdminUser = JSON.parse(raw);
    
    // Validate session email is still authorized
    if (!validateAdminEmail(session.email)) {
      clearAdminSession();
      return null;
    }

    return session;
  } catch (err) {
    console.error('Failed to load admin session:', err);
    return null;
  }
}

/**
 * Check if user has admin permission
 */
export function hasAdminPermission(permission: AdminPermission): boolean {
  const session = getAdminSession();
  if (!session) return false;
  return session.permissions.includes(permission);
}

/**
 * Clear admin session (logout)
 */
export function clearAdminSession(): void {
  try {
    localStorage.removeItem(ADMIN_SESSION_KEY);
    console.log('✅ Admin session cleared');
  } catch (err) {
    console.error('Failed to clear admin session:', err);
  }
}

/**
 * Check if GitHub features should be available
 */
export function isGitHubAccessEnabled(): boolean {
  return hasAdminPermission('github_integration');
}

/**
 * Check if email broadcast is enabled
 */
export function isEmailBroadcastEnabled(): boolean {
  return hasAdminPermission('email_broadcast');
}

/**
 * Get admin email
 */
export function getAdminEmail(): string | null {
  const session = getAdminSession();
  return session?.email || null;
}
