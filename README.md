# Sistema de Formularios con Firma Digital

Aplicación web completa para gestión de formularios con firma digital y generación de PDF.

## Características

- **Autenticación**: Sistema de login y registro con JWT
- **Múltiples Formularios**:
  - Registro de Asistencia
  - Chequeo Médico
  - Inspección de Escaleras
  - Lista de Verificación - Escaleras
- **Firma Digital**: Captura de firma mediante canvas
- **Generación PDF**: Descarga de formularios en formato PDF
- **Almacenamiento**: Guarda y consulta formularios completados

## Stack Tecnológico

### Backend
- Node.js + Express
- TypeScript
- SQLite (base de datos)
- JWT (autenticación)
- bcryptjs (encriptación de contraseñas)

### Frontend
- React 18
- TypeScript
- Vite
- TailwindCSS
- Axios
- jsPDF

## Instalación

### Requisitos Previos
- Node.js 18 o superior
- npm o yarn

### Backend

1. Navegar al directorio del backend:
```bash
cd backend
```

2. Instalar dependencias:
```bash
npm install
```

3. Configurar variables de entorno:
El archivo `.env` ya está creado con valores por defecto. Para producción, modifica:
```env
PORT=3000
JWT_SECRET=tu_clave_secreta_cambiar_en_produccion
NODE_ENV=production
```

4. Iniciar el servidor:
```bash
# Modo desarrollo
npm run dev

# Modo producción
npm run build
npm start
```

El servidor estará corriendo en `http://localhost:3000`

### Frontend

1. Navegar al directorio del frontend:
```bash
cd frontend
```

2. Instalar dependencias:
```bash
npm install
```

3. Iniciar el servidor de desarrollo:
```bash
npm run dev
```

4. Para producción:
```bash
npm run build
npm run preview
```

La aplicación estará disponible en `http://localhost:5173`

## Uso

### 1. Registro de Usuario
- Accede a la aplicación
- Haz clic en "Regístrate"
- Completa el formulario con:
  - Nombre de usuario
  - Email
  - Contraseña (mínimo 6 caracteres)

### 2. Inicio de Sesión
- Ingresa tu email y contraseña
- El sistema te redirigirá al dashboard

### 3. Crear Formulario
- En el dashboard, selecciona el tipo de formulario
- Completa todos los campos requeridos
- Firma en el área designada
- Haz clic en "Guardar"
- Opcionalmente, descarga el PDF

### 4. Gestionar Formularios
- Ver todos tus formularios guardados
- Descargar PDFs de formularios anteriores
- Eliminar formularios

## Estructura del Proyecto

```
formulario/
├── backend/
│   ├── src/
│   │   ├── config/          # Configuración de BD
│   │   ├── controllers/     # Lógica de negocio
│   │   ├── middleware/      # Autenticación
│   │   ├── models/          # Modelos de datos
│   │   ├── routes/          # Rutas API
│   │   └── server.ts        # Servidor principal
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Componentes reutilizables
│   │   ├── pages/           # Páginas y formularios
│   │   ├── services/        # API calls
│   │   ├── types/           # TypeScript types
│   │   ├── utils/           # Utilidades
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

## API Endpoints

### Autenticación
- `POST /api/auth/register` - Registro de usuario
- `POST /api/auth/login` - Inicio de sesión

### Formularios (requiere autenticación)
- `POST /api/forms` - Crear formulario
- `GET /api/forms` - Obtener todos los formularios del usuario
- `GET /api/forms/:id` - Obtener formulario específico
- `DELETE /api/forms/:id` - Eliminar formulario

## Tipos de Formularios

### 1. Registro de Asistencia
Campos: fecha, nombre, identificación, empresa, cargo, horas de entrada/salida, propósito, área visitada.

### 2. Chequeo Médico
Campos: datos personales, signos vitales, síntomas, medicamentos, alergias, aptitud laboral.

### 3. Inspección de Escaleras
Campos: ubicación, tipo, verificaciones de seguridad, estado, observaciones.

### 4. Lista de Verificación - Escaleras
Campos: especificaciones técnicas, verificaciones estructurales, de seguridad y mantenimiento.

## Seguridad

- Contraseñas encriptadas con bcrypt
- Tokens JWT con expiración de 7 días
- Validación de datos en frontend y backend
- Protección de rutas con middleware de autenticación

## Desarrollo

### Agregar Nuevo Formulario

1. Crear componente en `frontend/src/pages/forms/NuevoFormulario.tsx`
2. Agregar tipo en `frontend/src/types/index.ts`
3. Importar en Dashboard
4. Agregar botón en Dashboard
5. Actualizar generador de PDF

### Base de Datos

La base de datos SQLite se crea automáticamente en `backend/formularios.db`

Tablas:
- `users`: id, username, email, password, created_at
- `forms`: id, user_id, form_type, form_data, signature, created_at

## Problemas Comunes

### El backend no inicia
- Verifica que el puerto 3000 esté disponible
- Revisa el archivo `.env`

### El frontend no se conecta al backend
- Asegúrate de que el backend esté corriendo
- Verifica el proxy en `vite.config.ts`

### Error de CORS
- El backend ya tiene configurado CORS para desarrollo

## Licencia

ISC

## Soporte

Para reportar problemas o solicitar características, crea un issue en el repositorio.
