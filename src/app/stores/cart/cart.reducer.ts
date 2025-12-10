import { createReducer, on } from "@ngrx/store";
import { CartState } from "./cart.state";
import { add, clear, load, remove, updateQuantity } from "./cart.action";


const initial: CartState = {orderLines: []};

export const cartReducer = createReducer(
    initial,
    on(add, (state, { orderLine }) => ({ ...state, orderLines: [...state.orderLines, orderLine] })),
    on(remove, (state, { productId }) => ({ ...state, orderLines: state.orderLines.filter(ol => ol.productId !== productId) })),
    on(clear, (state) => ({ ...state, orderLines: [] })),
    on(load, (state, { orderLines }) => ({ ...state, orderLines: [...orderLines] })),
    on(updateQuantity, (state, { productId, quantity }) => ({
        ...state,
        orderLines: state.orderLines.map(ol =>
            ol.productId === productId ? { ...ol, quantity } : ol
        )
    }))
);