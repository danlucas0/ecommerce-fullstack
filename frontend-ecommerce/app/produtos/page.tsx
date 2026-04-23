'use client';

import { ProductCard } from '@/components/products/ProductCard';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { useProducts } from '@/hooks/useProducts';

export default function ProdutosPage() {
  const { produtos, loading, erro } = useProducts();

  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          title="Produtos"
          subtitle="Veja os produtos disponíveis no sistema."
        />

        {loading && <p className="text-slate-400">Carregando produtos...</p>}
        {erro && <p className="text-red-400">{erro}</p>}

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {produtos.map((produto) => (
            <ProductCard key={produto.id} produto={produto} />
          ))}
        </div>
      </div>
    </main>
  );
}