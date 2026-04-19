import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage, setLocalStorage } from '../Utils/LocalStorage'

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {
  // localStorage.clear()
  const [UserData, SetUserData] = useState(null)
  useEffect(() => {
    setLocalStorage()
    const data = getLocalStorage()
    SetUserData( data )
  },[])


  return (
    <div>
      <AuthContext.Provider value={{UserData, SetUserData}}>
        {children}
      </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider

