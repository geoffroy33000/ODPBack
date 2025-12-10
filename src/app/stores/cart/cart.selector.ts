import { createFeatureSelector, createSelector } from "@ngrx/store";
import { CartState } from "./cart.state";

export const selectCartState = createFeatureSelector<CartState>('cart');

export const selectOrderLines = createSelector(
    selectCartState,
    (state) => state.orderLines
)

export const selectTotalQuantity = createSelector(
    selectOrderLines,
    (orderLines) => orderLines.reduce((total, ol) => total + ol.quantity, 0)
);

export const selectTotalItems = createSelector(
    selectOrderLines,
    (orderLines) => orderLines.length
);

export const selectTotalPrice = createSelector(
    selectOrderLines,
    (orderLines) => orderLines.reduce((total, ol) => total + ol.price, 0)
);