import express from "express"
import {registerController ,loginController, logoutController, refreshTokenController} from "./auth.controller.js"
import checkToken from "./middleware/auth.middleware.js"

const authRoter = express.Router()

authRoter.post("/auth/register",registerController)
authRoter.post("/auth/login",loginController)
authRoter.post("/auth/logout",checkToken, logoutController)
authRoter.post("/auth/refresh",checkToken, refreshTokenController)


export default authRoter