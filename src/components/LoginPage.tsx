import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Lock, ShieldCheck, User } from 'lucide-react';
import { AgencySettings } from '../types';
import {
  AdminCredentials,
  validateLoginInput,
  verifyAdminCredentials,
} from '../utils/auth';

interface LoginPageProps {
  settings: AgencySettings;
  credentials: AdminCredentials;
  onLoginSuccess: () => void;
  onBackHome: () => void;
}

export function LoginPage({
  settings,
  credentials,
  onLoginSuccess,
  onBackHome,
}: LoginPageProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateLoginInput(username, password);
    if (!validation.valid) {
      setError(validation.error || 'Please enter your username and password.');
      return;
    }

    if (!verifyAdminCredentials(username, password, credentials)) {
      setError('Invalid username or password. Please check your credentials and try again.');
      return;
    }

    setError('');
    if (rememberMe && typeof window !== 'undefined') {
      localStorage.setItem('crafvanta_admin_auth', 'true');
    }
    onLoginSuccess();
  };

  return (
    <main className="min-h-[calc(100vh-5rem)] bg-slate-50 dark:bg-[#060911] flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Subtle architectural background glows */}
      <div className="absolute -top-24 left-1/4 w-[480px] h-[360px] bg-emerald-500/10 dark:bg-emerald-500/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-24 right-1/4 w-[420px] h-[320px] bg-teal-500/10 dark:bg-teal-500/10 rounded-full blur-[110px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="w-full max-w-4xl grid md:grid-cols-12 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl relative z-10"
      >
        {/* Left Studio Brand Panel */}
        <div className="md:col-span-5 bg-slate-950 text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/80 via-slate-950 to-slate-950 pointer-events-none" />
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-3">
              {settings.logoUrl ? (
                <img
                  src={settings.logoUrl}
                  alt={settings.agencyName}
                  className="h-9 max-w-[160px] object-contain"
                />
              ) : (
                <>
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-md ring-1 ring-white/15"
                    style={{
                      background: `linear-gradient(135deg, ${settings.primaryColor || '#059669'}, #0f172a)`,
                    }}
                  >
                    <span className="font-black text-xl tracking-tighter">C</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-black tracking-widest uppercase leading-none">
                      CRAFVANTA
                    </span>
                    <span className="text-[10px] font-bold tracking-[0.25em] text-emerald-400 uppercase leading-tight mt-0.5">
                      MEDIA PORTAL
                    </span>
                  </div>
                </>
              )}
            </div>

            <div className="space-y-3 pt-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span>Workspace Access</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                Sign in to manage your agency operations.
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Access client inbox enquiries, project deliveries, team tasks, attendance, payroll, and live website content from one unified portal.
              </p>
            </div>
          </div>

          <div className="relative z-10 pt-8 mt-8 border-t border-slate-800/80">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Website</span>
            </button>
          </div>
        </div>

        {/* Right Login Form Panel */}
        <div className="md:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
          <div className="max-w-sm w-full mx-auto space-y-6">
            <div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                Administrator Login
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Enter your username and password to open the dashboard.
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900/60 text-rose-700 dark:text-rose-300 text-xs font-medium"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="login-username"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Username
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="login-username"
                    name="username"
                    type="text"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter your username"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-600 transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="login-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-600 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1 cursor-pointer transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <span>Keep me signed in</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
