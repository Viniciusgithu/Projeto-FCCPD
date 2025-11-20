# Desafio 2: Persistência de Dados com Volumes e SQLite

Este desafio demonstra o gerenciamento de dados persistentes em containers Docker. O objetivo é provar que dados críticos (banco de dados) não são perdidos quando um container é removido.

## 🎯 Objetivo
Configurar um container rodando uma aplicação Node.js com banco de dados **SQLite**. Utilizar **Docker Volumes** para mapear o arquivo do banco de dados para fora do container, garantindo a persistência das informações entre múltiplas execuções.

## 🏗️ Arquitetura e Decisões Técnicas

1.  **Banco de Dados (SQLite):**
    * Foi escolhido o SQLite por ser um banco relacional robusto que armazena todos os dados em um único arquivo (`.db`).
    * Isso facilita a demonstração visual da persistência: se o arquivo `.db` for salvo no volume, o banco está salvo.

2.  **Docker Volume (`volume-banco`):**
    * Criamos um volume gerenciado pelo Docker que atua como um disco externo virtual.
    * Esse volume é montado no diretório `/dados` dentro do container.
    * O script da aplicação é configurado para gravar o banco exclusivamente dentro de `/dados`.

3.  **App Node.js:**
    * O script `app.js` conecta ao banco, cria a tabela se necessário, insere um registro com *timestamp* atual e, em seguida, lê todo o histórico.

## 📂 Estrutura de Arquivos

```text
/desafio2
├── app.js          # Lógica de conexão, inserção e leitura do SQLite
├── Dockerfile      # Receita da imagem (instalação de deps e permissões)
├── package.json    # Dependências (sqlite3)
└── README.md       # Documentação
```

<br>

## 🚀 Instruções de Execução
Siga os passos abaixo na pasta `/desafio2`.

1. **Construir a Imagem**

   Cria a imagem contendo o Node.js e o driver do SQLite.

   ```bash
   docker build -t db-persistente .
   ```
<br>

2. **Criar o Volume**

   Cria a área de armazenamento persistente isolada do ciclo de vida do container.

   ```bash
   docker volume create volume-banco
   ```
<br>

3. **Obter informações do volume**

   Para obter informações detalhadas sobre o volume, você pode usar o comando:

   ```bash
   docker volume inspect volume-banco
   ```

<br>

4. **Executar e Testar Persistência**

   O comando abaixo deve ser rodado múltiplas vezes.

   A flag `--rm` remove o container imediatamente após o fim da execução.

   A flag `-v volume-banco:/dados` conecta nosso volume.

   ```bash
   docker run --rm -v volume-banco:/dados db-persistente
   ```

<br>

5. **Comportamento Esperado**
   * **1ª Execução:** Cria o banco e insere o ID 1.
   * **2ª Execução:** O container anterior foi deletado, mas o novo container lê o ID 1 do volume e cria o ID 2.
   * **3ª Execução:** Lê IDs 1 e 2, cria o ID 3.

<br>



<br>

## 📸 Evidência de Funcionamento
A imagem abaixo mostra a terceira execução do script. É possível ver que o histórico de execuções anteriores (IDs 1 e 2) foi recuperado com sucesso, provando que o banco de dados persistiu no volume `volume-banco`.

![Resultado Persistência](./imgs/persist.png)


<br>

## 🧹  Limpeza
Para remover o volume criado e limpar os dados:

```bash
docker volume rm volume-banco
```

<br>





