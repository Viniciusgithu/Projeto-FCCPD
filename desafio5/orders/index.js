const express = require('express');
const app = express();
const PORT = 3000;

const orders = [
    { id: 11, task: "Implementar CI/CD", priority: "Alta", status: "Entregue" },
    { id: 12, task: "Desenvolver tela de login", priority: "Média", status: "Enviado" },
    { id: 13, task: "Pedir feedback do cliente", priority: "Baixa", status: "Processando" }
];

app.get('/orders', (req, res) => {
    const html = `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Microsserviço: Pedidos</title>
        <style>
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&display=swap');
            body { font-family: 'Inter', sans-serif; background: #f8fafc; display: flex; justify-content: center; padding-top: 50px; color: #334155; }
            .container { width: 100%; max-width: 600px; }
            .card { background: white; padding: 2rem; border-radius: 16px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
            h1 { text-align: center; color: #14532d; margin-bottom: 1.5rem; }
            .item { display: flex; justify-content: space-between; padding: 1rem 0; border-bottom: 1px solid #e2e8f0; align-items: center; }
            .price { font-weight: bold; color: #166534; }
            .badge { padding: 4px 8px; border-radius: 6px; font-size: 0.75rem; font-weight: bold; }
            .Entregue { background: #dcfce7; color: #166534; }
            .Enviado { background: #dbeafe; color: #1e40af; }
            .Processando { background: #fef9c3; color: #854d0e; }
            .back-link { display: block; text-align: center; margin-top: 20px; color: #64748b; text-decoration: none; font-size: 0.9rem; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="card">
                <h1>📦 Últimos Pedidos</h1>
                ${orders.map(o => `
                    <div class="item">
                        <div>
                            <strong>#${o.id} - ${o.task}</strong><br>
                            <span class="badge ${o.status}">${o.status}</span>
                        </div>
                        <div class="price">${o.priority}</div>
                    </div>
                `).join('')}
            </div>
            <a href="/" class="back-link">← Voltar</a>
        </div>
    </body>
    </html>
    `;
    res.send(html);
});

app.listen(PORT, () => {
    console.log(`Orders API rodando na porta ${PORT}`);
});