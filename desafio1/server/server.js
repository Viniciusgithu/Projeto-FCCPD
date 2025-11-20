const http = require('http');

const server = http.createServer((req, res) => {
    console.log(`Recebi uma requisição: ${req.method} ${req.url}`);
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Olá do container Servidor!\n');
});

server.listen(8080, () => {
    console.log('Servidor rodando na porta 8080');
});