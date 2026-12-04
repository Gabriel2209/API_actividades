# API de actividades

API REST para crear y administrar actividades. Está construida con Node.js, Express y MongoDB; valida las entradas con Zod.

## Requisitos

- Node.js instalado y activo en la terminal (puedes comprobarlo con `node -v`).
- npm, incluido con Node.js (`npm -v`).
- Una instancia de MongoDB local o una base de datos en MongoDB Atlas.

## Instalación

1. Abre una terminal en la carpeta del proyecto.
2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Crea un archivo `.env` en la raíz del proyecto. No subas ese archivo a repositorios públicos porque contiene datos de conexión.

   ```env
   MONGO_URI=mongodb://127.0.0.1:27017
   PORT=1234
   ```

   Para MongoDB Atlas, reemplaza el valor de `MONGO_URI` por la cadena de conexión que proporciona Atlas. No incluyas aquí una contraseña real en documentación compartida.

La aplicación usa la base de datos `proyectoParcial` y la colección `tareas`. MongoDB crea la base y la colección cuando se guarda el primer documento.

## Iniciar el servidor

Modo de desarrollo (reinicia al detectar cambios):

```bash
npm run dev
```

Inicio normal:

```bash
npm start
```

El servidor se conecta a MongoDB antes de empezar a escuchar solicitudes. Por defecto usa el puerto `1234`; puedes cambiarlo con `PORT` en `.env`. La dirección base local será, por ejemplo, `http://localhost:1234/api/actividades`.

## Modelo de actividad

Cada actividad contiene estos campos:

| Campo | Tipo | Reglas |
| --- | --- | --- |
| `title` | Texto | Obligatorio; de 3 a 100 caracteres. Se eliminan espacios al inicio y al final. |
| `description` | Texto | Obligatorio; de 5 a 500 caracteres. Se eliminan espacios al inicio y al final. |
| `date` | Texto | Obligatorio; formato `YYYY-MM-DD` y fecha válida. |
| `time` | Texto | Obligatorio; formato de 24 horas `HH:MM`, por ejemplo `09:30` o `18:00`. |
| `priority` | Texto | Obligatorio; uno de `Alta`, `Media` o `Baja`. |
| `status` | Texto | Obligatorio; `pendiente` o `completado`. |

MongoDB añade el campo `_id` al guardar cada documento. Para consultar, modificar o eliminar una actividad se utiliza ese identificador.

## Rutas disponibles

### Listar actividades

```http
GET /api/actividades
```

Devuelve `200 OK` y una lista JSON. Si todavía no hay actividades, la lista será `[]`.

### Consultar una actividad

```http
GET /api/actividades/:id
```

Sustituye `:id` por el `_id` de MongoDB. Devuelve `200 OK` si existe, `400 Bad Request` si el ID no tiene un formato válido y `404 Not Found` si no existe una actividad con ese ID.

### Crear una actividad

```http
POST /api/actividades
Content-Type: application/json
```

Ejemplo de cuerpo:

```json
{
  "title": "Preparar exposición",
  "description": "Terminar las diapositivas para la clase.",
  "date": "2026-12-10",
  "time": "14:30",
  "priority": "Alta",
  "status": "pendiente"
}
```

Devuelve `201 Created` y la actividad creada, incluido su `_id`. Si los datos no cumplen las reglas, devuelve `400 Bad Request` con detalles de validación.

### Actualizar una actividad

```http
PATCH /api/actividades/:id
Content-Type: application/json
```

`PATCH` permite enviar uno o más campos que se desean cambiar. Por ejemplo:

```json
{
  "priority": "Media",
  "status": "completado"
}
```

No envíes `{}`: se requiere al menos un campo. Cada campo enviado debe cumplir las mismas reglas de tipo y formato que al crear una actividad. Devuelve `200 OK` con el documento actualizado, `400 Bad Request` si el ID o los datos son inválidos, y `404 Not Found` si no existe la actividad.

### Eliminar una actividad

```http
DELETE /api/actividades/:id
```

Devuelve `200 OK` con un mensaje si se eliminó, `400 Bad Request` si el ID no es válido y `404 Not Found` si no se encontró la actividad.

## Respuestas de error

- `400 Bad Request`: ID inválido, datos que no pasan la validación o JSON mal formado.
- `404 Not Found`: ruta o actividad inexistente.
- `500 Internal Server Error`: error inesperado durante la solicitud.

Las respuestas del servidor se envían como JSON. Por ejemplo, una ruta inexistente devuelve:

```json
{
  "error": "Not Found"
}
```

## Probar la API

Puedes usar Postman, Insomnia, Thunder Client o una extensión de VS Code compatible con archivos `.http`. El archivo `api.http` contiene ejemplos de las cinco operaciones. Asegúrate de que sus solicitudes usen el mismo puerto configurado en `PORT` (por defecto, `1234`).

También puedes probar desde una terminal con `curl`:

```bash
curl http://localhost:1234/api/actividades
```

Para enviar JSON, agrega el encabezado `Content-Type: application/json` y el cuerpo correspondiente.

## Estructura del proyecto

```text
.
├── app.js                    # Configura Express e inicia el servidor
├── config/
│   ├── db.js                 # Conexión a MongoDB
│   └── schema.js             # Validación de datos con Zod
├── controllers/
│   └── tareaController.js    # Atiende las solicitudes HTTP
├── models/
│   ├── tareaModel.js         # Consultas a la colección de MongoDB
│   └── tareaLocal.json       # Datos de ejemplo; la API usa MongoDB
├── routes/
│   └── taskRoutes.js         # Define las rutas de actividades
├── api.http                 # Solicitudes de ejemplo
├── package.json
└── .env                     # Configuración local; no se comparte
```

## Notas

- La API no incluye autenticación: quien pueda acceder al servidor puede usar sus rutas.

