const express = require('express');
const app = express();
const PORT = 8081;

app.get('/operacao/:tipo', (req, res) => {
    const { tipo } = req.params;
    const { numUm, numDois } = req.query;

    const numero1 = parseFloat(numUm);
    const numero2 = parseFloat(numDois);


    if (isNaN(numero1) || isNaN(numero2)) {
        return res.status(400).send('Erro: os parâmetros "numUm" e "numDois" devem ser números válidos.');
    }

    let resultado;
    let simbolo;

    switch (tipo) {
        case 'soma':
            resultado = numero1 + numero2;
            simbolo = '+';
            break;
        case 'subtracao':
            resultado = numero1 - numero2;
            simbolo = '-';
            break;
        case 'multiplicacao':
            resultado = numero1 * numero2;
            simbolo = '×';
            break;
        case 'divisao':
            if (numero2 === 0) {
                return res.status(400).send('Erro: divisão por zero não é permitida.');
            }
            resultado = numero1 / numero2;
            simbolo = '÷';
            break;
        default:
            return res.status(400).send('Erro: operação inválida. Use "soma", "subtracao", "multiplicacao" ou "divisao".');
    }

    res.send(`Resultado: ${numero1} ${simbolo} ${numero2} = ${resultado}`);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});