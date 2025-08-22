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

app.get("/bruxos/:id",(req, res) => {
    // Pega o ID 
    const id = parseInt(req.params.id);
    //Procura o bruxo pelo ID
    const bruxo = bruxos.find(b => b.id === id);
    // Procura o bruxo pelo nome 
    
    // Se achou mostra os dados 
    if(bruxo){
        res.json({
            success: true, 
            message: `Bruxo ${bruxo.nome} encontado!`,
            data: bruxo
        });
    } else {
        // se não achou da erro 
        res.status(404).json({
            success:false,
            error: "Bruxo não encontrado",
            message: `Nenhum bruxo com o id ${id} foi encontrado`,
            codigo: "WIZARD_NOT_FIND"
        });
    }
});

app.get("/bruxos/:Nome/Bruxo",(req, res) => {
    // Pega o ID 
    const nome = req.params.nome.toLowerCase();
    //Procura o bruxo pelo ID
    const bruxo = bruxos.find(b => b.nome.toLowerCase() === nome);
    // Procura o bruxo pelo nome 
    
    // Se achou mostra os dados 
    if(bruxo){
        res.json({
            success: true, 
            message: `Bruxo ${bruxo.nome} encontado!`,
            data: bruxo
        });
    } else {
        // se não achou da erro 
        res.status(404).json({
            success:false,
            error: "Bruxo não encontrado",
            message: `Nenhum bruxo com o nome ${req.params.nome}} foi encontrado`,
            codigo: "WIZARD_NOT_FIND"
        });
    }
});
