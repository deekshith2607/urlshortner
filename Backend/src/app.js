import express, { json } from "express";
import authRoter from "./auth/aut.routes.js";
import checkToken from "./auth/middleware/auth.middleware.js";
import urlRouter from "./url_module/url.routes.js";
import cookieparser from "cookie-parser";
import cors from "cors";

const app = express();

app.use(cookieparser());

app.use(json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use("/api", authRoter);
app.use("/api/url", urlRouter);

export default app;
