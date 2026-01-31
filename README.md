# CRUD React + Node + MySQL

Guía básica para levantar el proyecto después de clonarlo.

## Requisitos
- Node.js y npm
- MySQL

## Base de datos
En [server/schema_db](server/schema_db) están los scripts de las dos tablas:
- techdev_empleados.sql
- techdev_tipo_empleado.sql

Ejecuta esos scripts en tu servidor MySQL.

## Variables de entorno
Crea un archivo .env dentro de la carpeta server con estos datos:

	- DB_HOST=localhost
	- DB_USER=tu_usuario
	- DB_PASSWORD=tu_password
	- DB_NAME=tu_base_de_datos
	- DB_PORT=3306

## Instalación y ejecución
1) Instala dependencias del backend:
	- En una terminal: cd server
	- npm install

2) Instala dependencias del frontend:
	- En otra terminal: cd client
	- npm install

3) Ejecuta el backend:
	- En server: npm run dev

4) Ejecuta el frontend:
	- En client: npm start

Listo. El backend corre en el puerto 3001 y el frontend en el 3000.
