 import React from 'react'
import Url from './Url'
 
 const AllUrls = () => {
   return (
     <div className='h-auto w-[80%]  border border-blue-500 lg:rounded-2xl flex flex-col items-center justify-center bg-gray-600 lg:p-10 p-5'>

        <h3 className='lg:text-2xl text-white'>All URLS</h3>

        <Url />
       
     </div>
   )
 }
 
 export default AllUrls
 