import { Product } from "./product";

export interface OrderLine {
    commandId: number;
    product: Product;
    price: number;
    quantity: number;
}