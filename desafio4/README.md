# Desafio 4: Microsserviços Independentes (API to API)

Este desafio demonstra a comunicação direta entre dois microsserviços isolados via protocolo HTTP. 

## 🎯 Objetivo
Criar dois containers independentes que se comunicam através de uma rede *bridge* customizada.
* **Serviço A (Backend):** Fornece dados de usuários em JSON.
* **Serviço B (Frontend):** Consome os dados do Serviço A e renderiza uma interface HTML.

## 🏗️ Arquitetura da Solução

A comunicação ocorre inteiramente dentro da infraestrutura do Docker, isolada do mundo externo (exceto pela porta do frontend).

1.  **Rede Customizada (`rede-desafio4`):**
    * Foi criada uma rede específica para permitir a resolução de nomes (DNS) entre os containers.

2.  **Service Discovery (DNS):**
    * O **Serviço B** não utiliza IPs fixos. Ele faz uma requisição para `http://service-a:3000`.
    * O Docker intercepta esse nome (`service-a`) e resolve automaticamente para o IP interno do container da API.

3.  **Otimização (Fetch API):**
    * No **Serviço B**, optou-se por utilizar a **Fetch API nativa** do Node.js.

## 📂 Estrutura de Arquivos

```text
/desafio4
├── service-a/          # Microsserviço de API (Provider)
│   ├── index.js        # Retorna JSON de usuários
│   └── Dockerfile      # Imagem Node.js
├── service-b/          # Microsserviço de Frontend (Consumer)
│   ├── index.js        # Faz o fetch no Service A e monta o HTML
│   └── Dockerfile      # Imagem Node.js
└── README.md           # Documentação
```


<br>

## 🚀 Instruções de Execução
Siga os passos abaixo na pasta `/desafio4`.

1. **1. Criar a Infraestrutura de Rede**

   Cria a imagem contendo o Node.js e o driver do SQLite.

   ```bash
   docker network create rede-desafio4
   ```
<br>

2. **Construir as Imagens**

   ```bash
    docker build -t img-service-a ./service-a
    docker build -t img-service-b ./service-b
   ```
<br>

3. **Inicializar os Serviços**

   Subir a API (Service A): Nota: Não expomos a porta (-p) deste serviço, pois ele deve ser acessível apenas internamente pelo Service B.

   ```bash
   docker run -d --network rede-desafio4 --name service-a img-service-a
   ```

   Subir o Frontend (Service B): Nesta etapa, expomos a porta 8081 para acesso via navegador.

   ```bash
   docker run -d --network rede-desafio4 --name service-b -p 8081:3000 img-service-b
   ```

<br>

4. **Validar o Funcionamento**

    1. **Acesse no navegador: http://localhost:8081** <br> <br>
    2. **O frontend irá carregar, fazer a requisição interna para o backend e exibir a lista de usuários formatada:** <br> <br>

   ![Resultado Persistência](./imgs/desafio4.png)


<br>


## 🧹  Limpeza

Remove os containers forçando a parada (-f):

```bash
docker rm -f service-a service-b
```

Remove a rede:

```bash
docker network rm rede-desafio4
```

<br>





