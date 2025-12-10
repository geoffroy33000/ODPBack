import { OrderLine } from "./order-line";

export interface Command {
    id: number;
    userId: number;
    date: Date;
    paymentMethod: string;
    status: string;
    note: string;
    delivery: number;
    orderLines: OrderLine[];
}
