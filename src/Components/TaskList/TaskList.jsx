import React, { useContext } from 'react'
import ActiveTask from './ActiveTask'
import NewTask from './NewTask'
import CompletedTask from './CompletedTask'
import FailedTask from './FailedTask'
import { AuthContext } from '../../Context/AuthProvider'

const TaskList = ({ Data }) => {
  const { UserData, SetUserData } = useContext(AuthContext)

  if (!UserData || !Data) return null;

  const currentEmployee = UserData?.employees?.find(emp => emp.id === Data.id)

  const handleUpdateTask = (taskToUpdate, newStatus) => {

    const updatedEmployees = UserData.employees.map((emp) => {

      if (emp.id === Data.id) {
        const updatedTasks = emp.tasks.map((task) => {
          if (task.id !== taskToUpdate.id) return task
          return {
            ...task,
            status: newStatus
          }
        })

        return {
          ...emp,
          tasks: updatedTasks
        }
      }

      return emp
    })
    // ✅ update UI
    SetUserData({
      ...UserData,
      employees: updatedEmployees
    })
    // ✅ persist
    localStorage.setItem('Employees', JSON.stringify(updatedEmployees))
  }
  return (
    <div className='p-6 h-[50%] overflow-x-auto flex items-stretch gap-6 no-scrollbar'>

      {currentEmployee?.tasks?.map((task) => {

        if (task.status === 'active')
          return (
            <ActiveTask
              key={task.id}
              task={task}
              onUpdateTask={handleUpdateTask}
            />
          )

        if (task.status === 'new')
          return (
            <NewTask
              key={task.id}
              task={task}
              onUpdateTask={handleUpdateTask}
            />
          )

        if (task.status === 'completed')
          return (
            <CompletedTask
              key={task.id}
              task={task}
            />
          )

        if (task.status === 'failed')
          return (
            <FailedTask
              key={task.id}
              task={task}
            />
          )

        return null
      })}

    </div>
  )
}

export default TaskList