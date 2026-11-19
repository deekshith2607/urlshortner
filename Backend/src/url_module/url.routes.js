import express from "express";
import {
  deleteUrl,
  getAllUrl,
  redirectUrl,
  seeUrlInfo,
  shortenUrl,
} from "./url.controller.js";
import checkToken from "../auth/middleware/auth.middleware.js";

const urlRouter = express.Router();

urlRouter.post("/shortenn", checkToken, shortenUrl);
urlRouter.get("/getAllUrl", checkToken, getAllUrl);
urlRouter.get("/analytics/:shortUrl", checkToken, seeUrlInfo);
urlRouter.delete("/:shortUrl", checkToken, deleteUrl);
urlRouter.get("/:shortUrl", redirectUrl);

export default urlRouter;
