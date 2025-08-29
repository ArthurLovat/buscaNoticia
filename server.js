const app = require('./src/app');
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});

const { fetchExternalNews } = require('./newsApiService');
app.get('/api/search-news', async (req, res) => {
    const { keybord } = req.query;
    if (!keybord) return res.status(400).json({ error: 'Keyword obrigatoria' });

    try {
        const news = await fetchExternalNews(keyword);
        res.json(news);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar notícias externas' });
    }
});
