

import React from 'react'
import {Route} from 'react-router-dom';
import { useSelector } from 'react-redux';
function ProtectedRoute({component: Component, ...rest}) {

  const user = useSelector(state => state.client.user);

  return (
    <Route
      {...rest}
      render = {
        (props) => {return (
            user ? <Component {...props} /> : <Redirect to='/login' />
        )}
      }
    />
  )
}

export default ProtectedRoute