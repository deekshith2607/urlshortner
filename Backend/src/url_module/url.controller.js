import { nanoid } from "nanoid";
import urlModel from "./url.modle.js";

const shortenUrl = async (req, res) => {
  try {
    const originalUrl =
      typeof req.body?.originalUrl === "string"
        ? req.body.originalUrl.trim()
        : "";

    if (!originalUrl) {
      return res.status(400).json({
        message: "originalUrl is required",
        success: false,
      });
    }

    let parsedUrl;
    try {
      parsedUrl = new URL(originalUrl);
    } catch {
      return res.status(400).json({
        message: "Invalid originalUrl",
        success: false,
      });
    }

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      return res.status(400).json({
        message: "Only HTTP and HTTPS URLs are supported",
        success: false,
      });
    }

    const existingUrl = await urlModel.findOne({
      url: originalUrl,
      createdBy: req.userId,
    });

    if (existingUrl) {
      return res.status(200).json({
        message: "URL already exists",
        success: true,
        data: existingUrl,
      });
    }

    const newUrl = await urlModel.create({
      url: originalUrl,
      shortCode: nanoid(6),
      createdBy: req.userId,
    });

    return res.status(201).json({
      message: "URL shortened successfully",
      success: true,
      data: newUrl,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Unable to shorten URL",
      success: false,
      error: error.message,
    });
  }
};

const redirectUrl = async (req, res) => {
  try {
    const url = await urlModel.findOneAndUpdate(
      { shortCode: req.params.shortUrl },
      { $inc: { clickCount: 1 } },
      { new: true },
    );

    if (!url) {
      return res.status(404).json({
        message: "URL not found",
        success: false,
      });
    }

    return res.redirect(302, url.url);
  } catch (error) {
    return res.status(500).json({
      message: "Unable to redirect URL",
      success: false,
      error: error.message,
    });
  }
};

const seeUrlInfo = async (req, res) => {
  try {
    const url = await urlModel.findOne({
      shortCode: req.params.shortUrl,
      createdBy: req.userId,
    });

    if (!url) {
      return res.status(404).json({
        message: "URL not found",
        success: false,
      });
    }

    return res.status(200).json({
      message: "URL info retrieved successfully",
      success: true,
      data: url,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Unable to retrieve URL details",
      success: false,
      error: error.message,
    });
  }
};

const getAllUrl = async (req, res) => {
  try {
    const allUrls = await urlModel
      .find({ createdBy: req.userId })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "URLs fetched successfully",
      success: true,
      data: allUrls,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Unable to retrieve URLs",
      success: false,
      error: error.message,
    });
  }
};

const deleteUrl = async (req, res) => {
  try {
    const deletedUrl = await urlModel.findOneAndDelete({
      shortCode: req.params.shortUrl,
      createdBy: req.userId,
    });

    if (!deletedUrl) {
      return res.status(404).json({
        message: "URL not found",
        success: false,
      });
    }

    return res.status(200).json({
      message: "URL deleted successfully",
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Unable to delete URL",
      success: false,
      error: error.message,
    });
  }
};

export { deleteUrl, getAllUrl, redirectUrl, seeUrlInfo, shortenUrl };
