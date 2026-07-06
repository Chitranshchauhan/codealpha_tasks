const Url = require("../models/Url");

// Create Short URL
exports.createShortUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;

    const url = await Url.create({
      originalUrl,
    });

    res.json(url);
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
};
exports.redirectUrl = async (req, res) => {
  try {
    console.log("Short ID:", req.params.shortId);

    const urls = await Url.find();
    console.log(urls);

    const url = await Url.findOne({
      shortId: req.params.shortId,
    });

    console.log("Found:", url);

    if (!url) {
      return res.status(404).send("URL Not Found");
    }

    url.clicks++;
    await url.save();

    res.redirect(url.originalUrl);
  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};