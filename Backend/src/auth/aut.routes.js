import express from "express"
import {registerContoller ,loginController, logoutController} from "./auth.controller.js"
import checkToken from "./middleware/auth.middleware.js"

const authRoter = express.Router()

authRoter.post("/auth/register",registerContoller)
authRoter.post("/auth/login",loginController)
authRoter.get("/auth/logout",checkToken, logoutController)


export default authRoter