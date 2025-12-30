const Article = require("../models/Articles");
const scrapeArticles = require("../utils/scrape");

// Get all articles
const getAllArticles = async (req, res) => {
  try {
    const articles = await Article.find();
    res.json(articles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get single article
const getArticleById = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    res.json(article);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create article
const createArticle = async (req, res) => {
  try {
    const article = new Article(req.body);
    await article.save();
    res.json(article);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update article
const updateArticle = async (req, res) => {
  try {
    const article = await Article.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(article);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete article
const deleteArticle = async (req, res) => {
  try {
    await Article.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Scrape and save
const scrapeAndSave = async (req, res) => {
  try {
    const articles = await scrapeArticles();
    console.log("Scraped articles:", articles);
    await Article.insertMany(articles);
    res.json({ message: "Scraped and saved", articles });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Export all controllers
module.exports = {
  getAllArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle,
  scrapeAndSave,
};
