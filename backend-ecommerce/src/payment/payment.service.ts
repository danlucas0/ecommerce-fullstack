import { BadRequestException, Injectable } from '@nestjs/common';

@Injectable()
export class PaymentService {
  processPayment(produtoId: number, metodo: string) {
    if (!['pix', 'card'].includes(metodo)) {
      throw new BadRequestException('Método de pagamento inválido');
    }

    if (metodo === 'pix') {
      return {
        produtoId,
        metodo: 'pix',
        status: 'pendente',
        qrCode: 'pix-copia-e-cola-exemplo',
      };
    }

    return {
      produtoId,
      metodo: 'card',
      status: 'aprovado',
      mensagem: 'Pagamento com cartão processado com sucesso',
    };
  }
}