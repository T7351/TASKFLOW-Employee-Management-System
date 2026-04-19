import React from 'react'
import Header from '../Other/Header'
import TaskCount from '../Other/TaskCount'
import TaskList from '../TaskList/TaskList'

const Employee = ({Data,onLogout}) => {
  return (
    <div className='bg-zinc-800 h-screen no-scrollbar'>
      <Header Data={Data} onLogout={onLogout}/>
      <TaskCount Data={Data}/>
      <TaskList Data={Data}/>
    </div>
  )
}

export default Employee
