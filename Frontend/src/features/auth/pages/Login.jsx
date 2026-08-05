import React from 'react'
import { useSearchParams } from 'react-router-dom'

const Login = () => {

    const [email, setemail] = useState(null)
    const [password, setpassword] = useState(null)

    const submithandler =  (e)=>{
        e.preventDefault()

    }
  return (
    <div className="h-screen w-screen flex justify-center items-center bg-gray-800 font-mono">

        <form className="w-96 p-6 bg-gray-700 rounded-lg shadow-md flex flex-col items-center gap-3">
      
        
          <h1 className="text-2xl font-bold mb-4 text-white">Login</h1>

          <input type="text" placeholder="Email" className="p-5 bg-gray-400 text-xl text-black  m-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input type="password" placeholder="Password" className="p-5 bg-gray-400 text-xl text-black m-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />

          <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded hover:shadow-lg transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105">
            Login
          </button>
        </form>
    </div>
  )
}

export default Login
