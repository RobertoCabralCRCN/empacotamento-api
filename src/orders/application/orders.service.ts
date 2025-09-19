import { Injectable, BadRequestException } from '@nestjs/common';
import { OrdersRequestDto, OrdersResponse } from '../dtos';

@Injectable()
export class OrdersService {
  private boxes = [
    { id: 1, name: 'Box 1', height: 30, width: 40, length: 80 },
    { id: 2, name: 'Box 2', height: 50, width: 50, length: 40 },
    { id: 3, name: 'Box 3', height: 50, width: 80, length: 60 },
  ];

  async packOrders(input: OrdersRequestDto): Promise<OrdersResponse> {
    const result = input.orders.map((order) => {
      const packedBoxes: { boxType: string; products: string[] }[] = [];

      const products = order.products.sort((a, b) => {
        const volA = a.height * a.width * a.length;
        const volB = b.height * b.width * b.length;
        return volB - volA;
      });

      for (const product of products) {
        const box = this.findBoxForProduct(product);
        if (!box) {
          throw new BadRequestException(
            `Product ${product.id} does not fit in any available box`,
          );
        }

        let targetBox = packedBoxes.find((b) => b.boxType === box.name);
        if (!targetBox) {
          targetBox = { boxType: box.name, products: [] };
          packedBoxes.push(targetBox);
        }

        targetBox.products.push(product.id);
      }

      return { id: order.id, boxes: packedBoxes };
    });

    return { orders: result };
  }

  private findBoxForProduct(product: any) {
    return this.boxes.find(
      (b) =>
        product.height <= b.height &&
        product.width <= b.width &&
        product.length <= b.length,
    );
  }
}
