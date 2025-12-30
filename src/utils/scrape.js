const axios = require("axios");
const cheerio = require("cheerio");

async function scrapeArticles() {
  console.log(" Starting scraping...");

  const response = await axios.get("https://beyondchats.com/blogs/?page=last");

  console.log(" Page fetched, status:", response.status);
  console.log(" HTML length:", response.data.length);

  const html = response.data;
  const $ = cheerio.load(html);

  console.log(" Checking selectors...");

  const articles = [];

  console.log(" blog-card count:", $(".blog-card").length);

  $(".blog-card").each((i, el) => {
    console.log(` Found blog-card index ${i}`);

    const title = $(el).find(".title").text().trim();
    const link = $(el).find("a").attr("href");
    const content = $(el).find(".summary").text().trim();

    console.log({ title, link, content });

    articles.push({ title, link, content });
  });

  console.log(" Final articles array:", articles);

  return articles;
}

module.exports = scrapeArticles;
