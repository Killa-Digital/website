'use client';

export default function PedidosError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center rounded-[20px] border border-[#E7E5ED] bg-white p-8 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-7 w-7"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v4m0 4h.01" />
        </svg>
      </div>

      <h2 className="mt-5 text-xl font-bold text-[#211B35]">
        No pudimos cargar las solicitudes
      </h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#787187]">
        Ocurrió un problema al consultar la información. Comprueba tu conexión e
        inténtalo nuevamente.
      </p>

      <button
        type="button"
        onClick={reset}
        className="mt-6 cursor-pointer rounded-full bg-violet-600 px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-violet-700"
      >
        Volver a intentar
      </button>
    </div>
  );
}
