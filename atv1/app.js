const express = require(`express`);
const app = express();
const PORT = 8081;

app.use(express.json());

app.post(`/mensagem`, (req, res) => {
    try {
        const { mensagem } = req.body;
        console.log(mensagem.nome, mensagem.idade, mensagem.time);
        res.status(201).json({ message: `Olá ${mensagem.nome}, voce tem ${mensagem.idade} anos e torce para o ${mensagem.time}` });
    } catch (error) {
        console.error(`Erro:`, erro);
        res.status(500).json({ errorMessage: error });
    }
})

app.listen(PORT, () => {
    console.log(`servidor rodando em localhost:${PORT}`);
})