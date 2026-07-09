# 🚪 API Gateway

API Gateway desarrollado con **NestJS + TypeScript** para una arquitectura basada en microservicios.

Este servicio funciona como punto de entrada para los clientes, centralizando la autenticación, validación de solicitudes y comunicación con los servicios internos mediante **NATS**.

---

## 🏗️ Arquitectura

```
                    Client
                       |
                       |
                  HTTP Request
                       |
                       ▼
              ┌────────────────┐
              │  API Gateway   │
              └────────────────┘
                       |
          ┌────────────┴────────────┐
          ▼                         ▼
     Auth Service             Other Services
          |
          |
        NATS
```

El Gateway se encarga de:

- Recibir peticiones HTTP.
- Validar autenticación mediante JWT.
- Transformar errores de microservicios.
- Comunicarse con servicios internos mediante mensajes NATS.

---

## 🚀 Tecnologías

- [NestJS](https://nestjs.com/)
- TypeScript
- NATS Messaging
- JWT Authentication
- class-validator
- class-transformer

---

## 📂 Estructura del proyecto

```
src
├── auth
│   ├── decorators
│   │   ├── token.decorator.ts
│   │   └── user.decorator.ts
│   │
│   ├── dto
│   │   ├── login-user.dto.ts
│   │   └── register-user.dto.ts
│   │
│   ├── entities
│   │   └── auth.entity.ts
│   │
│   ├── auth.controller.ts
│   ├── auth.guard.ts
│   └── auth.module.ts
│
├── common
│   └── exceptions
│       └── rpc-exception.filter.ts
│
├── config
│   ├── enviroments.ts
│   ├── index.ts
│   └── services.ts
│
├── transports
│   └── nats.module.ts
│
├── app.module.ts
└── main.ts
```

---

# 🔐 Autenticación

El Gateway implementa autenticación basada en JWT.

Las rutas protegidas requieren enviar el token:

```http
Authorization: Bearer <JWT_TOKEN>
```

Incluye:

- `AuthGuard` para protección de endpoints.
- Decoradores personalizados para acceder al usuario autenticado.
- Validación del token antes de comunicarse con los microservicios.

---

# 📡 Comunicación con Microservicios

La comunicación interna utiliza **NATS** como sistema de mensajería.

Flujo:

```
Request HTTP
      |
      ▼
API Gateway
      |
      ▼
NATS Client
      |
      ▼
Microservicio
      |
      ▼
Response
```

---

# ⚙️ Configuración

Crear un archivo `.env`

```env
PORT=3000

JWT_SECRET=your_secret

NATS_SERVERS=nats://localhost:4222
```

---

# 📦 Instalación

Clonar el repositorio:

```bash
git clone https://github.com/shad9611/api-gateway.git
```

Instalar dependencias:

```bash
npm install
```

---

# ▶️ Ejecución

### Desarrollo

```bash
npm run start:dev
```

### Producción

```bash
npm run build

npm run start:prod
```

---

# 🧪 Testing

Ejecutar pruebas unitarias:

```bash
npm run test
```

Cobertura:

```bash
npm run test:cov
```

---

# 🐳 Servicios requeridos

Para ejecutar correctamente el Gateway se requiere:

- NATS Server
- Microservicios conectados al mismo sistema de mensajería

Ejemplo:

```
API Gateway
      |
      |
     NATS
      |
 ┌────┴────┐
 ▼         ▼
Auth     Users
Service  Service
```

---

# 📌 Características futuras

- [ ] Swagger API Documentation
- [ ] Rate limiting
- [ ] Refresh tokens
- [ ] Logging distribuido
- [ ] Tracing entre microservicios

---

# 📄 Licencia

MIT
