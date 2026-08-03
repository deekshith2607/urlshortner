import express, { json }  from "express"
import authRoter from "./auth/aut.routes.js"

const app = express()


app.use(json())
app.use("/api",authRoter)


export default app