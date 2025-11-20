const express = require('express');
const redis = require('redis');

const app = express();
const PORT = 3000;


const client = redis.createClient({
    socket: {
        host: process.env.REDIS_HOST || 'redis',
        port: process.env.REDIS_PORT || 6379
    }
});

client.on('error', (err) => console.log('Redis Client Error', err));

(async () => {
    await client.connect();
})();

app.get('/', async (req, res) => {
    const visitas = await client.incr('visitas');

    res.send(`
        <!DOCTYPE html>
        <html lang="pt-br">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Desafio 3: Docker Compose</title>
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap');
                
                body {
                    font-family: 'Inter', sans-serif;
                    background-color: #f8fafc;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    margin: 0;
                    color: #334155;
                }
                .card {
                    background: white;
                    padding: 3rem;
                    border-radius: 24px;
                    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
                    text-align: center;
                    max-width: 380px;
                    width: 100%;
                    border: 1px solid #e2e8f0;
                }
                h1 {
                    font-size: 1.25rem;
                    font-weight: 600;
                    color: #0f172a;
                    margin: 0 0 0.5rem 0;
                    letter-spacing: -0.025em;
                }
                .subtitle {
                    font-size: 0.875rem;
                    color: #64748b;
                    margin-bottom: 2.5rem;
                }
                .counter-container {
                    background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
                    color: white;
                    padding: 2rem;
                    border-radius: 20px;
                    margin-bottom: 2rem;
                    box-shadow: 0 10px 15px -3px rgba(79, 70, 229, 0.3);
                    transition: transform 0.2s;
                }
                .counter-container:hover {
                    transform: scale(1.02);
                }
                .count {
                    font-size: 4rem;
                    font-weight: 700;
                    line-height: 1;
                    display: block;
                    margin-bottom: 0.5rem;
                }
                .label {
                    font-size: 0.75rem;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                    opacity: 0.9;
                    font-weight: 500;
                }
                .footer {
                    font-size: 0.75rem;
                    color: #94a3b8;
                    border-top: 1px solid #f1f5f9;
                    padding-top: 1.5rem;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    gap: 0.5rem;
                }
                .server-badge {
                    background: #f1f5f9;
                    color: #475569;
                    padding: 0.25rem 0.5rem;
                    border-radius: 6px;
                    font-family: 'Monaco', 'Consolas', monospace;
                    font-size: 0.7rem;
                }
            </style>
        </head>
        <body>
            <div class="card">
                <h1>Docker Compose</h1>
                <p class="subtitle">Desafio de Orquestração</p>
                
                <div class="counter-container">
                    <span class="count">${visitas}</span>
                    <span class="label">Visualizações</span>
                </div>

                <div class="footer">
                    <span>Container ID:</span>
                    <span class="server-badge">${process.env.HOSTNAME}</span>
                </div>
            </div>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`App rodando na porta ${PORT}`);
});