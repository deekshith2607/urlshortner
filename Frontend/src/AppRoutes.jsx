import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Register from './features/auth/pages/Register'
import Login from './features/auth/pages/Login'
import DashBoard from './features/url/pages/DashBoard'

const AppRoutes = () => {
  return (
    <Routes>
<Route path='/login' element={<Login />} />

<Route path='/register' element={<Register />} />

<Route path='/dashboard' element={<DashBoard />} />

{/* <Route path='/' element={}></Route> */}

    </Routes>
  )
}

export default AppRoutes
