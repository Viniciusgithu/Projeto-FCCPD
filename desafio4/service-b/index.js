const express = require('express');
const app = express();
const PORT = 3000;

const API_URL = 'http://service-a:3000/users';

app.get('/', async (req, res) => {
    try {

        console.log('[Service B] Fetching data from Service A...');
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`Erro na API: ${response.statusText}`);
        }
        const users = await response.json();
        
        const html = `
        <!DOCTYPE html>
        <html lang="pt-br">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Desafio 4: Fetch Nativo</title>
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&display=swap');
                body { font-family: 'Inter', sans-serif; background: #f8fafc; display: flex; justify-content: center; padding-top: 50px; color: #334155; }
                .container { width: 100%; max-width: 600px; }
                .card { background: white; padding: 2rem; border-radius: 16px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
                h1 { text-align: center; color: #0f172a; margin-bottom: 1.5rem; }
                .user-item { display: flex; justify-content: space-between; padding: 1rem 0; border-bottom: 1px solid #e2e8f0; }
                .active { color: #166534; background: #dcfce7; padding: 2px 8px; border-radius: 12px; font-size: 0.8rem; font-weight: bold;}
                .inactive { color: #991b1b; background: #fee2e2; padding: 2px 8px; border-radius: 12px; font-size: 0.8rem; font-weight: bold;}
            </style>
        </head>
        <body>
            <div class="container">
                <div class="card">
                    <h1>Equipe Cadastrada</h1>
                    ${users.map(user => `
                        <div class="user-item">
                            <div>
                                <strong>${user.name}</strong><br>
                                <small style="color: #64748b">${user.role}</small>
                            </div>
                            <span class="${user.active ? 'active' : 'inactive'}">
                                ${user.active ? 'Ativo' : 'Inativo'}
                            </span>
                        </div>
                    `).join('')}
                </div>
                <p style="text-align: center; margin-top: 20px; font-size: 0.8rem; color: #94a3b8;">
                    Desafio 4: Microsserviços
                </p>
            </div>
        </body>
        </html>
        `;
        res.send(html);

    } catch (error) {
        console.error(error);
        res.status(500).send('Erro ao comunicar com o serviço A');
    }
});

app.listen(PORT, () => {
    console.log(`Frontend rodando na porta ${PORT}`);
});