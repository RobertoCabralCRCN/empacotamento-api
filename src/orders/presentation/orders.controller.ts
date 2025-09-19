import { Body, Controller, Post } from '@nestjs/common';
import { OrdersService } from '../application/orders.service';
import { OrdersRequestDto, OrdersResponse } from '../dtos';


@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post('pack')
  async packOrders(@Body() body: OrdersRequestDto): Promise<OrdersResponse> {
    return await this.ordersService.packOrders(body);
  }
}
