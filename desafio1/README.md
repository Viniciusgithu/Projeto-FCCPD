# Desafio 1: Comunicação entre Containers (Docker Network)

Este desafio demonstra a criação de uma infraestrutura de containers isolados que se comunicam através de uma rede interna gerenciada pelo Docker (Driver Bridge).

## 🎯 Objetivo
Criar dois serviços independentes (um Servidor Web e um Cliente Consumidor) e garantir que eles troquem mensagens via HTTP sem expor portas desnecessárias para o host, utilizando a resolução de nomes interna do Docker.

## 🏗️ Arquitetura e Decisões Técnicas

Para solucionar este problema, foi adotada a seguinte estratégia:

1.  **Rede Customizada (`rede-desafio1`):**
    * Foi criada uma rede do tipo **Bridge**. Isso permite que os containers conectados a ela se "enxerguem" e se comuniquem.
    * O principal benefício é o isolamento: containers fora desta rede não conseguem acessar o tráfego interno.

2.  **Service Discovery (DNS do Docker):**
    * Ao invés de trabalhar com endereços IP fixos (que podem mudar), utilizamos os nomes dos containers (`servidor-web` e `cliente-node`).
    * O Docker possui um DNS interno que resolve automaticamente o nome `servidor-web` para o IP interno correspondente, permitindo que o cliente faça requisições para `http://servidor-web:8080`.

3.  **Tecnologia Base:**
    * Ambos os serviços utilizam a imagem `node:18-alpine`.
    * **Alpine** foi escolhido por ser uma distribuição Linux extremamente leve, reduzindo o tamanho final das imagens e o tempo de build.
    * Os scripts foram desenvolvidos utilizando módulos nativos do Node.js (`http`), sem necessidade de dependências externas (`package.json`), mantendo o projeto simples e performático.

## 📂 Estrutura de Arquivos

```text
/desafio1
├── client/
│   ├── client.js      # Script que realiza requisições em loop
│   └── Dockerfile     # Receita da imagem do cliente
├── server/
│   ├── server.js      # Servidor HTTP na porta 8080
│   └── Dockerfile     # Receita da imagem do servidor
└── README.md          # Documentação

```

<br>

## 🚀 Instruções de Execução

Siga os passos abaixo para subir o ambiente. Certifique-se de estar na pasta `/desafio1`.

1. **Criar a Rede**
   Cria a ponte de comunicação entre os containers.

   ```bash
   docker network create rede-desafio1
   ```

2. **Construir as Imagens**
   Compila os códigos do servidor e do cliente em imagens Docker.

   ```bash
   docker build -t imagem-servidor ./server
   docker build -t imagem-cliente ./client
   ```

3. **Inicializar os Containers**
   Inicia os serviços em modo "detached" (background), conectando-os à rede criada.

   **Subir o Servidor:** Note que definimos o nome `--name servidor-web`, que é essencial para o cliente encontrá-lo.

   ```bash
   docker run -d --network rede-desafio1 --name servidor-web imagem-servidor
   ```

   **Subir o Cliente:**

   ```bash
   docker run -d --network rede-desafio1 --name cliente-node imagem-cliente
   ```

4. **Validar o Funcionamento**
   Para verificar a comunicação, visualizamos os logs do container cliente.

   ```bash
   docker logs -f cliente-node
   ```

<br>

## 📸 Evidência de Funcionamento
A imagem abaixo demonstra os logs do container `cliente-node`. 

É possível ver que ele resolveu o nome do servidor e recebeu a resposta: 
"Olá do container Servidor!" repetidamente, comprovando a conexão de rede bem-sucedida.

![Resultado Logs](./imgs/result.png)

<br>

## 🧹 Limpeza (Como parar)
Para parar e remover os containers e a rede criados:

```bash
docker stop cliente-node servidor-web
docker rm cliente-node servidor-web
docker network rm rede-desafio1
```
