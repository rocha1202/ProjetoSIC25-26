FROM node:18

# Diretório de trabalho dentro do container
WORKDIR /app

# Copiar apenas package.json e package-lock.json primeiro (melhora cache)
COPY package*.json ./

# Instalar dependências
RUN npm install

# Copiar o resto do código
COPY . .

# Expor a porta do serviço
EXPOSE 3001

# Comando para arrancar o serviço
CMD ["npm", "start"]
