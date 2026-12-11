'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';

export function DashboardRefresh() {
  const router = useRouter();
  const [refreshing, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={refreshing}
      onClick={() => startTransition(() => router.refresh())}
      className="inline-flex w-fit cursor-pointer items-center justify-center gap-2 rounded-full border border-[#E7E5ED] bg-white px-4 py-2.5 text-xs font-semibold text-[#787187] transition-colors hover:bg-violet-50 hover:text-violet-700 disabled:cursor-wait disabled:opacity-60"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`h-4 w-4 ${refreshing ? 'animate-spin motion-reduce:animate-none' : ''}`}
      >
        <path d="M20 7v5h-5M4 17v-5h5M6.1 7a7 7 0 0 1 11.6-1L20 9M4 15l2.3 3A7 7 0 0 0 18 17" />
      </svg>
      {refreshing ? 'Actualizando...' : 'Actualizar'}
    </button>
  );
}
