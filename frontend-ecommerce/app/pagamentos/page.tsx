'use client';

import { useEffect, useState } from 'react';
import { PaymentForm } from '@/components/payment/PaymentForm';
import { PaymentResult } from '@/components/payment/PaymentResult';
import { ProductCard } from '@/components/products/ProductCard';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { usePayment } from '@/hooks/usePayment';
import { useProducts } from '@/hooks/useProducts';

export default function PagamentosPage() {
  const { produtos, loading: loadingProdutos, erro: erroProdutos } = useProducts();
  const { resultado, loading, erro, pagar } = usePayment();

  const [produtoId, setProdutoId] = useState(1);
  const [metodo, setMetodo] = useState<'pix' | 'card'>('pix');

  useEffect(() => {
    if (produtos.length > 0) {
      setProdutoId(produtos[0].id);
    }
  }, [produtos]);

  const produtoSelecionado = produtos.find((p) => p.id === produtoId);

  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          title="Pagamentos"
          subtitle="Selecione um produto e processe um pagamento."
        />

        {loadingProdutos && <p className="text-slate-400">Carregando produtos...</p>}
        {erroProdutos && <p className="text-red-400">{erroProdutos}</p>}

        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            {produtoSelecionado && (
              <ProductCard produto={produtoSelecionado} selected />
            )}
          </div>

          <div className="space-y-6">
            <PaymentForm
              produtos={produtos}
              produtoId={produtoId}
              metodo={metodo}
              loading={loading}
              onProdutoChange={setProdutoId}
              onMetodoChange={setMetodo}
              onSubmit={() => pagar(produtoId, metodo)}
            />

            {erro && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-300">
                {erro}
              </div>
            )}

            {resultado && <PaymentResult resultado={resultado} />}
          </div>
        </div>
      </div>
    </main>
  );
}