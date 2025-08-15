import express from "express";
const serverPort = 3000; 
const app = express();
app.use(express.json());
app.get("/",(req,res) => {
    res.send(`<h1> Bem vindo ao mundo DEV</h1>`)
});
app.listen(serverPort,() => {
    console.log(`Api dos bruxos esta no ar http://localhost:${serverPort}`);
    
});