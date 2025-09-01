const express = require('express');
const app = express();
const PORT = 8081;

app.get("/calculadora", (req, res) => {
    try {
        const { operacao, numUm, numDois } = req.query;

        const num1 = parseFloat(numUm);
        const num2 = parseFloat(numDois);

        if (isNaN(num1) || isNaN(num2)) {
            return res.status(400).send("Os parâmetros 'operacao', 'numUm' e 'numDois' são obrigatórios e devem ser válidos.");
        }

        let resultado;

        switch (operacao) {
            case "soma":
                resultado = num1 + num2;
                break;
            case "subtracao":
                resultado = num1 - num2;
                break;
            case "multiplicacao":
                resultado = num1 * num2;
                break;
            case "divisao":
                if (num2 === 0) {
                    return res.status(400).send("Divisão por zero não é permitida.");
                }
                resultado = num1 / num2;
                break;
            default:
                return res.status(400).send("Operação inválida.");
        }

        res.send({ operacao, numUm: num1, numDois: num2, resultado });
    } catch (error) {
        res.status(500).send("Erro interno do servidor.");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});

// shift, alt,f 