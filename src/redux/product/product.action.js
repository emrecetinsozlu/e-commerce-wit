import { ProductActionTypes } from "./product.actionTypes";

export const setCategories = (categories) => ({ type: ProductActionTypes.SET_CATEGORIES, payload: categories });
export const setProductList = (list) => ({ type: ProductActionTypes.SET_PRODUCT_LIST, payload: list });
export const setTotal = (total) => ({ type: ProductActionTypes.SET_TOTAL, payload: total });
export const setFetchState = (state) => ({ type: ProductActionTypes.SET_FETCH_STATE, payload: state });
export const setLimit = (limit) => ({ type: ProductActionTypes.SET_LIMIT, payload: limit });
export const setOffset = (offset) => ({ type: ProductActionTypes.SET_OFFSET, payload: offset });
export const setFilter = (filter) => ({ type: ProductActionTypes.SET_FILTER, payload: filter });
