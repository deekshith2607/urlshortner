import express from "express"
import { redirectUrl, seeUrlInfo, shortenUrl } from "./url.controller.js"

const urlRouter = express.Router()

urlRouter.post("/shortenn",shortenUrl)
urlRouter.get("/:shortUrl",redirectUrl)
urlRouter.get("/analytics/:shortUrl",seeUrlInfo)

export default urlRouter