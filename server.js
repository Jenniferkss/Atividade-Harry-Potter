import express from "express";
import bruxos from "./src/data/bruxos.js";

const serverPort = 3000; 

const app = express();
app.use(express.json());

app.get("/",(req,res) => {
    res.send(`<h1> Bem vindo ao mundo de Harry Potter </h1>`)
});

// rota bruxos
app.get("/bruxos", (req, res) => {
    res.json(bruxos);
});



app.listen(serverPort,() => {
    console.log(`API dos bruxos esta no ar na porta 3000! http://localhost:${serverPort}`);
    
});