export type Pedido = {
  id: number;
  metodo: string;
  status: string;
  valor: number;
  criadoEm: string;
  produto: {
    id: number;
    nome: string;
    imagem: string;
  };
};