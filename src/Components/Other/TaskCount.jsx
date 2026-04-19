import React, { useContext } from 'react'
import { AuthContext } from '../../Context/AuthProvider'

const TaskCount = ({ Data }) => {
  const { UserData } = useContext(AuthContext)

  if (!UserData || !Data) return null

  // ✅ Fresh employee
  const currentEmployee = UserData?.employees?.find(
    emp => emp.id === Data.id
  )

  const tasks = currentEmployee?.tasks || []

  // ✅ calculate counts dynamically
  const counts = tasks.reduce(
    (acc, task) => {
      acc[task.status]++
      return acc
    },
    { new: 0, active: 0, completed: 0, failed: 0 }
  )

  return (
    <div className='flex justify-around items-center p-6'>
      <div className='grid grid-cols-2 md:grid-cols-4 gap-6 w-full'>

        <div className='bg-indigo-400 p-4 rounded-xl shadow-2xl'>
          <h1 className='text-3xl font-bold text-white'>{counts?.new}</h1>
          <p className='text-lg font-semibold text-white'>New Task</p>
        </div>

        <div className='bg-blue-400 p-4 rounded-xl shadow-md'>
          <h1 className='text-3xl font-bold text-white'>{counts?.active}</h1>
          <p className='text-lg font-semibold text-white'>Active Task</p>
        </div>

        <div className='bg-green-400 p-4 rounded-xl shadow-md'>
          <h1 className='text-3xl font-bold text-white'>{counts?.completed}</h1>
          <p className='text-lg font-semibold text-white'>Completed Task</p>
        </div>

        <div className='bg-red-400 p-4 rounded-xl shadow-md'>
          <h1 className='text-3xl font-bold text-white'>{counts?.failed}</h1>
          <p className='text-lg font-semibold text-white'>Failed Task</p>
        </div>

      </div>
    </div>
  )
}

export default TaskCount
