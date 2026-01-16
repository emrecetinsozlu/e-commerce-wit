import { CartActionTypes } from "./cart.actionTypes";

const initialState = {
  cart: [
    {
      id: 1,
      count: 1,
    },

  ],
  payment: {},
  address: {},
};

export default function cartReducer(state = initialState, action) {
  switch (action.type) {
    case CartActionTypes.SET_CART:
      return { ...state, cart: action.payload };

    case CartActionTypes.SET_PAYMENT:
      return { ...state, payment: action.payload };

    case CartActionTypes.SET_ADDRESS:
      return { ...state, address: action.payload };

    default:
      return state;
  }
}
