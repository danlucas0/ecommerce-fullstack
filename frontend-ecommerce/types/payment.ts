export type ResultadoPagamento = {
  pedidoId: number;
  produtoId: number;
  produto: string;
  valor: number;
  metodo: 'pix' | 'card';
  status: string;
  qrCode?: string;
  copiaECola?: string;
  mensagem: string;
};