const fetch = require('node-fetch');
const { title } = require('process');

async function fetchExternalNews(keyword) {
    const apiKey = 'API_KEY';
    const url = `https://newsapi.org/v2/everything?q=${keyword}&apiKey=${apiKey}&language=pt`;

    const response = await fetch(url);
    const data = await response.json();

    return data.articles.map(article => ({
        title: article.title,
        content: article.description,
        url: article.url,
        source: article.source.name,
        publishedAt: article.publishedAt
    }));
}
module.exports = { fetchExternalNews };