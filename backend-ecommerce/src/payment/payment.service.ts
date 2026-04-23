import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ProcessPaymentDto } from './dto/process-payment.dto';
import { generatePixPayload } from '../common/pix.util';

@Injectable()
export class PaymentService {
  constructor(private readonly prisma: PrismaService) {}

  async processPayment(data: ProcessPaymentDto) {
    const produto = await this.prisma.product.findUnique({
      where: { id: data.produtoId },
    });

    if (!produto) {
      throw new NotFoundException('Produto não encontrado');
    }

    if (!['pix', 'card'].includes(data.metodo)) {
      throw new BadRequestException('Método de pagamento inválido');
    }

    if (data.metodo === 'pix') {
      const pedido = await this.prisma.order.create({
        data: {
          productId: produto.id,
          method: 'pix',
          status: 'pending',
          value: produto.preco,
        },
      });

      const pixKey = process.env.PIX_KEY;
      const pixName = process.env.PIX_NAME;
      const pixCity = process.env.PIX_CITY;

      if (!pixKey || !pixName || !pixCity) {
        throw new InternalServerErrorException(
          'Configuração Pix não encontrada no .env',
        );
      }

      const payload = generatePixPayload({
        pixKey,
        merchantName: pixName,
        merchantCity: pixCity,
        amount: produto.preco,
        txid: `PEDIDO${pedido.id}`,
      });

      await this.prisma.order.update({
        where: { id: pedido.id },
        data: {
          pixPayload: payload,
        },
      });

      return {
        pedidoId: pedido.id,
        produtoId: produto.id,
        produto: produto.nome,
        valor: produto.preco,
        metodo: 'pix',
        status: 'pending',
        qrCode: payload,
        copiaECola: payload,
        mensagem: 'QR Code Pix gerado com sucesso',
      };
    }

    const pedido = await this.prisma.order.create({
      data: {
        productId: produto.id,
        method: 'card',
        status: 'approved',
        value: produto.preco,
      },
    });

    return {
      pedidoId: pedido.id,
      produtoId: produto.id,
      produto: produto.nome,
      valor: produto.preco,
      metodo: 'card',
      status: 'approved',
      mensagem: 'Pagamento com cartão processado com sucesso',
    };
  }
}