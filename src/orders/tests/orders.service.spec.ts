import { Test, TestingModule } from '@nestjs/testing';
import { OrdersService } from '../application/orders.service';
import { OrdersRequestDto } from '../dtos';

describe('OrdersService', () => {
  let service: OrdersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [OrdersService],
    }).compile();

    service = module.get<OrdersService>(OrdersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('packOrders', () => {
    it('should pack products into the correct boxes', async () => {
      const input: OrdersRequestDto = {
        orders: [
          {
            id: 1,
            products: [
              { id: 'p1', height: 10, width: 20, length: 30 },
              { id: 'p2', height: 25, width: 40, length: 10 },
              { id: 'p3', height: 50, width: 50, length: 40 },
            ],
          },
        ],
      };

      const result = await service.packOrders(input);

      expect(result).toEqual({
        orders: [
          {
            id: 1,
            boxes: [
              { boxType: 'Caixa 1', products: ['p1', 'p2'] },
              { boxType: 'Caixa 2', products: ['p3'] },
            ],
          },
        ],
      });
    });

    it('should throw an error if product does not fit any box', async () => {
      const input: OrdersRequestDto = {
        orders: [
          {
            id: 2,
            products: [{ id: 'pX', height: 100, width: 100, length: 100 }],
          },
        ],
      };

      await expect(service.packOrders(input)).rejects.toThrow(
        'Product pX does not fit in any available box',
      );
    });
  });
});
