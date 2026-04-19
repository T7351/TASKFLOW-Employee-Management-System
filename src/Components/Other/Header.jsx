import React from 'react'
import Login from '../Auth/Login'

const Header = ({ Data, onLogout }) => {
  return (
    <div className='flex justify-between items-center p-6'>
      <div className='text-2xl text-white'>
            <h3>HELLO,</h3>
            <h1 className='text-3xl font-semibold uppercase'><span>{Data.username}</span> 👋</h1>
        </div>
        <button 
          onClick={onLogout}
          className='p-3 bg-red-400 rounded-lg font-semibold hover:bg-red-500 hover:scale-105 text-white'>LOG OUT</button>
    </div>
  )
}

export default Header
