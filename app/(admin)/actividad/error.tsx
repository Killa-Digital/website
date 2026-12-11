'use client';

export default function ActividadError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex min-h-[400px] flex-col items-center justify-center rounded-[22px] border border-[#E7E5ED] bg-white p-8 text-center"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-600">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-8 w-8"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v6M12 17h.01" />
        </svg>
      </div>

      <h2 className="mt-5 text-xl font-bold text-[#211B35]">
        No pudimos cargar el historial.
      </h2>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#787187]">
        Ocurrió un problema al consultar las actividades. Inténtalo nuevamente.
      </p>

      <button
        type="button"
        onClick={reset}
        className="mt-6 cursor-pointer rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-700"
      >
        Volver a intentar
      </button>
    </div>
  );
}
