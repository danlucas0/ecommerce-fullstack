'use client';

import { OrderCard } from '@/components/orders/OrderCard';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { useOrders } from '@/hooks/useOrders';

export default function PedidosPage() {
  const { pedidos, loading, erro } = useOrders();

  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          title="Pedidos"
          subtitle="Histórico de pedidos e pagamentos recentes."
        />

        {loading && <p className="text-slate-400">Carregando pedidos...</p>}
        {erro && <p className="text-red-400">{erro}</p>}

        {pedidos.length === 0 && !loading ? (
          <p className="text-slate-400">Nenhum pedido encontrado.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {pedidos.map((pedido) => (
              <OrderCard key={pedido.id} pedido={pedido} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}