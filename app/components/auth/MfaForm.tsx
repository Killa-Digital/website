'use client';

import { useRef, useState, useTransition, type FormEvent } from 'react';
import { enrollMfaAction, verifyMfaAction } from '@/app/lib/auth/mfa.actions';
import { logout } from '@/app/lib/auth/actions';

interface MfaFactor {
  id: string;
  name: string;
}

interface Enrollment {
  factorId: string;
  qrCode: string;
  secret: string;
}

interface MfaFormProps {
  factors: MfaFactor[];
}

const buttonClass =
  'flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-violet-600 px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60';

export function MfaForm({ factors }: MfaFormProps) {
  const isEnrollment = factors.length === 0;
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [selectedFactor, setSelectedFactor] = useState(factors[0]?.id ?? '');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [showSecret, setShowSecret] = useState(false);
  const [pending, startTransition] = useTransition();
  const busyRef = useRef(false);

  const factorId = isEnrollment ? (enrollment?.factorId ?? '') : selectedFactor;

  function handleEnrollment() {
    if (busyRef.current) return;

    busyRef.current = true;
    setError('');

    startTransition(async () => {
      try {
        const result = await enrollMfaAction();

        if (!result.success) {
          setError(result.error);
          return;
        }

        setEnrollment({
          factorId: result.factorId,
          qrCode: result.qrCode,
          secret: result.secret,
        });

        setCode('');
      } catch {
        setError(
          'No pudimos iniciar la configuración. Recarga la página e inténtalo nuevamente.'
        );
      } finally {
        busyRef.current = false;
      }
    });
  }

  function handleVerify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (busyRef.current || !factorId || !/^\d{6}$/.test(code)) return;

    busyRef.current = true;
    setError('');

    startTransition(async () => {
      try {
        const result = await verifyMfaAction({ factorId, code });

        if (result && !result.success) {
          setError(result.error);
          setCode('');
        }
      } finally {
        busyRef.current = false;
      }
    });
  }

  return (
    <div className="space-y-6">
      {isEnrollment && !enrollment ? (
        <div className="space-y-5">
          <div className="rounded-2xl border border-violet-100 bg-violet-50 p-5">
            <p className="text-sm font-semibold text-violet-900">
              Configura tu aplicación autenticadora
            </p>
            <p className="mt-2 text-sm leading-relaxed text-violet-700">
              Utiliza Google Authenticator, Microsoft Authenticator u otra
              aplicación compatible con códigos TOTP.
            </p>
          </div>

          <button
            type="button"
            onClick={handleEnrollment}
            disabled={pending}
            className={buttonClass}
          >
            {pending ? 'Generando código...' : 'Configurar autenticador'}
          </button>
        </div>
      ) : (
        <form onSubmit={handleVerify} className="space-y-5" aria-busy={pending}>
          {isEnrollment && enrollment ? (
            <div className="space-y-4">
              <div className="rounded-2xl border border-[#E7E5ED] bg-white p-5 text-center">
                <p className="mb-4 text-sm font-semibold">
                  Escanea este código QR
                </p>

                <div className="mx-auto w-fit rounded-xl bg-white p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={enrollment.qrCode}
                    alt="Código QR para configurar la autenticación de dos factores"
                    width={180}
                    height={180}
                    className="h-[180px] w-[180px]"
                  />
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#787187]">
                  Abre tu aplicación autenticadora y añade una nueva cuenta
                  escaneando este código.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowSecret((value) => !value)}
                className="w-full cursor-pointer text-center text-xs font-medium text-violet-600 hover:text-violet-800"
              >
                {showSecret
                  ? 'Ocultar clave de configuración'
                  : '¿No puedes escanear el código?'}
              </button>

              {showSecret && (
                <div className="rounded-xl border border-[#E7E5ED] bg-white p-4">
                  <p className="mb-2 text-xs text-[#787187]">
                    Introduce manualmente esta clave en tu aplicación:
                  </p>
                  <code className="block text-sm font-semibold break-all text-[#211B35]">
                    {enrollment.secret}
                  </code>
                  <p className="mt-2 text-xs text-red-600">
                    No compartas esta clave con nadie.
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-start gap-3 rounded-2xl border border-violet-100 bg-violet-50 p-4">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mt-0.5 h-6 w-6 shrink-0 text-violet-600"
              >
                <rect x="7" y="2" width="10" height="20" rx="3" />
                <path d="M11 18h2" />
              </svg>
              <p className="text-sm leading-relaxed text-violet-800">
                Abre tu aplicación autenticadora y busca el código asociado a
                Killa Digital.
              </p>
            </div>
          )}

          {factors.length > 1 && (
            <div>
              <label
                htmlFor="factor"
                className="mb-2 block text-sm font-semibold"
              >
                Autenticador
              </label>
              <select
                id="factor"
                value={selectedFactor}
                onChange={(event) => {
                  setSelectedFactor(event.target.value);
                  setCode('');
                }}
                disabled={pending}
                className="w-full rounded-xl border border-[#E7E5ED] bg-white px-4 py-3 text-sm outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
              >
                {factors.map((factor) => (
                  <option key={factor.id} value={factor.id}>
                    {factor.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label
              htmlFor="code"
              className="mb-2 block text-sm font-semibold text-[#211B35]"
            >
              Código de seguridad
            </label>
            <input
              id="code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              pattern="[0-9]{6}"
              value={code}
              onChange={(event) =>
                setCode(event.target.value.replace(/\D/g, '').slice(0, 6))
              }
              required
              disabled={pending}
              placeholder="000000"
              className="w-full rounded-xl border border-[#E7E5ED] bg-white px-4 py-4 text-center text-2xl font-semibold tracking-[0.45em] text-[#211B35] transition-colors outline-none placeholder:text-slate-300 focus:border-violet-400 focus:ring-4 focus:ring-violet-100 disabled:opacity-60"
            />
            <p className="mt-2 text-xs text-[#787187]">
              Introduce los seis dígitos que aparecen en tu aplicación.
            </p>
          </div>

          <button
            type="submit"
            disabled={pending || code.length !== 6 || !factorId}
            className={buttonClass}
          >
            {pending && (
              <span
                aria-hidden="true"
                className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white motion-reduce:animate-none"
              />
            )}
            {pending
              ? 'Verificando identidad...'
              : isEnrollment
                ? 'Activar protección'
                : 'Verificar identidad'}
          </button>
        </form>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      <form
        action={logout}
        className="border-t border-[#E7E5ED] pt-6 text-center"
      >
        <button
          type="submit"
          disabled={pending}
          className="cursor-pointer text-sm font-medium text-[#787187] transition-colors hover:text-violet-700 disabled:opacity-50"
        >
          ← Cerrar sesión y volver al inicio
        </button>
      </form>
    </div>
  );
}
