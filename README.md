# Pawhero 🐾

Una plataforma web moderna para conectar mascotas en refugios con familias adoptivas en Chile.

## Características Principales

- ✨ Descubrimiento de mascotas con filtros avanzados
- 🏠 Panel de administración para refugios
- ❤️ Sistema de favoritos y notificaciones
- 📱 Diseño responsivo (móvil y escritorio)
- 🔐 Autenticación segura con Supabase
- 🌍 Localizado para el mercado chileno

## Tech Stack

- **Frontend**: Next.js 15 + React 19 + TypeScript
- **Styling**: Tailwind CSS 4
- **Backend**: Supabase (PostgreSQL + Auth + Storage + Real-time)
- **Deployment**: Vercel (recomendado)

## Configuración Local

### Prerequisitos

- Node.js 18+ instalado
- Cuenta de Supabase con un proyecto creado
- npm o yarn

### Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <tu-repo>
   cd pawhero
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**

   Crea un archivo `.env.local` en la raíz del proyecto:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=tu_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_supabase_anon_key
   ```

4. **Configurar la base de datos**

   En tu dashboard de Supabase, ejecuta el SQL del archivo `supabase-schema.sql`:
   - Ve a SQL Editor en tu dashboard de Supabase
   - Copia y pega el contenido completo de `supabase-schema.sql`
   - Ejecuta el script

5. **Configurar autenticación**

   En Supabase Auth settings:
   - Habilita Email/Password authentication
   - Opcionalmente habilita Google OAuth
   - Configura redirect URLs: `http://localhost:3000/auth/callback`

6. **Ejecutar en desarrollo**
   ```bash
   npm run dev
   ```

   La aplicación estará disponible en `http://localhost:3000`

## Estructura del Proyecto

```
src/
├── app/                 # App Router de Next.js
│   ├── auth/           # Páginas de autenticación
│   ├── dashboard/      # Dashboard de usuarios
│   ├── pets/           # Listado de mascotas
│   └── page.tsx        # Página principal
├── components/         # Componentes React
│   ├── layout/         # Componentes de layout
│   └── ui/             # Componentes de UI
├── lib/                # Utilidades y configuraciones
│   ├── supabase.ts     # Cliente de Supabase
│   └── auth-context.tsx # Contexto de autenticación
└── types/              # Definiciones de TypeScript
    └── database.types.ts # Tipos de la base de datos
```

## Base de Datos

El schema incluye las siguientes tablas principales:

- `profiles` - Información de usuarios (adoptantes y administradores)
- `shelters` - Datos de refugios y organizaciones
- `pets` - Información de mascotas disponibles
- `adoption_applications` - Solicitudes de adopción
- `favorites` - Mascotas favoritas de usuarios
- `notifications` - Sistema de notificaciones

## Funcionalidades por Rol

### Para Adoptantes
- Explorar mascotas disponibles
- Filtrar por tipo, tamaño, ubicación
- Guardar mascotas como favoritas
- Enviar solicitudes de adopción
- Recibir notificaciones de estado

### Para Refugios
- Gestionar información del refugio
- Agregar y editar mascotas
- Procesar solicitudes de adopción
- Ver estadísticas y métricas
- Subir fotos y documentos

## Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Build de producción
npm run build

# Ejecutar en producción
npm run start

# Linting
npm run lint
```

## Deployment

### Vercel (Recomendado)

1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno en el dashboard de Vercel
3. Deploy automático en cada push a main

### Variables de Entorno para Producción

```env
NEXT_PUBLIC_SUPABASE_URL=tu_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_supabase_anon_key
```

## Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Roadmap

- [ ] Sistema de mensajería entre adoptantes y refugios
- [ ] Integración con pasarelas de pago chilenas
- [ ] App móvil nativa con React Native
- [ ] Sistema de donaciones
- [ ] Geolocalización avanzada
- [ ] Gamificación y badges
- [ ] Integración con redes sociales

## Licencia

Este proyecto está licenciado bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

---

Hecho con ❤️ para las mascotas de Chile