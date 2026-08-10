import React from 'react'
import Nav from '../components/Nav'
import CreateUrl from '../components/CreateUrl'
import AllUrls from '../components/AllUrls'

const DashBoard = () => {
  return (
    <div className='min-h-screen w-screen bg-gray-800 p-10 font-mono flex flex-col items-center  gap-10'  >

        {/* navbar */}
        <Nav />

        {/* create */}

        <CreateUrl />

        {/* allUrls */}

        <AllUrls />
    </div>
  )
}

export default DashBoard
