import express from "express";
import {
  getAllUrl,
  redirectUrl,
  seeUrlInfo,
  shortenUrl,
} from "./url.controller.js";

const urlRouter = express.Router();

urlRouter.post("/shortenn", shortenUrl);
urlRouter.get("/getAllUrl", getAllUrl);
urlRouter.get("/analytics/:shortUrl", seeUrlInfo);
urlRouter.get("/:shortUrl", redirectUrl);

export default urlRouter;
