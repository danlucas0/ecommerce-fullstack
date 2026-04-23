import { ResultadoPagamento } from '@/types/payment';
import { PixQrCode } from './PixQrCode';

type Props = {
  resultado: ResultadoPagamento;
};

export function PaymentResult({ resultado }: Props) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
      <h3 className="mb-4 text-xl font-bold text-white">
        Resultado do pagamento
      </h3>

      <div className="space-y-2 text-sm text-slate-200">
        <p><strong>Pedido:</strong> #{resultado.pedidoId}</p>
        <p><strong>Produto:</strong> {resultado.produto}</p>
        <p><strong>Valor:</strong> R$ {resultado.valor}</p>
        <p><strong>Método:</strong> {resultado.metodo}</p>
        <p><strong>Status:</strong> {resultado.status}</p>
        <p><strong>Mensagem:</strong> {resultado.mensagem}</p>
      </div>

      {resultado.metodo === 'pix' && resultado.qrCode && (
        <PixQrCode
          qrCode={resultado.qrCode}
          copiaECola={resultado.copiaECola}
        />
      )}

      {resultado.metodo === 'card' && (
        <div className="mt-6 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-emerald-300">
          Pagamento com cartão aprovado com sucesso.
        </div>
      )}
    </div>
  );
}