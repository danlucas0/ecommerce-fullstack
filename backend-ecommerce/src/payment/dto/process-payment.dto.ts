import { Type } from 'class-transformer';
import { IsIn, IsInt, Min } from 'class-validator';

export class ProcessPaymentDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  produtoId!: number;

  @IsIn(['pix', 'card'])
  metodo!: 'pix' | 'card';
}