import { CartActionTypes } from "./cart.actionTypes";

export const setCart = (cart) => ({ type: CartActionTypes.SET_CART, payload: cart });
export const setPayment = (payment) => ({ type: CartActionTypes.SET_PAYMENT, payload: payment });
export const setAddress = (address) => ({ type: CartActionTypes.SET_ADDRESS, payload: address });
