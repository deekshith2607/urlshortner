import express from "express"
import { getAllUrl, redirectUrl, seeUrlInfo, shortenUrl } from "./url.controller.js"

const urlRouter = express.Router()

urlRouter.post("/shortenn",shortenUrl)
urlRouter.get("/:shortUrl",redirectUrl)
urlRouter.get("/getAllUrl",getAllUrl)
urlRouter.get("/analytics/:shortUrl",seeUrlInfo)

export default urlRouter