# Desafio 3: Orquestração de Serviços com Docker Compose

Este desafio implementa uma arquitetura de microsserviços composta por 3 camadas interdependentes, orquestradas via Docker Compose. O objetivo é usar Docker Compose para orquestrar múltiplos serviços dependentes.

## 🎯 Objetivo
Criar e orquestrar uma aplicação Web que utiliza cache distribuído, garantindo que todos os serviços subam na ordem correta e se comuniquem através de uma rede interna isolada.

## 🏗️ Arquitetura da Solução

O sistema é composto pelos seguintes serviços:

1.  **Frontend / Proxy Reverso (Nginx):**
    * **Imagem:** `nginx:latest`
    * **Função:** Porta de entrada da aplicação. Recebe as requisições na porta **8080** e as encaminha para o backend. Atua como balanceador de carga e camada de segurança.

2.  **Backend (Node.js):**
    * **Imagem:** Customizada (Dockerfile na pasta `/app`)
    * **Função:** Processa a lógica de negócio e retorna o HTML dinâmico.
    * **Dependência:** Conecta-se ao Redis para ler/gravar o contador de visitas.

3.  **Cache / Banco (Redis):**
    * **Imagem:** `redis:latest`
    * **Função:** Armazena o estado (número de visitas) em memória para acesso rápido.

### Fluxo da Requisição
`Navegador (Porta 8080)` ➡️ `Nginx` ➡️ `Node.js (Porta 3000)` ➡️ `Redis (Porta 6379)`

## 📂 Estrutura de Arquivos

```text
/desafio3
├── docker-compose.yml  # Define serviços, redes, volumes e ordem de boot
├── app/
│   ├── index.js        # API Node.js
│   ├── Dockerfile      # Receita da imagem do Node
│   └── package.json    # Dependências (express, redis)
├── nginx/
│   └── nginx.conf      # Configuração de Proxy Reverso
└── README.md           # Documentação

```


<br>


## ⚙️ Decisões Técnicas Importantes

**Variáveis de Ambiente**: O endereço do banco `(REDIS_HOST)` não foi inserido manualmente no código ("hardcoded"). Ele é injetado via environment no docker-compose.yml, permitindo flexibilidade.

**Controle de Dependências (depends_on)**: Foi configurado para garantir que o app só inicie após o banco `(redis-db)` estar pronto, evitando erros de conexão na inicialização.

**Compatibilidade de Plataforma**: Para garantir a execução correta em ambiente Windows/WSL, foi especificada a flag `platform: linux/amd64` nos serviços Nginx e Redis, prevenindo erros de formato de execução (exec format error).

## 🚀 Instruções de Execução


1. **Certifique-se de estar na pasta `/desafio3` e execute o comando único:**

   Cria os serviços.

   ```bash
   docker compose up --build -d
   ```
<br>

2. **Conferir os containers que estão rodando:**

    Versão terminal:

    ```bash
    docker ps
    ```

   Você verá algo como: <br>

    ![Resultado Persistência](./imgs/docker_run.png)

    <br> versão Docker Desktop:

    ![Resultado P](./imgs/docker_desktop.png)

<br>

<br>

## 📊 Validando Funcionamento

1. **Acesse no navegador: http://localhost:8080**
2. **Você verá o contador de visitas, algo como:**
    
    ![Resultado Persistência](./imgs/final.png)

    *obs: o número do contador está diretamente relacionado aos dados armazenados no cache Redis, por isso, no meu caso, o número 6. <br>

3. **Atualize a página (F5) e o contador deve aumentar.**


<br>

## 📸 Evidências

1. **Os 3 serviços (nginx, node e redis) estão com status Up:**

![Resultado Persistência](./imgs/docker_run.png)

2. **Aplicação no Navegador:**

![Resultado Persistência](./imgs/final.png)


<br>

## 🧹  Limpeza
Para parar e remover todos os containers:
```bash
docker compose down
```

<br>



