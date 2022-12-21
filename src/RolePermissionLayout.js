import { Navigate } from 'react-router-dom'

import Spinner from './hoc/Spinner/Spinner'

const RolePermissionLayout = ({ userRole, allowedRoles = [], children }) => {
  if (userRole === undefined) {
    return <Spinner />
  }

  if (allowedRoles.includes(userRole)) {
    return children
  } else {
    return (
      <Navigate
        to={{
          pathname: '/login'
        }}
      />
    )
  }
}

export default RolePermissionLayout
