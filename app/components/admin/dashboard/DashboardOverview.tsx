import Link from 'next/link';
import {
  ESTADO_CONFIG,
  TIPO_LABELS,
  TIPO_COLORS,
  type Pedido,
} from '@/app/types/solicitudes.types';
import type {
  DashboardData,
  DashboardActividad,
  DashboardSolicitudes,
  DashboardClientes,
} from '@/app/types/dashboard.types';
import {
  formatMoney,
  formatDate,
  formatMonth,
  getStatusDistribution,
} from './dashboard.data';
import { DashboardRefresh } from './DashboardRefresh';

const panel = 'rounded-[20px] border border-[#E7E5ED] bg-white';
const focus =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500';

type IconName =
  'wallet' | 'inbox' | 'layers' | 'file' | 'arrow' | 'users' | 'check' | 'link';

const paths: Record<IconName, React.ReactNode> = {
  wallet: (
    <>
      <rect x="3" y="5" width="18" height="15" rx="3" />
      <path d="M3 9h15a3 3 0 0 1 0 6h-3m2-3h.01M6 5V3h11" />
    </>
  ),
  inbox: (
    <>
      <path d="M4 4h16l2 10v6H2v-6L4 4Z" />
      <path d="M2 14h6l2 3h4l2-3h6" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" />
    </>
  ),
  file: (
    <>
      <path d="M6 3h8l4 4v14H6zM14 3v5h4M9 13h6M9 17h6" />
    </>
  ),
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  users: (
    <>
      <circle cx="9" cy="7" r="4" />
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8m6 10v-2a4 4 0 0 0-3-3.9" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
  link: (
    <>
      <path
        d="m10 13 4-4M8 16l-2 2a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0"
        transform="translate(2 2)"
      />
      <path
        d="m16 8 2-2a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0"
        transform="translate(-2 -2)"
      />
    </>
  ),
};

function Icon({
  name,
  className = 'h-5 w-5',
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}

function MetricCard({
  label,
  value,
  description,
  icon,
  color,
}: {
  label: string;
  value: string | number;
  description: string;
  icon: IconName;
  color: string;
}) {
  return (
    <div className={`${panel} min-w-0 p-5 sm:p-6`}>
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}
      >
        <Icon name={icon} />
      </div>
      <p className="mt-5 text-xs font-medium text-[#787187]">{label}</p>
      <p className="mt-2 text-2xl font-bold tracking-tight break-words text-[#211B35] tabular-nums sm:text-3xl">
        {value}
      </p>
      <p className="mt-2 text-[11px] leading-relaxed text-[#787187]">
        {description}
      </p>
    </div>
  );
}

function ActivityChart({ actividad }: { actividad: DashboardActividad[] }) {
  const total = actividad.reduce((sum, item) => sum + item.cantidad, 0);
  const max = Math.max(1, ...actividad.map((item) => item.cantidad));
  const step = Math.max(1, Math.ceil(max / 4));
  const ceiling = step * 4;
  const ticks = Array.from({ length: 5 }, (_, i) => ceiling - i * step);

  return (
    <section className={`${panel} min-w-0 p-5 sm:p-6`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">Actividad comercial</h2>
          <p className="mt-1 text-xs text-[#787187]">
            Solicitudes recibidas en los últimos 6 meses
          </p>
        </div>
        <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700">
          {total} solicitudes
        </span>
      </div>

      <div
        className="relative mt-8 flex h-56 gap-3"
        role="img"
        aria-label={`Solicitudes mensuales: ${actividad.map((item) => `${item.periodo}: ${item.cantidad}`).join(', ')}`}
      >
        <div className="flex shrink-0 flex-col justify-between pb-7 text-[10px] text-[#787187] tabular-nums">
          {ticks.map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </div>

        <div className="relative flex min-w-0 flex-1 items-end justify-around gap-2 sm:gap-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 bottom-7 flex flex-col justify-between"
          >
            {ticks.map((tick) => (
              <div
                key={tick}
                className="border-t border-dashed border-[#EFEDF4]"
              />
            ))}
          </div>

          {actividad.map((item, index) => (
            <div
              key={item.periodo}
              className="z-10 flex h-full min-w-0 flex-1 flex-col items-center"
            >
              <div className="flex min-h-0 w-full flex-1 flex-col justify-end">
                <div
                  className="relative mx-auto w-full max-w-12 rounded-t-lg"
                  style={{ height: `${(item.cantidad / ceiling) * 100}%` }}
                >
                  <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[11px] font-semibold text-[#605970] tabular-nums">
                    {item.cantidad}
                  </span>
                  <div
                    className={`h-full w-full rounded-t-lg ${index === actividad.length - 1 ? 'bg-violet-600' : 'bg-violet-200'}`}
                  />
                </div>
              </div>
              <span className="flex h-7 shrink-0 items-end text-xs font-medium text-[#787187]">
                {formatMonth(item.periodo)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {total === 0 && (
        <p className="mt-5 rounded-xl bg-[#F8F7FB] p-3 text-center text-xs text-[#787187]">
          Todavía no hay solicitudes registradas en este periodo.
        </p>
      )}
    </section>
  );
}

function RequestDistribution({ stats }: { stats: DashboardSolicitudes }) {
  const distribution = getStatusDistribution(stats);

  return (
    <section className={`${panel} p-5 sm:p-6`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">Distribución comercial</h2>
          <p className="mt-1 text-xs text-[#787187]">
            Solicitudes agrupadas por estado
          </p>
        </div>
        <span className="text-2xl font-bold text-violet-700 tabular-nums">
          {stats.total}
        </span>
      </div>

      <div className="mt-7 space-y-5">
        {distribution.map((item) => (
          <div key={item.key}>
            <div className="mb-2 flex items-center justify-between gap-3 text-xs">
              <span className="flex items-center gap-2 font-medium text-[#605970]">
                <span className={`h-2 w-2 rounded-full ${item.dotClass}`} />
                {item.label}
              </span>
              <span className="font-semibold tabular-nums">
                {item.count}{' '}
                <span className="ml-1 font-normal text-[#787187]">
                  ({item.percentage.toFixed(0)}%)
                </span>
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[#F5F5FA]">
              <div
                className={`h-full rounded-full ${item.dotClass}`}
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CustomerOverview({
  clientes,
  solicitudes,
}: {
  clientes: DashboardClientes;
  solicitudes: DashboardSolicitudes;
}) {
  const percentage = solicitudes.total
    ? Math.round((solicitudes.vinculados / solicitudes.total) * 100)
    : 0;

  const metrics = [
    { label: 'Registrados', value: clientes.total, color: 'text-violet-700' },
    { label: 'Activos', value: clientes.activos, color: 'text-emerald-600' },
    {
      label: 'Prospectos',
      value: clientes.prospectos,
      color: 'text-amber-600',
    },
    { label: 'Inactivos', value: clientes.inactivos, color: 'text-[#787187]' },
  ];

  return (
    <section className={`${panel} p-5 sm:p-6`}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
            <Icon name="users" />
          </div>
          <div>
            <h2 className="text-lg font-bold">Directorio comercial</h2>
            <p className="mt-1 text-xs text-[#787187]">
              Relaciones con tus clientes
            </p>
          </div>
        </div>
        <Link
          href="/clientes"
          className={`inline-flex items-center gap-2 rounded-full bg-violet-50 px-4 py-2 text-xs font-semibold text-violet-700 hover:bg-violet-100 ${focus}`}
        >
          Ver clientes <Icon name="arrow" className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {metrics.map((item) => (
          <div key={item.label} className="rounded-xl bg-[#F8F7FB] p-4">
            <p className="text-xs text-[#787187]">{item.label}</p>
            <p className={`mt-2 text-2xl font-bold tabular-nums ${item.color}`}>
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-xl border border-[#E7E5ED] p-4">
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-xs font-semibold text-[#605970]">
            <Icon name="link" className="h-4 w-4 text-violet-600" />
            Solicitudes vinculadas
          </span>
          <span className="text-xs font-bold text-violet-700 tabular-nums">
            {percentage}%
          </span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-violet-50">
          <div
            className="h-full rounded-full bg-violet-600"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <p className="mt-2 text-[11px] text-[#787187]">
          {solicitudes.vinculados} de {solicitudes.total} solicitudes tienen un
          cliente asociado.
        </p>
      </div>
    </section>
  );
}

function StatusBadge({ estado }: { estado: Pedido['estado'] }) {
  const config = ESTADO_CONFIG[estado];

  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap ring-1 ring-inset ${config.badgeClass}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dotClass}`} />
      {config.label}
    </span>
  );
}

function RecentRequests({ pedidos }: { pedidos: Pedido[] }) {
  return (
    <section className={`${panel} overflow-hidden`}>
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E5ED] p-5 sm:p-6">
        <div>
          <h2 className="text-lg font-bold">Solicitudes recientes</h2>
          <p className="mt-1 text-xs text-[#787187]">
            Últimos requerimientos recibidos desde la web
          </p>
        </div>
        <Link
          href="/pedidos"
          className={`inline-flex items-center gap-2 rounded-full bg-violet-50 px-4 py-2 text-xs font-semibold text-violet-700 hover:bg-violet-100 ${focus}`}
        >
          Ver todas <Icon name="arrow" className="h-4 w-4" />
        </Link>
      </header>

      {pedidos.length === 0 ? (
        <div className="flex flex-col items-center px-5 py-14 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
            <Icon name="inbox" className="h-7 w-7" />
          </span>
          <h3 className="mt-4 text-sm font-bold">Todavía no hay solicitudes</h3>
          <p className="mt-2 text-xs text-[#787187]">
            Los nuevos requerimientos aparecerán aquí automáticamente al
            actualizar.
          </p>
        </div>
      ) : (
        <>
          <div className="hidden overflow-x-auto xl:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-[#F8F7FB] text-xs font-semibold text-[#787187]">
                <tr>
                  {[
                    'Solicitud',
                    'Servicio',
                    'Fecha',
                    'Presupuesto',
                    'Estado',
                  ].map((label) => (
                    <th
                      key={label}
                      scope="col"
                      className="px-5 py-4 whitespace-nowrap"
                    >
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEDF4]">
                {pedidos.map((pedido) => (
                  <tr key={pedido.id} className="hover:bg-[#FAF9FD]">
                    <td className="max-w-[270px] px-5 py-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                          <Icon name="file" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-semibold">
                            {pedido.cliente}
                          </p>
                          <p className="mt-1 text-[11px] text-[#787187]">
                            {pedido.codigo}
                            {pedido.clienteId ? ' · Vinculado' : ''}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className="rounded-lg px-2.5 py-1.5 text-xs font-semibold"
                        style={{
                          color: TIPO_COLORS[pedido.tipo],
                          backgroundColor: `${TIPO_COLORS[pedido.tipo]}12`,
                        }}
                      >
                        {TIPO_LABELS[pedido.tipo]}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs whitespace-nowrap text-[#787187]">
                      {formatDate(pedido.fechaCreacion)}
                    </td>
                    <td className="px-5 py-4 text-xs font-semibold whitespace-nowrap tabular-nums">
                      {pedido.montoCotizado === null
                        ? 'Por cotizar'
                        : formatMoney(pedido.montoCotizado)}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge estado={pedido.estado} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="divide-y divide-[#EFEDF4] xl:hidden">
            {pedidos.map((pedido) => (
              <article key={pedido.id} className="space-y-3 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[#787187]">
                    {pedido.codigo} · {formatDate(pedido.fechaCreacion)}
                  </span>
                  <StatusBadge estado={pedido.estado} />
                </div>
                <p className="text-sm font-bold break-words">
                  {pedido.cliente}
                </p>
                <p
                  className="text-xs font-medium"
                  style={{ color: TIPO_COLORS[pedido.tipo] }}
                >
                  {TIPO_LABELS[pedido.tipo]}
                </p>
                <div className="flex items-center justify-between gap-3 border-t border-[#EFEDF4] pt-3">
                  <span className="text-xs text-[#787187]">
                    {pedido.clienteId ? 'Cliente vinculado' : 'Sin vincular'}
                  </span>
                  <span className="text-sm font-semibold tabular-nums">
                    {pedido.montoCotizado === null
                      ? 'Por cotizar'
                      : formatMoney(pedido.montoCotizado)}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export function DashboardOverview({ data }: { data: DashboardData }) {
  const { solicitudes, clientes, actividad, recientes } = data;

  return (
    <div className="min-w-0 space-y-6 text-[#211B35]">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-[11px] font-semibold tracking-[0.16em] text-violet-700 uppercase">
            Vista general · Workspace
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Resumen de tu negocio
          </h1>
          <p className="mt-2 text-sm text-[#787187]">
            Gestiona tus oportunidades y relaciones comerciales desde un solo
            lugar.
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Datos
            de Supabase
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <DashboardRefresh />
          <Link
            href="/pedidos"
            className={`inline-flex w-fit items-center gap-3 rounded-full bg-violet-600 py-2.5 pr-3 pl-5 text-xs font-semibold text-white hover:bg-violet-700 ${focus}`}
          >
            Ver solicitudes
            {solicitudes.nuevos > 0 && (
              <span className="rounded-full bg-white/20 px-2 py-1 text-[10px]">
                {solicitudes.nuevos}
              </span>
            )}
            <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
      </header>

      <div className="grid gap-3 min-[380px]:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Pipeline activo"
          value={formatMoney(solicitudes.pipeline)}
          description="Cotizaciones y solicitudes en desarrollo"
          icon="wallet"
          color="bg-violet-50 text-violet-700"
        />
        <MetricCard
          label="Solicitudes nuevas"
          value={solicitudes.nuevos}
          description="Pendientes de evaluación"
          icon="inbox"
          color="bg-sky-50 text-sky-700"
        />
        <MetricCard
          label="En desarrollo"
          value={solicitudes.enCurso}
          description="Solicitudes actualmente en ejecución"
          icon="layers"
          color="bg-orange-50 text-orange-700"
        />
        <MetricCard
          label="Propuestas enviadas"
          value={solicitudes.cotizados}
          description="Esperando confirmación comercial"
          icon="file"
          color="bg-emerald-50 text-emerald-700"
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.3fr_1fr]">
        <ActivityChart actividad={actividad} />
        <RequestDistribution stats={solicitudes} />
      </div>

      <CustomerOverview clientes={clientes} solicitudes={solicitudes} />
      <RecentRequests pedidos={recientes} />
    </div>
  );
}
