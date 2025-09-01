const express = require('express');
const app = express();
const PORT = 8081;

//adicao
app.get("/adicao/:numUm/:numDois", (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        const resultado = parseFloat(numUm) + parseFloat(numDois);
        res.send(`resultado da adicao: ${resultado}`);

    } catch (error) {
        console.error(`Erro ao dizer :${error}`)
        req.send("Erro ao processar a requisição!")
    }
});

//Subtração
app.get("/subtracao/:numUm/:numDois", (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        const resultado = parseFloat(numUm) - parseFloat(numDois);
        res.send(`${resultado}`)

    } catch (error) {
        console.error('Erro ao processar a requisição!: ${error}')
        res.send("Erros ao processar a requisição!!!")
    }
});

//multiplicação
app.get("/multiplicacao/:numUm/:numDois", (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        const resultado = parseFloat(numUm) * parseFloat(numDois);
        res.send(`Resultado da multiplicacao: ${resultado}`)

    } catch (error) {
        console.error(`Erro ao precessar a requisição! ${error}`)
        res.status(500).send("Erros internos dentro do servidor!");
    }
});

//Divisão
app.get("/divisao/:numUm/:numDois", (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        if (parseFloat(numDois) == 0){
            return res.status(400).send("erro: não é possivel dividir por zero");
        }
        const resultado = parseFloat(numUm) / parseFloat(numDois);
        res.send(`${resultado}`)

    } catch (error) {
        console.error("Erro ao processar a requisição: ${error}");
        res.status(500).send("Erros internos dentro do servidor!!!")
    }
});

app.listen(PORT, () => {
    console.log(`Servidor esta rodando em http://localhost:${PORT}`);
})


