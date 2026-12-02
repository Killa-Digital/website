import { ClientesManager } from "@/app/components/admin/clientes/ClientesManager";
import { getClientes } from "@/app/lib/repositories/clientes.repository";
import { requireAdmin } from "@/app/lib/auth/requireAdmin";

export default async function ClientesPage() {
    await requireAdmin();

    const clientes = await getClientes();

    return <ClientesManager initialClientes={clientes} />;
}