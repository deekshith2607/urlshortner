import React, { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthProvider'

const Login = () => {
  const { login ,loading ,error } = useAuth();

    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")

    const submithandler =async  (e)=>{
        e.preventDefault()
       await login(email, password)

    }
  return (
    <div className="h-screen w-screen flex justify-center items-center bg-gray-800 font-mono ">

        <form className="w-[80%] h-auto lg:w-96 p-6 bg-gray-700 rounded-lg shadow-md flex flex-col items-center gap-3" onSubmit={submithandler}>
      
        
          <h1 className="text-xl lg:text-3xl font-bold mb-4 text-white">Login</h1>

          <input type="text" placeholder="Email" className="lg:p-5 p-3 bg-gray-400 lg:text-xl text-sm text-black  m-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={email} onChange={(e) => setemail(e.target.value)} />
          <input type="password" placeholder="Password" className="lg:p-5 p-3 bg-gray-400 lg:text-xl text-sm text-black m-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
           value={password} onChange={(e) => setpassword(e.target.value)} />

          <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 lg:text-xl text-sm rounded hover:shadow-lg transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105">
            Login
          </button>
          <p className='text-sm'>Don't have Account ? <Link to={"/register"} className='text-white hover:text-blue-300 hover:border-b  transition-all
        duration-200'>Register</Link></p>

             {error && (
    <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/30 p-3">
        <p className="text-sm text-red-400">
            {error}
        </p>
    </div>
)}

{loading  && (<p className='text-green-400'>Loadinggg..</p>)}
        </form>

   
    </div>
  )
}

export default Login
