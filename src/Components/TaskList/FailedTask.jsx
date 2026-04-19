import React from 'react'

const FailedTask = ({ task, index }) => {
    return (
        <div key={index} className='shrink-0 h-full w-75 rounded-lg p-6 bg-zinc-700 border-l-6 border-red-400 shadow-lg hover:shadow-xl transition-all flex flex-col justify-between'>
            <div>
                <div className='flex justify-between items-center'>
                    <h3 className='text-sm px-3 py-1 rounded bg-red-400'>
                        {task.status}
                    </h3>
                    <h4 className='text-sm'>{task.taskDate}</h4>
                </div>
                <h1 className='text-xl font-bold text-white mt-2'>
                    {task.taskTitle}
                </h1>
                <p className='text-sm mt-2 overflow-y-auto no-scrollbar text-white'>
                    {task.taskDescription}
                </p>
            </div>
            <div className="mt-auto">
                <span className="bg-zinc-400 text-xs px-3 py-1 rounded">
                    {task.category}
                </span>
            </div>
        </div>
    )
}

export default FailedTask
