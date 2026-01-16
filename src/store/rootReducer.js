
import { combineReducers } from "redux";
import clientReducer from "../redux/client/client.reducer";
import productReducer from "../redux/product/product.reducer";
import cartReducer from "../redux/shoppingCart/cart.reducer";

const rootReducer = combineReducers({
  client: clientReducer,
  product: productReducer,
  shoppingCart: cartReducer,
});

export default rootReducer;
