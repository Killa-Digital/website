'use client';

import { useActionState, useState } from 'react';
import { login } from '@/app/lib/auth/actions';

const inputClass =
  'w-full rounded-xl border border-[#E7E5ED] bg-white px-4 py-3.5 text-sm text-[#211B35] outline-none transition-colors placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100 disabled:opacity-60';
const labelClass = 'mb-2 block text-sm font-semibold text-[#211B35]';

export function LoginForm() {
  const [state, formAction, pending] = useActionState(login, { error: '' });
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={formAction} className="space-y-5" aria-busy={pending}>
      <fieldset disabled={pending} className="space-y-5">
        <legend className="sr-only">Credenciales de acceso</legend>

        <div>
          <label htmlFor="email" className={labelClass}>
            Correo electrónico
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="username"
            required
            maxLength={254}
            placeholder="correo@ejemplo.com"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="password" className={labelClass}>
            Contraseña
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              required
              placeholder="Introduce tu contraseña"
              className={`${inputClass} pr-12`}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={
                showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'
              }
              className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-4 text-slate-400 hover:text-violet-600"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                {showPassword ? (
                  <>
                    <path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                    <path d="M9.9 5.2A10.5 10.5 0 0 1 22 12a11 11 0 0 1-3.2 4.1M6.2 6.2A12 12 0 0 0 2 12a10.8 10.8 0 0 0 14 6" />
                  </>
                ) : (
                  <>
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                    <circle cx="12" cy="12" r="3" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </fieldset>

      {state.error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {state.error}
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-full bg-violet-600 py-3 pr-3 pl-6 text-sm font-semibold text-white transition-colors hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-70"
      >
        <span className="flex-1 text-center">
          {pending ? 'Verificando credenciales...' : 'Iniciar sesión'}
        </span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15">
          {pending ? (
            <span
              aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white motion-reduce:animate-none"
            />
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          )}
        </span>
      </button>

      <p className="text-center text-xs text-[#787187]">
        Acceso exclusivo para personal autorizado.
      </p>
    </form>
  );
}
