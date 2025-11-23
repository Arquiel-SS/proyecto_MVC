# Proyecto MVC con Node.js, Express y MariaDB  
Visualización de datos de la base de datos **World** mediante un frontend simple y una API REST.

---

## Descripción del Proyecto

Este proyecto implementa una arquitectura **MVC** básica para consultar información de una base de datos MariaDB desde un cliente web.

Incluye:

- **Servidor Express** organizado en controladores y rutas  
- **Conexión a MariaDB usando un pool seguro**  
- **Validación contra inyección SQL**  
- **Frontend sencillo con botones y fetch()**  
- **Estructura modular y clara**  

El objetivo es consultar tablas de la base de datos *World* (por ejemplo: `country`, `city`, `countrylanguage`).

---

## Setup

**Instalar dependencias:**

- npm install express mariadb
- npm install (esto instalará todo desde el package.json del proyecto)

**Crear usuario en tu MariaDB:**

1. CREATE USER 'node_user'@'127.0.0.1' IDENTIFIED BY '1234';

2. GRANT ALL PRIVILEGES ON world.* TO 'node_user'@'127.0.0.1';

3. FLUSH PRIVILEGES;

**Configurar la pool de conexión en caso de ser necesario con tus credenciales en el archivo "/src/db/connection.js"**

---

## Ejecutar el servidor

node ./src/app/server.js

acceso => http://localhost:3000

---

## Endpoints

Devuelve los primeros 100 registros de una tabla contemplada:

**GET http://localhost:3000/table/city**