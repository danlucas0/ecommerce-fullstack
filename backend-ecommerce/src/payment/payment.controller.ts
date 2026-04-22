import { Body, Controller, Post } from '@nestjs/common';
import { PaymentService } from './payment.service';

@Controller('payment')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post()
  processPayment(@Body() body: { produtoId: number; metodo: string }) {
    return this.paymentService.processPayment(body.produtoId, body.metodo);
  }
}