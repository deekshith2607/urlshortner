import React from 'react'

const Nav = () => {
  return (
    <div className='h-[8%] w-full lg:p-10 p-5 lg:rounded-2xl flex items-center justify-between  border border-blue-500 bg-gray-600 rounded '> 
      <h2 className='text-mono lg:text-2xl text-bold text-white'>Url<span className='text-blue-800'>shortify</span></h2>

      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 lg:text-xl text-sm rounded hover:shadow-lg transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105">Logout</button>
    </div>
  )
}

export default Nav
