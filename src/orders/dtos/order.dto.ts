import {
  IsArray,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsString,
} from 'class-validator';

export class ProductDto {
  @IsString()
  id: string;

  @IsNumber()
  height: number;

  @IsNumber()
  width: number;

  @IsNumber()
  length: number;
}

export class OrderDto {
  @IsInt()
  id: number;

  @IsArray()
  products: ProductDto[];
}

export class OrdersRequestDto {
  @IsArray()
  @IsNotEmpty()
  orders: OrderDto[];
}
