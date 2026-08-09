

export const login = async (data) => {
    try {
        const response = await api.post('/auth/login', data)
        return response.data
    } catch (error) {
        throw error.response.data
    }   
}

export const register = async (data) => {
    try {
        const response = await api.post('/auth/register', data)
        return response.data
    } catch (error) {
        console.log("REGISTER ERROR:", error.response?.data);
        console.log("STATUS:", error.response?.status);
        throw error.response.data
    }
}

export const logout = async () => {
    try {
        const response = await api.post('/auth/logout') 
        return response.data
    } catch (error) {
        throw error.response.data
    }
}

export const refreshToken = async () => {
    try {
        const response = await api.post('/auth/refresh')
        return response.data
    }
    catch (error) {
        throw error.response.data
    }
}