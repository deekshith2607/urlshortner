import express from "express"
import {registerContoller ,loginController} from "./auth.controller.js"

const authRoter = express.Router()

authRoter.post("/auth/register",registerContoller)
authRoter.post("/auth/login",loginControllerx)