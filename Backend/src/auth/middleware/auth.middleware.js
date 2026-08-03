

import jwt from "jsonwebtoken"

const checkToken = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "unauthorized",
                success: false
            })
        }

        const token = authHeader.split(" ")[1]

        if (!token) {
            return res.status(401).json({
                message: "unauthorized",
                success: false
            })
        }

        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)

        if (!decoded || !decoded.id) {
            return res.status(401).json({
                message: "unauthorized",
                success: false
            })
        }

        req.userId = decoded.id
        next()
    } catch (error) {
        return res.status(401).json({
            message: "unauthorized",
            success: false,
            error: error.message
        })
    }
}

export default checkToken