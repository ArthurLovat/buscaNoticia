const express = require('express');
const cors = require('cors');
const app = express();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();


app.use(cors());
app.use(express.json());

app.get('/api/news', async (req, res) => {
    const news = await prisma.news.findMany();
    res.json(news);
});

//rota para buscar noticias
app.post('/api/news', async (req, res) => {
    const { title, content } = req.body;
    const newNews = await prisma.news.create({
        data: { title, content }
    });
    res.status(201).json(newNews);
});

//define porta do servidor 
const PORT = process.env.PORT || 3001;

//inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});