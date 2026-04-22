# WebSocket Server - Partidos Políticos

Servidor WebSocket en TypeScript/Bun para gestión de partidos políticos con arquitectura limpia y patrones de diseño modernos.

## Documentación

- [Bun Installation](https://bun.com/docs/installation#windows)
- [Bun WebSockets](https://bun.com/docs/runtime/http/websockets#websockets)

## Arquitectura del Proyecto

### Patrones Arquitectónicos Implementados

- **Service Layer Pattern** - Capa de lógica de negocio
- **Repository/Store Pattern** - Gestión centralizada de datos
- **Schema Validation Pattern** - Validación con Zod
- **Dependency Injection** - Desacoplamiento de componentes
- **Observer Pattern** - Publicación WebSocket
- **Factory Pattern** - Creación de entidades

### Estructura del Proyecto

```
src/
|-- config/              # Configuración del servidor
|   `-- server-config.ts
|
|-- data/                # Datos iniciales y factories
|   `-- default-parties.data.ts
|
|-- handlers/            # Manejadores de mensajes WebSocket
|   `-- message.handler.ts
|
|-- schemas/             # Validación de datos con Zod
|   `-- websocket-message.schema.ts
|
|-- services/            # Lógica de negocio (Service Layer)
|   `-- party.service.ts
|
|-- store/               # Repositorio de datos (Store Pattern)
|   `-- parties.store.ts
|
|-- types/               # Definiciones de tipos TypeScript
|   `-- politicalParty.ts
|   `-- webSocketMessage.ts
|   `-- webSocketResponse.ts
|   `-- webSocketData.ts
|
|-- utils/               # Utilidades reutilizables
|   `-- generate-uuid.ts
|
|-- .env.example         # Variables de entorno ejemplo
|-- index.ts             # Punto de entrada principal
`-- server.ts            # Configuración del servidor WebSocket

public/
|-- index.html           # Cliente WebSocket para testing
|-- styles.css           # Estilos del cliente
`-- favicon.ico          # Icono del sitio
```

### Flujo de Arquitectura

```
Cliente WebSocket
       |
       v
Server WebSocket (server.ts)
       |
       v
Message Handler (message.handler.ts)
       |
       v
Schema Validation (Zod)
       |
       v
Service Layer (party.service.ts)
       |
       v
Store/Repository (parties.store.ts)
       |
       v
Data Management
```

## Instalación y Ejecución

### Requisitos Previos

- [Bun Runtime](https://bun.sh/) instalado

### Pasos para Ejecutar en Desarrollo

1. **Clonar el proyecto**
   ```bash
   git clone [repository-url]
   cd 01-websockets-bases
   ```

2. **Instalar dependencias**
   ```bash
   bun install
   ```

3. **Configurar variables de entorno**
   ```bash
   cp .env.example .env
   # Editar .env si es necesario
   ```

4. **Iniciar servidor en modo desarrollo**
   ```bash
   bun run dev
   ```

### Scripts Disponibles

- `bun run start` - Inicia el servidor (libera puerto 3200 automáticamente)
- `bun run dev` - Inicia con hot reload (libera puerto 3200 automáticamente)

### Características Técnicas

- **TypeScript** para type safety y mejor desarrollo
- **Zod** para validación de datos en runtime
- **Bun Runtime** para alto rendimiento
- **WebSocket** para comunicación bidireccional
- **Arquitectura limpia** con separación de responsabilidades
- **Patrones de diseño** modernos y escalables

### Probar en el Navegador

1. **Abrir el cliente web**
   ```
   http://localhost:3200
   ```

2. **Probar mensajes desde la consola**

   ```javascript
   // Ejemplo: Incrementar votos
   const message = {
     type: 'INCREMENT_VOTES',
     payload: {
       id: 'id-del-partido',
     },
   };
   socket.send(JSON.stringify(message));
   ```

### Solución de Problemas - Puertos Ocupados

#### Solución Automática (Recomendada)
Los scripts incluyen `kill-port 3200` automáticamente:
```bash
bun run start
# o
bun run dev
```

#### Solución Manual
Si la automática falla:

**Verificar puerto:**
```bash
netstat -ano | findstr :3200
```

**Terminar proceso:**
```bash
taskkill /PID [PID] /F
```

**Comandos útiles:**
- Ver puerto: `netstat -ano | findstr :[puerto]`
- Ver proceso: `tasklist | findstr [PID]`
- Terminar: `taskkill /PID [PID] /F`
- Liberar: `kill-port 3200`

### Ejemplos de Mensajes

```javascript
const message = {
  type: 'INCREMENT_VOTES',
  payload: {
    id: 'un-identificador-de-un-partido',
  },
};
```

3. Usar el objeto `socket` para enviar el mensaje

```javascript
socket.send(JSON.stringify(message));
```

4. Ver el resultado en la consola del navegador

## Documentación

A continuación se enumeran los **tipos de mensajes** (`MessageType`) que el servidor WebSocket acepta, junto con el payload esperado para cada uno:

Ejemplo de mensaje:

```javascript
const message = {
  type: 'INCREMENT_VOTES',
  payload: {
    id: 'un-identificador-de-un-partido',
  },
};
```

### Tipos de mensaje (`MessageType`)

- **GET_PARTIES**  
  Solicita la lista de partidos políticos.  
  **Payload:** _No es necesario, puede omitirse o ser un objeto vacío._

- **ADD_PARTY**  
  Agrega un nuevo partido político.  
  **Payload:**

  ```json
  {
    "name": "Nombre del partido",
    "color": "#HEX", // o rgba
    "borderColor": "#HEX" // o rgba
  }
  ```

- **UPDATE_PARTY**  
  Actualiza los datos de un partido existente.  
  **Payload:**

  ```json
  {
    "id": "id-del-partido", // este no se actualizará, solo se usa para identificar el partido
    "name": "Nuevo nombre (opcional)",
    "color": "#HEX (opcional)", // o rgba
    "borderColor": "#HEX (opcional)" // o rgba
  }
  ```

- **DELETE_PARTY**  
  Elimina un partido por su ID.  
  **Payload:**

  ```json
  {
    "id": "id-del-partido"
  }
  ```

- **INCREMENT_VOTES**  
  Suma 1 voto al partido especificado.  
  **Payload:**

  ```json
  {
    "id": "id-del-partido"
  }
  ```

- **DECREMENT_VOTES**  
  Resta 1 voto al partido especificado.  
  **Payload:**
  ```json
  {
    "id": "id-del-partido"
  }
  ```
