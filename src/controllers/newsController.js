const prisma = require('../../prisma/client');
const { fetchExternalNews } = require('../services/newsApiService');

exports.getAllnews = async (req, res) => {
    const news = await prisma.news.findMany();
    res.json(news);
};

exports.createNews = async (req, res) => {
    const { title, content } = req.body;
    const newNews = await prisma.news.create({ data: { title, content } });
    res.status(201).json(newNews);
};

exports.searchExternalNews = async (req, res) => {
    const { keyword } = req.query;
    const news = await fetchExternalNews(keyword);
    res.json(news);
}