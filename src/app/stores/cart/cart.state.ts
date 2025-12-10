import { OrderLine } from "../../models/order-line";

export interface CartState {
    orderLines: OrderLine[];
}