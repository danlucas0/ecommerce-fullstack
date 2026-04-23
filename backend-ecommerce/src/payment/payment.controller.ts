import { Body, Controller, Post } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { ProcessPaymentDto } from './dto/process-payment.dto';

@Controller('payment')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post()
  processPayment(@Body() body: ProcessPaymentDto) {
    return this.paymentService.processPayment(body);
  }
}