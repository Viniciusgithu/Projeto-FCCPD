const express = require('express');
const app = express();
const PORT = 3000;

const users = [
    { id: 1, name: "Vinicius", role: "DevOps Engineer", status: "online" },
    { id: 2, name: "Alice", role: "Frontend Developer", status: "offline" },
    { id: 3, name: "Carol", role: "Project Manager", status: "online" }
];

app.get('/users', (req, res) => {
    const html = `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Microsserviço: Usuários</title>
        <style>
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&display=swap');
            body { font-family: 'Inter', sans-serif; background: #f8fafc; display: flex; justify-content: center; padding-top: 50px; color: #334155; }
            .container { width: 100%; max-width: 600px; }
            .card { background: white; padding: 2rem; border-radius: 16px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
            h1 { text-align: center; color: #1e3a8a; margin-bottom: 1.5rem; }
            .item { display: flex; justify-content: space-between; padding: 1rem 0; border-bottom: 1px solid #e2e8f0; align-items: center; }
            .avatar { width: 40px; height: 40px; background: #dbeafe; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; color: #1e40af; margin-right: 15px; }
            .info { flex-grow: 1; }
            .role { font-size: 0.85rem; color: #64748b; }
            .status-dot { height: 10px; width: 10px; border-radius: 50%; display: inline-block; }
            .online { background-color: #22c55e; }
            .offline { background-color: #94a3b8; }
            .back-link { display: block; text-align: center; margin-top: 20px; color: #64748b; text-decoration: none; font-size: 0.9rem; }
            .back-link:hover { color: #334155; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="card">
                <h1>👥 Lista de Usuários</h1>
                ${users.map(u => `
                    <div class="item">
                        <div class="avatar">${u.name.charAt(0)}</div>
                        <div class="info">
                            <strong>${u.name}</strong><br>
                            <span class="role">${u.role}</span>
                        </div>
                        <span class="status-dot ${u.status}"></span>
                    </div>
                `).join('')}
            </div>
            <a href="/" class="back-link">← Voltar </a>
        </div>
    </body>
    </html>
    `;
    res.send(html);
});

app.listen(PORT, () => {
    console.log(`Users API rodando na porta ${PORT}`);
});