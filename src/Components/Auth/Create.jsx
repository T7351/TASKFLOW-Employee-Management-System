import React, { useState } from 'react'
import { useContext } from 'react'
import { AuthContext } from '../../Context/AuthProvider'

const Create = () => {
    const { UserData, SetUserData } = useContext(AuthContext)

    const [taskTitle, settaskTitle] = useState('')
    const [taskDate, settaskDate] = useState('')
    const [Assign, setAssign] = useState('')
    const [category, setcategory] = useState('')
    const [taskDescription, settaskDescription] = useState('')

    const SubmitHandler = (e) => {
        e.preventDefault()

        const newTask = {
            id: Date.now(),
            taskTitle,
            taskDate,
            category,
            taskDescription,
            status: "new"
        }

        // ✅ use context instead of localStorage
        const updatedEmployees = UserData.employees.map((elem) => {
            if (Assign === elem.email || Assign === elem.username) {
                return {
                    ...elem,
                    tasks: [...elem.tasks, newTask]
                }
            }
            return elem
        })

        // ✅ update context (instant UI update)
        SetUserData({
            ...UserData,
            employees: updatedEmployees
        })

        // ✅ sync to localStorage
        localStorage.setItem('Employees', JSON.stringify(updatedEmployees))

        // reset form
        settaskTitle('')
        settaskDate('')
        setAssign('')
        setcategory('')
        settaskDescription('')
    }

    return (
        <div className=' bg-black border border-blue-300 flex justify-center items-center rounded-lg'>
            <form className='py-4 w-[95%] flex  gap-20 items-stretch'
                onSubmit={(e) => {
                    SubmitHandler(e)
                }}>
                <div className="flex flex-col gap-4 w-1/2">
                    <div>
                        <label className="text-gray-400 text-lg">Task Title</label>
                        <input type='text'
                            value={taskTitle}
                            onChange={(e) => {
                                settaskTitle(e.target.value)
                            }}
                            className="w-full p-2 rounded bg-gray-800 text-white outline-none"
                            placeholder='Enter Title' />
                    </div>
                    <div>
                        <label className="text-gray-400 text-lg">Date</label>
                        <input type='date'
                            value={taskDate}
                            onChange={(e) => {
                                settaskDate(e.target.value)
                            }}
                            className="w-full p-2 rounded bg-gray-800 text-white outline-none" />
                    </div>
                    <div>
                        <label className="text-gray-400 text-lg">Assign To</label>
                        <input type='text'
                            value={Assign}
                            onChange={(e) => {
                                setAssign(e.target.value)
                            }}
                            className="w-full p-2 rounded bg-gray-800 text-white outline-none"
                            placeholder='Email / UserName' />
                    </div>
                    <div>
                        <label className="text-gray-400 text-lg">Category</label>
                        <input type='text'
                            value={category}
                            onChange={(e) => {
                                setcategory(e.target.value)
                            }}
                            placeholder='Design,Development,etc..' className="w-full p-2 rounded bg-gray-800 text-white outline-none" />
                    </div>
                </div>
                <div className="flex flex-col gap-4 w-1/2">
                    <div>
                        <label className="text-gray-400 text-lg w-full h-full outline-none resize-none">Description</label>
                        <textarea value={taskDescription}
                            onChange={(e) => {
                                settaskDescription(e.target.value)
                            }}
                            placeholder='Detail description of task (Max 500 word)' className="w-full p-2 rounded bg-gray-800 text-white "></textarea>
                    </div>
                    <button type='submit' className="bg-gray-600 w-full border border-gray-400 text-white p-2 rounded mt-2 hover:bg-gray-900 hover:scale-105">CREATE TASK</button>
                </div>
            </form>
        </div>
    )
}

export default Create
