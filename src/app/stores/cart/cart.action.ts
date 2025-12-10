import { createAction, props } from "@ngrx/store";
import { OrderLine } from "../../models/order-line";


export const add = createAction('[Cart] Add', props<{ orderLine: OrderLine }>());
export const remove = createAction('[Cart] Remove', props<{ productId: number }>());
export const clear = createAction('[Cart] Clear');
export const load = createAction('[Cart] Load', props<{ orderLines: OrderLine[] }>());
export const updateQuantity = createAction('[Cart] Update Quantity', props<{ productId: number, quantity: number }>());