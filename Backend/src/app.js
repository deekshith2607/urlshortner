import express, { json }  from "express"
import authRoter from "./auth/aut.routes.js"
import checkToken from "./auth/middleware/auth.middleware.js"
import urlRouter from "./url_module/url.routes.js"

const app = express()


app.use(json())
app.use("/api",authRoter)
app.use("/api/url", urlRouter)


export default app