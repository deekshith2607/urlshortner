import React from 'react'

const Url = () => {
  return (
    <div className='h-auto text-white w-full  rounded bg-gray-700 lg:p-5 p-3 flex items-center justify-between'>
      <h4 className='lg:text-2xl'>count    .</h4>
      <p className='lg:text-xl overflow-hidden'>short url</p>

      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 lg:text-xl text-sm rounded hover:shadow-lg transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105">More info</button>
    </div>
  )
}

export default Url
