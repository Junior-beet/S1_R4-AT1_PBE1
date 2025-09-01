const express = require('express');
const app = express();
const PORT = 8081;


app.get("/saudacao/:nome", (req, res) => {
    const { Jasiel } = req.params;
    const { hora } = req.query;

    const horaNum = parseInt(hora, 10);

    if (isNaN(horaNum) || horaNum < 0 || horaNum > 23) {
        return res.status(400).send("Parâmetro 'hora' inválido. Deve ser um número entre 0 e 23.");
    }

    let saudacao;

    if (horaNum >= 0 && horaNum < 12) {
        saudacao = "Bom dia";
    } else if (horaNum >= 12 && horaNum < 18) {
        saudacao = "Boa tarde";
    } else {
        saudacao = "Boa noite";
    }

    res.send(`${saudacao}, ${Jasiel}!`);
});


app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});