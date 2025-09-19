export class BoxResponse {
  boxType: string;
  products: string[];
}

export class OrderResponse {
  id: number;
  boxes: BoxResponse[];
}

export class OrdersResponse {
  orders: OrderResponse[];
}
