# Base de datos – Sistema de Gestión de Casos de Rescate Animal

## Tecnología utilizada

El proyecto utiliza **MongoDB Atlas**, un servicio de base de datos NoSQL en la nube, para almacenar la información de los casos de rescate animal. La conexión desde el backend se realiza mediante **Mongoose**, una biblioteca que permite definir modelos y gestionar las operaciones sobre los documentos.

## Configuración de la base de datos

La base de datos está configurada con los siguientes parámetros:

- **Proveedor:** MongoDB Atlas.
- **Plan:** M0 (gratuito).
- **Clúster:** `ClusterRescateAnimal`.
- **Base de datos:** `sistema_rescate_animal`.
- **Colección:** `rescates`.
- **Usuario de conexión:** usuario con permisos de lectura y escritura sobre la base de datos.

Por seguridad, las credenciales de acceso no se incluyen en este repositorio.

## Conexión con el backend

La conexión se configura en el archivo `backend/config/database.js`. La cadena de conexión se almacena en la variable `MONGODB_URI`, definida en el archivo local `backend/.env`.

Para configurar el acceso se requiere:

1. Crear una cuenta en MongoDB Atlas.
2. Disponer de un clúster y una base de datos.
3. Crear un usuario de base de datos con permisos `readWrite` sobre `sistema_rescate_animal`.
4. Agregar la dirección IP desde la cual se conectará el backend a la lista de acceso de red de Atlas.
5. Configurar la variable `MONGODB_URI` en `backend/.env` con la cadena de conexión correspondiente.

El repositorio incluye `backend/.env.example` como plantilla de configuración. El archivo `.env` real está excluido del control de versiones para proteger las credenciales.

## Modelo de datos

La colección `rescates` almacena documentos con los siguientes campos:

| Campo | Descripción |
|---|---|
| `titulo` | Título del caso de rescate. |
| `descripcion` | Descripción de la situación del animal. |
| `categoria` | Tipo de animal: Perro, Gato o Silvestre. |
| `urgencia` | Nivel de urgencia: Alta, Media o Baja. |
| `estado` | Situación actual del rescate. |
| `fecha` | Fecha de registro del caso. |
| `ubicacion` | Lugar donde ocurrió el rescate. |

Mongoose también administra automáticamente el identificador único `_id` y las marcas de tiempo `createdAt` y `updatedAt`.

## Creación de la base de datos y colección

MongoDB Atlas permite crear la base de datos y la colección automáticamente cuando se almacena el primer documento mediante el backend. Por ello, no es necesario ejecutar comandos manuales en una instancia local de MongoDB.

## Operaciones sobre los datos

El backend permite realizar las operaciones CRUD sobre la colección `rescates`:

- Crear nuevos casos de rescate.
- Consultar todos los casos registrados.
- Consultar un caso mediante su identificador.
- Actualizar la información de un rescate.
- Eliminar un registro.

Estas operaciones se encuentran implementadas mediante las rutas de la API y los métodos del modelo Mongoose.