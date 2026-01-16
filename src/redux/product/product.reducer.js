import { ProductActionTypes } from "./product.actionTypes";

const initialState = {
  categories: [],
  productList: [],
  total: 0,
  limit: 25,
  offset: 0,
  filter: "",
  fetchState: "NOT_FETCHED", // NOT_FETCHED | FETCHING | FETCHED | FAILED
};

export default function productReducer(state = initialState, action) {
  switch (action.type) {
    case ProductActionTypes.SET_CATEGORIES:
      return { ...state, categories: action.payload };

    case ProductActionTypes.SET_PRODUCT_LIST:
      return { ...state, productList: action.payload };

    case ProductActionTypes.SET_TOTAL:
      return { ...state, total: action.payload };

    case ProductActionTypes.SET_FETCH_STATE:
      return { ...state, fetchState: action.payload };

    case ProductActionTypes.SET_LIMIT:
      return { ...state, limit: action.payload };

    case ProductActionTypes.SET_OFFSET:
      return { ...state, offset: action.payload };

    case ProductActionTypes.SET_FILTER:
      return { ...state, filter: action.payload };

    default:
      return state;
  }
}
