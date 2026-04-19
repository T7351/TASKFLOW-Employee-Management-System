import React, { useContext, useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

import Login from './Components/Auth/Login'
import Employee from './Components/Dashboard/Employee'
import Admin from './Components/Dashboard/Admin'

import { AuthContext } from './Context/AuthProvider'

const App = () => {
  const [user, setUser] = useState(null)
  const [LoggedInUser, setLoggedInUser] = useState(null)
  const AuthData = useContext(AuthContext)

  useEffect(() => {
    const loggedinuser = localStorage.getItem("LoggedInUser")
    if (loggedinuser) {
      const userData = JSON.parse(loggedinuser)
      setUser(userData.role)
      setLoggedInUser(userData.data)
    }
  }, []);

  const HandleLogin = (email, password, rememberMe) => {
    if (!AuthData) return;

    const admin = AuthData?.UserData?.admin.find(
      (e) => email === e.email && password === e.password
    )

    const employee = AuthData?.UserData?.employees.find(
      (e) => email === e.email && password === e.password
    )

    let userData = null

    if (admin) {
      userData = { role: 'Admin', data: admin }
    } else if (employee) {
      userData = { role: 'Employee', data: employee }
    } else {
      alert('Invalid Credentials')
      return
    }

    // ✅ set state
    setUser(userData.role)
    setLoggedInUser(userData.data)

    // ✅ store ONLY once
    if (rememberMe) {
      localStorage.setItem('rememberedEmail', email)
    } else {
      localStorage.removeItem('rememberedEmail')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("LoggedInUser")
    setUser(null)
    setLoggedInUser(null)
  }

  return (
    <div>
      <Routes>

        {/* Root */}
        <Route
          path="/"
          element={
            !user ? (
              <Login HandleLogin={HandleLogin} />
            ) : user === "Admin" ? (
              <Navigate to="/admin" />
            ) : (
              <Navigate to="/employee" />
            )
          }
        />

        {/* Admin */}
        <Route
          path="/admin"
          element={
            user === "Admin" ? (
              <Admin Data={LoggedInUser} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* Employee */}
        <Route
          path="/employee"
          element={
            user === "Employee" ? (
              <Employee Data={LoggedInUser} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" />
            )
          }
        />

      </Routes>
    </div>
  )
}

export default App

