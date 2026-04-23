import { Pedido } from '@/types/order';

type Props = {
  pedido: Pedido;
};

export function OrderCard({ pedido }: Props) {
  return (
    <div className="rounded-xl border border-white/10 bg-slate-900 p-4">
      <img
        src={pedido.produto.imagem}
        alt={pedido.produto.nome}
        className="mb-3 h-40 w-full rounded-lg object-cover"
      />

      <h3 className="text-lg font-bold text-white">{pedido.produto.nome}</h3>

      <div className="mt-3 space-y-1 text-sm text-slate-300">
        <p><strong>Pedido:</strong> #{pedido.id}</p>
        <p><strong>Método:</strong> {pedido.metodo}</p>
        <p><strong>Status:</strong> {pedido.status}</p>
        <p><strong>Valor:</strong> R$ {pedido.valor}</p>
      </div>
    </div>
  );
}