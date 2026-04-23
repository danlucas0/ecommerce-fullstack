'use client';

import { Produto } from '@/types/product';

type Props = {
  produtos: Produto[];
  produtoId: number;
  metodo: 'pix' | 'card';
  loading: boolean;
  onProdutoChange: (id: number) => void;
  onMetodoChange: (metodo: 'pix' | 'card') => void;
  onSubmit: () => void;
};

export function PaymentForm({
  produtos,
  produtoId,
  metodo,
  loading,
  onProdutoChange,
  onMetodoChange,
  onSubmit,
}: Props) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl">
      <h2 className="mb-4 text-2xl font-semibold text-white">Pagamento</h2>

      <div className="mb-5">
        <label className="mb-2 block text-sm text-slate-300">
          Produto
        </label>
        <select
          value={produtoId}
          onChange={(e) => onProdutoChange(Number(e.target.value))}
          className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
        >
          {produtos.map((produto) => (
            <option key={produto.id} value={produto.id}>
              {produto.nome} - R$ {produto.preco}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-5">
        <label className="mb-2 block text-sm text-slate-300">
          Método de pagamento
        </label>
        <select
          value={metodo}
          onChange={(e) => onMetodoChange(e.target.value as 'pix' | 'card')}
          className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
        >
          <option value="pix">Pix</option>
          <option value="card">Cartão</option>
        </select>
      </div>

      <button
        onClick={onSubmit}
        disabled={loading}
        className="w-full rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? 'Processando...' : 'Pagar agora'}
      </button>
    </div>
  );
}