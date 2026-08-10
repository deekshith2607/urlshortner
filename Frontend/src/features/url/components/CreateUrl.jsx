import React from 'react'

const CreateUrl = () => {
  return (
    <div className='h-[60%] w-[70%] lg:p-10 p-5 rounded lg:rounded-2xl border border-blue-500 bg-gray-600 flex flex-col justify-evenly text-center gap-5 font-mono ' >

        <h2 className='lg:text-3xl text-white'>Create short url</h2>

        <form className=' h-auto w-auto flex flex-col items-center justify-center p-5 gap-5 bg-gray-700 rounded border border-white'>
            <input type="text" placeholder='Enter Original url' className='lg:p-5 p-3  lg:text-xl text-sm border-2 border-white text-white m-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500' />

           < button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 lg:text-xl text-sm rounded hover:shadow-lg transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105">Create</button>

        </form>
      
    </div>
  )
}

export default CreateUrl
