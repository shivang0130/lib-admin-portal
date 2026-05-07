# server\Dockerfile

FROM node:20

WORKDIR /app

COPY package*.json ./

RUN npm install

# ❌ remove COPY . .
# we will use volumes instead

WORKDIR /app/auth

EXPOSE 5000

CMD ["npm", "run", "dev"]