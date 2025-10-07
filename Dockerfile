# Usa una imagen base de Node.js (preferiblemente una versión LTS)
FROM node:20-slim

# Crea el directorio de la aplicación en el contenedor
WORKDIR /usr/src/app

# Copia los archivos de definición de dependencias
COPY package*.json ./

# Instala las dependencias de Node.js
RUN npm install

# Copia el código fuente de la aplicación
COPY . .

# Expone el puerto que usa Express
EXPOSE 4000

# Comando para ejecutar la aplicación
CMD [ "npm", "start" ]