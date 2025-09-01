const express = require('express');
const app = express();
const PORT = 8081;

app.get('/imc', (req, res) => {
    const { peso, altura } = req.query;

    const pesoNum = parseFloat(peso);
    const alturaNum = parseFloat(altura);

    if (isNaN(pesoNum) ||isNaN(alturaNum) ||pesoNum <= 0 ||alturaNum <= 0) {
        return res.status(400).send('Erro: parâmetros "peso" e "altura" são obrigatórios e devem ser números maiores que zero.');
    }

    const imc = pesoNum / (alturaNum * alturaNum);
    const imcFormatado = imc.toFixed(2);

    let classificacao;

    if (imc < 18.5) {
        classificacao = "Baixo peso";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else {
        classificacao = "Obesidade";
    }

    res.send(`IMC: ${imcFormatado} - ${classificacao}`);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});