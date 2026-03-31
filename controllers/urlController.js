import { nanoid } from "nanoid";
import Url from "../models/urlModel.js";

// create your short Url
export const createShortUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;

    if (!originalUrl) {
      return res.status(400).json({ error: "Original URL is required" });
    }
    const existingUrl = await Url.findOne({ originalUrl });
    if (existingUrl) {
      return res
        .status(200)
        .json({
          shortUrl: `${process.env.BASE_URL}/${existingUrl.shortId}`,
          data: existingUrl,
        });
    }

    const shortId = nanoid(8);
    const shortUrl = `${process.env.BASE_URL}/${shortId}`;

    const newUrl = await Url.create({
      originalUrl,
      shortId,
      visitHistory: [],
    });

    return res.status(201).json({ shortUrl, data: newUrl });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// redirect to original url
export const redirectUrl = async (req, res) => {
  try {
    const { shortId } = req.params;

    const url = await Url.findOne({ shortId });

    if (!url) {
      return res.status(404).json({ error: "URL not found" });
    }

    url.clicks++;
    url.visitHistory.push({ timestamp: new Date() });

    await url.save();
    res.redirect(url.originalUrl);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const getAllUrls = async (req, res) => {
  try {
    const urls = await Url.find().sort({ createdAt: -1 });
    res.status(200).json({ data: urls });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const deleteUrl = async (req, res) => {
  try {
    const { id } = req.params;
    const url = await Url.findByIdAndDelete(id);
    if (!url) {
      return res.status(404).json({ error: "URL not found" });
    }
    res.status(200).json({ message: "URL deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getUrlAnalytics = async (req, res) => {
  try {
    const { shortId } = req.params;
    const url = await Url.findOne({ shortId });

    if (!url) {
      return res.status(404).json({ error: "URL not found" });
    }

    const getAnalytics = (visitHistory) => {
      const dailyClicks = {};

      visitHistory.forEach((visit) => {
        const date = new Date(visit.timestamp).toDateString();
        dailyClicks[date] = (dailyClicks[date] || 0) + 1;
      });
      return dailyClicks;
};

    const analytics = getAnalytics(url.visitHistory);

    res.status(200).json({
      totalClicks: url.clicks,
      analytics,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal server error" });
  }
};
