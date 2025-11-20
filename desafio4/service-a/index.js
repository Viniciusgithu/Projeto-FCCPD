const express = require('express');
const app = express();
const PORT = 3000;


const users = [
    { id: 1, name: "Vinicius", role: "DevOps Engineer", active: true },
    { id: 2, name: "Alice", role: "Frontend Developer", active: true },
    { id: 3, name: "Bob", role: "Data Scientist", active: false },
    { id: 4, name: "Carol", role: "Project Manager", active: true }
];

app.get('/users', (req, res) => {
    console.log(`[Service A] Recebi uma solicitação de dados de usuários.`);
    res.json(users);
});

app.listen(PORT, () => {
    console.log(`[Service A] API rodando na porta ${PORT}`);
});