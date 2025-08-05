const express = require("express");

//cria uma instancia de express, qeu representa o aplicativo web
const app = express();

const PORT = 8081;

//Sempre ultima linha do código **SEMPRE**
app.listen(
    PORT, ()=>[
        console.log(`servidor dos produtos rodando na porta ${PORT}`)
    ]
);