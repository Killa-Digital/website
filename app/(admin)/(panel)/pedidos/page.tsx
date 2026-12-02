import { PedidosManager } from "@/app/components/admin/pedidos/PedidosManager";
import { requireAdmin } from "@/app/lib/auth/requireAdmin";
import { getSolicitudes } from "@/app/lib/repositories/solicitudes.repository";
import { getClientes } from "@/app/lib/repositories/clientes.repository";

export default async function PedidosPage() {
    await requireAdmin();

    const [pedidos, clientes] = await Promise.all([
        getSolicitudes(),
        getClientes(),
    ]);

    return <PedidosManager initialPedidos={pedidos} clientes={clientes} />;
}