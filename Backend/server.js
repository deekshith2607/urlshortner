import app from "./src/app.js";
import { config } from "dotenv";
import dns from "node:dns"
import connectDb from "./src/config/db.js";
import redis from "./src/config/redis.js";
dns.setServers(["1.1.1.1", "1.0.0.1"]);

config()
connectDb()
app.listen(3000,()=>{
    console.log("server started")
})
