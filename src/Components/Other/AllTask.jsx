import React, { useContext } from 'react'
import { AuthContext } from '../../Context/AuthProvider'

const AllTask = () => {
    const { UserData } = useContext(AuthContext)

    if (!UserData || !UserData.employees) return null


    return (
        <div className='mt-6 flex flex-col gap-4 h-[24vh] overflow-auto no-scrollbar'>
            {UserData?.employees.map((elem) => {
                const counts = elem.tasks.reduce(
                    (acc, task) => {
                        if (acc[task.status] !== undefined) {
                            acc[task.status]++
                        }
                        return acc
                    },
                    { new: 0, active: 0, completed: 0, failed: 0 }
                )
                return (
                    <div key={elem.id} className='bg-zinc-800 p-5 rounded-xl shadow-md hover:shadow-xl transition-all flex flex-col gap-3'>
                        {/* Top Section */}
                        <div className='flex justify-between items-center'>
                            <h2 className='text-lg font-semibold text-white capitalize'>
                                {elem.username}
                            </h2>
                            <span className='text-lg text-gray-400'>
                                {elem.email}
                            </span>
                        </div>

                        {/* Task Stats */}
                        <div className='grid grid-cols-4 gap-3 text-sm'>
                            <div className='bg-indigo-500/20 text-indigo-400 px-3 py-2 rounded-lg text-center'>
                                <p className='font-bold'>{counts.new}</p>
                                <p>New</p>
                            </div>

                            <div className='bg-blue-500/20 text-blue-400 px-3 py-2 rounded-lg text-center'>
                                <p className='font-bold'>{counts.active}</p>
                                <p>Active</p>
                            </div>

                            <div className='bg-green-500/20 text-green-400 px-3 py-2 rounded-lg text-center'>
                                <p className='font-bold'>{counts.completed}</p>
                                <p>Completed</p>
                            </div>

                            <div className='bg-red-500/20 text-red-400 px-3 py-2 rounded-lg text-center'>
                                <p className='font-bold'>{counts.failed}</p>
                                <p>Failed</p>
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default AllTask
