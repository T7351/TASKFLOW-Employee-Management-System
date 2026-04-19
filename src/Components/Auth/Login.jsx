import React, { useEffect, useState } from 'react'

const Login = ({ HandleLogin }) => {
    const [email, setemail] = useState('');
    const [password, setpassword] = useState('');

    const [rememberMe, setRememberMe] = useState(false)

    useEffect(() => {
        const savedEmail = localStorage.getItem('rememberedEmail')
        if (savedEmail) {
            setemail(savedEmail)
            setRememberMe(true)
        }
    }, [])

    const SubmitHandler = (e) => {
        e.preventDefault()
        HandleLogin(email, password, rememberMe)

        setemail('')
        setpassword('')
    }
    return (
        <div className='min-h-screen bg-gray-900 flex justify-center items-center'>
            <div className='bg-gray-800 p-8 rounded-2xl w-96 shadow-2xl'>
                <h1 className='text-white text-2xl font-bold text-center mb-10'>LOG IN</h1>
                <form onSubmit={(e) => SubmitHandler(e)} className='flex flex-col gap-4'>
                    <input
                        type='email'
                        value={email}
                        onChange={(e) => {
                            setemail(e.target.value)
                        }}
                        placeholder='Email'
                        className='p-3 rounded-lg bg-gray-200 text-black outline-none focus:ring-2 focus:ring-red-500' />
                    <input
                        type='password'
                        value={password}
                        onChange={(e) => {
                            setpassword(e.target.value)
                        }}
                        placeholder='Password'
                        className='p-3 rounded-lg bg-gray-200 text-black outline-none focus:ring-2 focus:ring-red-500' />
                    <div className='flex justify-between items-center text-m'>
                        <label className='flex items-center gap-2 text-gray-300'>
                            <input type='checkbox'
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                className="accent-red-500" />
                            Remember Me
                        </label>
                        <button type="button" className="text-red-400 hover:text-blue-400">
                            Forgot Password
                        </button>
                    </div>
                    <button
                        type='submit'
                        className='p-3 rounded-lg font-semibold bg-red-400 hover:bg-red-700 text-white'
                    > LOG IN
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Login
