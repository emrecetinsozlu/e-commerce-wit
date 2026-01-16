// redux/auth/auth.actions.js
import axios from 'axios'
import { setUser } from './client.actions';

export const login = (credentials) => async (dispatch) => {
  

  try {
    //console.log('credentials',credentials);
    const { data } = await axios.post('https://workintech-fe-ecommerce.onrender.com/login', credentials)

    console.log('data',data);
    dispatch(setUser(data));
  } catch (err) {
    console.error('Error login data:', err);
  }
}
