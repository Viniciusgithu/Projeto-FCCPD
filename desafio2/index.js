const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// O banco será criado DENTRO do volume montado em /dados
const DB_PATH = path.join('/dados', 'meubanco.db');

console.log('--- INICIANDO SISTEMA DE BANCO DE DADOS ---');

// 1. Conectar (ou criar se não existir)
const db = new sqlite3.Database(DB_PATH, (err) => {
    if (err) console.error('Erro ao conectar no banco:', err.message);
    else console.log('🔌 Conectado ao banco SQLite em ' + DB_PATH);
});

db.serialize(() => {
    // 2. Criar Tabela (Schema)
    db.run("CREATE TABLE IF NOT EXISTS acessos (id INTEGER PRIMARY KEY AUTOINCREMENT, data TEXT)");

    // 3. Inserir novo dado (Write)
    const dataHora = new Date().toISOString();
    const stmt = db.prepare("INSERT INTO acessos (data) VALUES (?)");
    stmt.run(dataHora);
    stmt.finalize();
    console.log(`✅ Novo registro inserido: ${dataHora}`);

    // 4. Ler todos os dados (Read - Prova de Persistência)
    console.log('\n📊 --- HISTÓRICO DE DADOS NO BANCO ---');
    db.each("SELECT id, data FROM acessos", (err, row) => {
        if (err) {
            console.error(err);
        } else {
            console.log(`ID: ${row.id} | Data: ${row.data}`);
        }
    }, (err, count) => {
        console.log(`Total de registros: ${count}`);
        console.log('---------------------------------------');
        // Fecha a conexão após terminar a leitura
        db.close(); 
    });
});