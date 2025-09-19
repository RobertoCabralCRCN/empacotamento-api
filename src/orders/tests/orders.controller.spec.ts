import { Test, TestingModule } from '@nestjs/testing';
import { OrdersRequestDto } from '../dtos';
import { OrdersController } from '../presentation/orders.controller';
import { OrdersService } from '../application/orders.service';


describe('OrdersController', () => {
  let controller: OrdersController;
  let service: OrdersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OrdersController],
      providers: [
        {
          provide: OrdersService,
          useValue: {
            packOrders: jest.fn().mockResolvedValue({
              orders: [
                {
                  id: 1,
                  boxes: [
                    { boxType: 'Caixa 1', products: ['p1', 'p2'] },
                  ],
                },
              ],
            }),
          },
        },
      ],
    }).compile();

    controller = module.get<OrdersController>(OrdersController);
    service = module.get<OrdersService>(OrdersService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('packOrders', () => {
    it('should call OrdersService.packOrders and return result', async () => {
      const input: OrdersRequestDto = {
        orders: [
          {
            id: 1,
            products: [
              { id: 'p1', height: 10, width: 20, length: 30 },
              { id: 'p2', height: 25, width: 40, length: 10 },
            ],
          },
        ],
      };

      const result = await controller.packOrders(input);

      expect(service.packOrders).toHaveBeenCalledWith(input);
      expect(result).toEqual({
        orders: [
          {
            id: 1,
            boxes: [{ boxType: 'Caixa 1', products: ['p1', 'p2'] }],
          },
        ],
      });
    });
  });
});
