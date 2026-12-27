# Sistema de Gestión de Casos de Rescate Animal

## 1. Descripción del proyecto

El Sistema de Gestión de Casos de Rescate Animal es un proyecto académico orientado al diseño y desarrollo de una aplicación que permita registrar, consultar, actualizar y administrar información relacionada con animales rescatados.

El proyecto se desarrolla progresivamente mediante tecnologías web, aplicando principios de organización de código, diseño de interfaces, desarrollo de servicios backend y gestión de bases de datos.

## 2. Estructura del proyecto

El repositorio está organizado de la siguiente manera:

```text

Sistema-Rescate-Animal/
│
├── frontend/
│   ├── index.html
│   ├── reportar.html
│   ├── rescates.html
│   ├── ui-kit/
│   │   ├── index.html
│   │   └── style.css
│   └── assets/
│       ├── css/
│       │   └── responsive.css
│       └── img/
│
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── rescateController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Rescate.js
│   │   └── Usuario.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── rescateRoutes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── db/
│   └── README.md
│
├── docs/
│   └── capturas/
│       └── (evidencias del proyecto)
│
├── .gitignore
└── README.md
```

## 3. Tecnologías utilizadas

### Frontend

- HTML5: estructura semántica de las páginas.
- CSS3: diseño visual y presentación de los componentes.
- CSS Responsive: adaptación de la interfaz a diferentes tamaños de pantalla.


### Backend

- Node.js: entorno de ejecución de JavaScript.
- Express.js: framework para desarrollar la API REST.
- Mongoose: modelado y gestión de documentos de MongoDB.
- CORS: gestión de solicitudes entre diferentes orígenes.
- dotenv: administración de variables de entorno.
- Nodemon: reinicio automático del servidor durante el desarrollo.
- bcryptjs: cifrado seguro de contraseñas mediante funciones hash.
- jsonwebtoken (JWT): generación y verificación de tokens para autenticar usuarios.

### Base de datos

- MongoDB Atlas: servicio de base de datos NoSQL en la nube.

### Herramientas de desarrollo

- Visual Studio Code.
- Git y GitHub.
- Postman.
- Live Server.

## 4. Desarrollo del proyecto

### Unidad 1. Diseño y arquitectura

Se establecieron las bases del Sistema de Gestión de Casos de Rescate Animal mediante el diseño de su estructura, organización y documentación inicial.

### Unidad 2. Maquetación HTML5

Se desarrolló el prototipo estructural utilizando HTML5 semántico.

Las páginas principales son:

- `index.html`: panel principal del sistema.
- `reportar.html`: formulario visual para registrar animales rescatados.
- `rescates.html`: listado visual de casos registrados.

Los recursos gráficos se encuentran en `frontend/assets/img/`.

### Biblioteca de componentes UI Kit

Se desarrolló una biblioteca de componentes reutilizables mediante HTML5 y CSS3 puro, ubicada en `frontend/ui-kit/`.

La biblioteca incluye:

- Botones principales, secundarios y de acciones destructivas.
- Campos de formulario.
- Tarjetas de animales.
- Etiquetas de urgencia y estado.
- Alertas informativas.
- Variables CSS para mantener una identidad visual uniforme.

La hoja de estilos principal es `frontend/ui-kit/style.css`.

Para visualizar el prototipo y la biblioteca de componentes se puede utilizar la extensión Live Server de Visual Studio Code.

**Nota:** el frontend corresponde al prototipo de interfaz desarrollado en las actividades anteriores. La implementación del backend se documenta como una etapa independiente del proyecto.

### Unidad 3. Desarrollo del backend y API REST

Se implementó una API REST utilizando Node.js y Express para administrar los casos de rescate animal.

El backend está organizado mediante controladores, modelos, rutas y configuración de conexión a la base de datos.

Las funcionalidades implementadas permiten:

- Registrar nuevos casos de rescate.
- Consultar todos los registros.
- Consultar un registro específico mediante su identificador.
- Actualizar la información de un caso.
- Eliminar registros existentes.

### Modelo de datos

Cada rescate contiene los siguientes campos:

| Campo | Descripción |
|---|---|
| titulo | Nombre o título del caso. |
| descripcion | Descripción de la situación del animal. |
| categoria | Perro, Gato o Silvestre. |
| urgencia | Alta, Media o Baja. |
| estado | Rescatado, En Tratamiento, En Adopción o Adoptado. |
| fecha | Fecha de registro. |
| ubicacion | Lugar donde ocurrió el rescate. |

Mongoose administra también el identificador único del documento y las marcas de tiempo de creación y actualización.

## 5. Base de datos MongoDB Atlas

El proyecto utiliza MongoDB Atlas como servicio de almacenamiento en la nube.

Configuración:

- Clúster: `ClusterRescateAnimal`.
- Base de datos: `sistema_rescate_animal`.
- Colección: `rescates`.
- Plan: M0 gratuito.

La conexión se realiza desde `backend/config/database.js` mediante la variable de entorno `MONGODB_URI`.

Las credenciales se mantienen en el archivo local `backend/.env`, el cual no se publica en GitHub. Para facilitar la configuración se incluye `backend/.env.example`.

Para más información sobre la estructura y configuración de la base de datos, consultar `db/README.md`.

## 6. Requisitos previos

Para ejecutar el proyecto se necesita:

- Node.js y npm instalados.
- Una cuenta de MongoDB Atlas.
- Un clúster de MongoDB Atlas configurado.
- Un usuario de base de datos con permisos de lectura y escritura.
- La dirección IP de conexión agregada a la lista de acceso de MongoDB Atlas.
- Visual Studio Code.
- Extensión Live Server para visualizar el frontend.

## 7. Instalación y ejecución

### 7.1 Clonar el repositorio

```bash
git clone https://github.com/agarcia1853-svg/sistema-gestion-rescate-animal.git
```

Ingresar a la carpeta del proyecto:

```bash
cd sistema-gestion-rescate-animal
```

### 7.2 Configurar el backend

Ingresar a la carpeta:

```bash
cd backend
```

Instalar las dependencias:

```bash
npm install
```

Crear una copia del archivo de ejemplo `.env.example` y nombrarla `.env`.

En Git Bash se puede ejecutar:

```bash
cp .env.example .env
```

Abrir el archivo `.env` y configurar los datos de conexión:

```env

PORT=3000
MONGODB_URI=mongodb+srv://USUARIO:CONTRASENA@CLUSTER.mongodb.net/sistema_rescate_animal?retryWrites=true&w=majority
JWT_SECRET=REEMPLAZAR_CON_UNA_CLAVE_ALEATORIA_SEGURA
```
Sustituir `USUARIO`, `CONTRASENA` y `CLUSTER` por los datos correspondientes de MongoDB Atlas.
La variable JWT_SECRET se utiliza para firmar y verificar los tokens de autenticación. Se debe configurar una clave aleatoria y segura en el archivo .env. El archivo .env.example proporciona una plantilla de configuración sin credenciales reales.

### 7.3 Iniciar el servidor

Para ejecutar el servidor en modo desarrollo:

```bash
npm run dev
```

También se puede iniciar en modo normal:

```bash
npm start
```

Cuando la conexión se establece correctamente, se muestran mensajes similares a los siguientes:

```text
Conexión con MongoDB establecida correctamente
Servidor ejecutándose en http://localhost:3000
```

### 7.4 Visualizar el frontend

Abrir la carpeta principal del proyecto en Visual Studio Code.

Dentro de `frontend/`, seleccionar `index.html` y ejecutarlo con Live Server.

También se pueden visualizar las páginas `reportar.html`, `rescates.html` y la demostración del UI Kit.

## 8. Endpoints de la API REST

La API utiliza la dirección base:

`http://localhost:3000`


### Autenticación de usuarios

La API incorpora un sistema de autenticación mediante JSON Web Tokens (JWT), que permite registrar usuarios e iniciar sesión.

| Método | Endpoint | Descripción | Autenticación |
|---|---|---|---|
| POST | `/auth/registro` | Registrar un nuevo usuario. | No requiere |
| POST | `/auth/login` | Iniciar sesión y obtener un token JWT. | No requiere |

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/` | Verificar el funcionamiento del servidor. |
| GET | `/rescates` | Consultar todos los rescates. |
| GET | `/rescates/:id` | Consultar un rescate por ID. |
| POST | `/rescates` | Registrar un nuevo rescate. |
| PUT | `/rescates/:id` | Actualizar un rescate. |
| DELETE | `/rescates/:id` | Eliminar un rescate. |


### Ejemplo de registro de usuario

Solicitud POST a:

`http://localhost:3000/auth/registro`

Cuerpo JSON:

```json
{
  "nombre": "Administrador de Prueba",
  "correo": "admin@rescateanimal.com",
  "password": "********"
}
```

La API registra al usuario y almacena su contraseña protegida mediante bcryptjs. La respuesta incluye los datos básicos del usuario, sin exponer la contraseña.

### Ejemplo de inicio de sesión

Solicitud POST a:

`http://localhost:3000/auth/login`

Cuerpo JSON:

```json
{
  "correo": "admin@rescateanimal.com",
  "password": "********"
}
```

Si las credenciales son correctas, la API devuelve un token JWT que permite acceder a las rutas protegidas de rescates.

### Protección de las rutas

El middleware `authMiddleware.js` verifica la validez del token recibido en el encabezado `Authorization`.

Si el token es válido, permite continuar con la solicitud. Si está ausente, es incorrecto o ha expirado, devuelve una respuesta HTTP 401 (Unauthorized).

### Ejemplo de registro de un rescate

Solicitud POST a:

`http://localhost:3000/rescates`

Cuerpo JSON:

```json
{
  "titulo": "Rescate de perro en situación de abandono",
  "descripcion": "Se encontró un perro en estado de abandono en la vía pública. Necesita atención veterinaria y alimentación.",
  "categoria": "Perro",
  "urgencia": "Alta",
  "estado": "Rescatado",
  "ubicacion": "Quevedo, Los Ríos"
}
```

La API devuelve una respuesta de confirmación junto con los datos del rescate registrado y su identificador.


## 9. Evidencias de funcionamiento

Las siguientes capturas muestran la ejecución del backend, la conexión con MongoDB Atlas, las pruebas de autenticación y las operaciones CRUD realizadas mediante Postman.

### 9.1 Ejecución del servidor backend

![Servidor backend](docs/capturas/Servidor_backend.png)

### 9.2 Conexión con MongoDB Atlas

![Conexión con MongoDB Atlas](docs/capturas/conexion-atlas.png)

### 9.3 Registro e inicio de sesión

![Registro de usuario](docs/capturas/registro-usuario.png)

![Inicio de sesión](docs/capturas/inicio-sesion.png)

### 9.4 Almacenamiento seguro de usuarios

![Usuario en MongoDB](docs/capturas/usuario-mongodb.png)

### 9.5 Protección de rutas mediante JWT

![Acceso sin token](docs/capturas/acceso-sin-token.png)

![Acceso con token](docs/capturas/acceso-con-token.png)

![Token inválido](docs/capturas/token-invalido.png)

### 9.6 Validaciones de autenticación

![Correo duplicado](docs/capturas/correo-duplicado.png)

![Campos obligatorios](docs/capturas/campos-obligatorios.png)

![Contraseña incorrecta](docs/capturas/contrasena-incorrecta.png)

![Longitud mínima de contraseña](docs/capturas/contrasena-minima.png)

### 9.7 Operaciones CRUD de rescates

**Registro de rescate:**
![Crear rescate](docs/capturas/crear-rescate.png)

**Consulta de rescates:**
![Consultar rescates](docs/capturas/consultar-rescates.png)

**Actualización de rescate:**
![Actualizar rescate](docs/capturas/actualiza_rescate.png)

**Eliminación de rescate:**
![Eliminar rescate](docs/capturas/eliminar-rescate.png)

**Evidencia del CRUD autenticado:**
![CRUD autenticado](docs/capturas/crud-autenticado.png)


## 10. Seguridad y buenas prácticas

El backend incorpora mecanismos básicos de seguridad para proteger la información y controlar el acceso a las operaciones de la API.

Entre las medidas implementadas se encuentran:
- **Protección de contraseñas:** se utiliza bcryptjs para generar hashes de las contraseñas antes de almacenarlas en MongoDB.
- **Autenticación JWT:** se utiliza JSON Web Token para generar tokens de acceso durante el inicio de sesión. Los tokens tienen una duración de dos horas.
- **Middleware de autenticación:** el archivo `authMiddleware.js` verifica los tokens recibidos mediante el encabezado `Authorization` antes de permitir el acceso a las rutas de rescates.
- **Validación de datos:** se comprueban los campos obligatorios, la longitud mínima de las contraseñas y la existencia de correos electrónicos duplicados.
- **Variables de entorno:** las credenciales de MongoDB y la clave JWT se almacenan en el archivo local `.env`, excluido del control de versiones mediante `.gitignore`.
- **Organización del código:** se separan modelos, controladores, rutas, middleware y configuración para facilitar el mantenimiento del sistema.

## 11. Estado actual del proyecto

El proyecto cuenta con un prototipo de interfaz web desarrollado con HTML5 y CSS3, una biblioteca de componentes UI Kit y un backend funcional desarrollado con Node.js y Express, conectado a MongoDB Atlas.

El backend permite realizar las operaciones CRUD para la gestión de casos de rescate animal e incorpora un sistema de autenticación de usuarios mediante bcryptjs y JSON Web Tokens (JWT). Las rutas de rescates están protegidas mediante un middleware que verifica los tokens de acceso.

Las pruebas realizadas con Postman permitieron comprobar el registro e inicio de sesión de usuarios, la validación de credenciales, la protección de las rutas, el rechazo de tokens inválidos y el funcionamiento de las operaciones de registro, consulta, actualización y eliminación de rescates.

La integración completa del frontend con la API y el despliegue de la aplicación podrán desarrollarse en las siguientes etapas del proyecto.

## 12. Repositorio

Repositorio GitHub:

https://github.com/agarcia1853-svg/sistema-gestion-rescate-animal

---

Proyecto: Sistema de Gestión de Casos de Rescate Animal.