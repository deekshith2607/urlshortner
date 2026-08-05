import React, { createContext, useState } from 'react'
import api from '../../../api/api'

const authContext = createContext()


const AuthProvider = ({ children }) => {

  const [user, setuser] = useState(null)
  const [loading, setloading] = useState(false)
  const [error, seterror] = useState(null)
  const [token, settoken] = useState(null)


  const login = async (email, password) => {
    try{
      setloading(true)
      const data = await api.post('/auth/login', { email, password })
      setuser(data.user)
      settoken(data.accessToken )
    } catch (error) {
      
      seterror(error)
    }
    finally {
      setloading(false)
    }
  }

  const register = async (email, password) => {
    try{
      setloading(true)
      const data = await api.post('/auth/register', { email, password })
      return data
    } catch (error) {
      seterror(error)
    }
    finally {
      setloading(false)
    }
  }

  const logout = async () => {
    try{
      setloading(true)
      const data = await api.post('/auth/logout') 

    }
    catch (error) {
      seterror(error)
    }
    finally {
      setloading(false)
    }
  }

  const refresh = async () => {
    try{
      setloading(true)
      const data = await api.post('/auth/refresh-token')
      settoken(data.accessToken)
    }
    catch (error) {
      seterror(error)
    }
    finally {
      setloading(false)
    }
  }

  return (
    
      <authContext.Provider value={{login,register,user, loading, error, logout, refresh }}>
        {children}
      </authContext.Provider>
  
  )
}

export default AuthProvider
export const useAuth = () => React.useContext(authContext)
