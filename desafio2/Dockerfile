FROM node:18-alpine

WORKDIR /app

# 1. Copia apenas o package.json primeiro (para aproveitar cache do Docker)
COPY package.json .

# 2. Instala o driver do SQLite
RUN npm install

# 3. Copia o código fonte
COPY index.js .

# 4. Garante a pasta do volume e permissões
RUN mkdir /dados && chown -R node:node /dados

USER node

CMD ["node", "index.js"]