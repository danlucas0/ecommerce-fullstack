import { Produto } from '@/types/product';

type Props = {
  produto: Produto;
  selected?: boolean;
  onSelect?: () => void;
};

export function ProductCard({ produto, selected, onSelect }: Props) {
  return (
    <div
      onClick={onSelect}
      className={`cursor-pointer rounded-2xl border p-4 transition ${
        selected
          ? 'border-cyan-400 bg-cyan-500/10'
          : 'border-white/10 bg-slate-900 hover:border-white/20'
      }`}
    >
      <img
        src={produto.imagem}
        alt={produto.nome}
        className="mb-4 h-48 w-full rounded-xl object-cover"
      />

      <h3 className="text-xl font-bold text-white">{produto.nome}</h3>
      <p className="mt-2 text-sm text-slate-300">{produto.descricao}</p>
      <p className="mt-4 text-lg font-semibold text-cyan-400">
        R$ {produto.preco}
      </p>
    </div>
  );
}