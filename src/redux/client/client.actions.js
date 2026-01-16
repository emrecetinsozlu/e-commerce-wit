import { ClientActionTypes } from "./client.actionTypes";

export const setUser = (user) => ({ type: ClientActionTypes.SET_USER, payload: user });
export const setRoles = (roles) => ({ type: ClientActionTypes.SET_ROLES, payload: roles });
export const setTheme = (theme) => ({ type: ClientActionTypes.SET_THEME, payload: theme });
export const setLanguage = (language) => ({ type: ClientActionTypes.SET_LANGUAGE, payload: language });
export const incrementCounter = () => ({ type: ClientActionTypes.INCREMENT_COUNTER });
export const decrementCounter = () => ({ type: ClientActionTypes.DECREMENT_COUNTER });