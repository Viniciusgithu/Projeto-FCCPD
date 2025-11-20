# Desafio 5: Arquitetura de Microsserviços com API Gateway

Implementação do padrão de arquitetura com **API Gateway**, onde um único ponto de entrada (Nginx) recebe todas as requisições externas e as roteia inteligentemente para os microsserviços adequados (`Users` ou `Orders`), ou serve conteúdo estático.

## 🎯 Objetivo
Centralizar o acesso a múltiplos microsserviços através de um **Reverse Proxy (Nginx)**. O cliente (navegador) acessa apenas uma porta (`8080`), sem conhecer a topologia interna dos containers. Além disso, implementar uma interface visual (Frontend) para apresentação amigável dos dados.

## 🏗️ Arquitetura da Solução

O sistema utiliza o Nginx exercendo duas funções simultâneas:
1.  **Servidor Web:** Serve a página inicial estática (`index.html`).
2.  **Reverse Proxy:** Encaminha rotas específicas (`/users`, `/orders`) para as APIs correspondentes.



## 📂 Estrutura de Arquivos


```text
/desafio5
├── docker-compose.yml  # Orquestrador de todo o ambiente
├── gateway/            # O Porteiro (Nginx)
│   ├── nginx.conf      # Regras de roteamento (Proxy Pass)
│   └── index.html      # (Menu Principal)
├── users/              # Microsserviço A
│   ├── index.js        # API com renderização HTML (Azul)
│   └── Dockerfile      # Imagem Node.js
├── orders/             # Microsserviço B
│   ├── index.js        # API com renderização HTML (Verde)
│   └── Dockerfile      # Imagem Node.js
└── README.md           # Documentação
```

<br>

## ⚙️ Decisões Técnicas

- **API Gateway Pattern**:
  Foi utilizado o Nginx para mascarar os endereços reais dos serviços. O usuário acessa `localhost:8080/users` e o Nginx busca os dados internamente em `http://service-users:3000`.

- **Server-Side Rendering (SSR) Simulado**:
  Ao invés de retornar JSON cru, os microsserviços foram desenvolvidos para retornar HTML renderizado no servidor com CSS embutido (Inter font, Design System minimalista).

- **Volume Mapping para Configuração**:
  O arquivo `nginx.conf` e o `index.html` são injetados no container do Gateway via Volumes (`-v`), permitindo alterações na configuração sem necessidade de rebuildar a imagem do Nginx.

- **Compatibilidade Multi-arquitetura**:
  Definição explícita de `platform: linux/amd64` no Docker Compose para garantir a estabilidade do Nginx em ambientes Windows/WSL.

## 🚀 Instruções de Execução

Na raiz da pasta `/desafio5`, execute o comando para construir as imagens e subir a orquestração:

```bash
docker compose up --build -d
```

### Validação e Testes

Abra seu navegador e navegue pelo sistema:

- **Home (Gateway)**: [http://localhost:8080/](http://localhost:8080/)
  - Deve exibir o Menu Principal com opções de navegação.

    ![Home](./imgs/home.png)

  <br>


- **Users Service**: [http://localhost:8080/users](http://localhost:8080/users)
  - Deve exibir a lista de equipe.

    ![Users](./imgs/users.png)

  <br>

- **Orders Service**: [http://localhost:8080/orders](http://localhost:8080/orders)
  - Deve exibir a lista de pedidos.

    ![Orders](./imgs/orders.png)

  <br>



## 🧹 Limpeza

Para encerrar a aplicação e remover o container por completo:

```bash
docker compose down
```
