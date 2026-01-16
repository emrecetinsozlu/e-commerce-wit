import { ClientActionTypes } from './client.actionTypes';

const initialState = {
    user: {},
    addressList:[],
    creditCards: [],
    roles: [],
    theme: "",
    language: "",
    counter:0
}


export default function clientReducer(state = initialState, action){
    switch(action.type){
        case ClientActionTypes.SET_USER:
            return {
                ...state,
                user: action.payload,
            }
        case ClientActionTypes.SET_ROLES:
            return {
                ...state,
                roles: action.payload,
            }
        case ClientActionTypes.SET_THEME:
            return {
                ...state,
                theme: action.payload,
            }
        case ClientActionTypes.INCREMENT_COUNTER:
            return {
                ...state,
                counter: state.counter + 1,
            }
        case ClientActionTypes.DECREMENT_COUNTER:
            return {
                ...state,
                counter: state.counter - 1,
            }
        default:
            return state;
        }
       
}