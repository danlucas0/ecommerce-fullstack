import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OrderService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const orders = await this.prisma.order.findMany({
      include: {
        product: true,
      },
      orderBy: {
        id: 'desc',
      },
    });

    return orders.map((order) => ({
      id: order.id,
      metodo: order.method,
      status: order.status,
      valor: order.value,
      criadoEm: order.createdAt,
      produto: {
        id: order.product.id,
        nome: order.product.nome,
        imagem: order.product.imagem,
      },
    }));
  }
}