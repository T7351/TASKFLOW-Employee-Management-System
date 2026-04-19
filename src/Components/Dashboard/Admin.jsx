import React from 'react'
import Header from '../Other/Header'
import Create from '../Auth/Create'
import AllTask from '../Other/AllTask'

const Admin = ({Data, onLogout}) => {
  return (
    <div className='bg-[#1C1C1C] min-h-screen p-4'>
      <Header Data={Data} onLogout={onLogout}/>
      <Create/>
      <AllTask/>
    </div>
  )
}

export default Admin
