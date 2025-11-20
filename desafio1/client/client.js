const http = require('http');

// O hostname 'servidor-web' é o nome que daremos ao container do servidor.
// O Docker resolve esse nome automaticamente dentro da rede criada.
const options = {
  hostname: 'servidor-web',
  port: 8080,
  path: '/',
  method: 'GET'
};

function fazerRequisicao() {
  const req = http.request(options, (res) => {
    let data = '';

    // Recebendo dados do servidor
    res.on('data', (chunk) => {
      data += chunk;
    });

    // Requisição finalizada
    res.on('end', () => {
      console.log(`[${new Date().toISOString()}] Resposta do Servidor: ${data.trim()}`);
    });
  });

  req.on('error', (error) => {
    console.error(`[Erro] Não foi possível conectar ao servidor: ${error.message}`);
  });

  req.end();
}

console.log('Iniciando cliente de testes...');

// Loop infinito a cada 5 segundos
setInterval(fazerRequisicao, 5000);