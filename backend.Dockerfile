FROM node:20

WORKDIR /app

COPY package*.json ./
RUN npm install

# Nodemon for dev
RUN npm install -g nodemon

COPY . .

EXPOSE 5000
CMD ["npm", "run", "dev"]
