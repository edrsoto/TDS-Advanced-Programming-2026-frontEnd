# Habits Tracker Frontend

Aplicación frontend para seguimiento de hábitos construida con Next.js 16, TypeScript, Redux Toolkit y Tailwind CSS.

## 🚀 Características

- **Next.js 16** con App Router
- **TypeScript** para tipado seguro
- **Redux Toolkit** para manejo de estado
- **Tailwind CSS** para estilos modernos
- **Diseño responsive** con Grid y Flexbox
- **Componentes cliente** para interactividad

## 📋 Requisitos Previos

- Node.js 18+ 
- npm o yarn
- Backend de hábitos corriendo en `http://localhost:3001`

## 🛠️ Instalación y Configuración

### 1. Clonar el repositorio
```bash
git clone <repository-url>
cd habits-tracker
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Dependencias principales instaladas
- `next: 16.1.6` - Framework React
- `react: 19.2.3` - Librería React
- `@reduxjs/toolkit` - Manejo de estado
- `react-redux` - Conexión React-Redux
- `tailwindcss: ^4` - Framework CSS
- `typescript: ^5` - Tipado estático

## 🗂️ Estructura del Proyecto

```
habits-tracker/
├── app/                    # App Router de Next.js
│   ├── page.tsx           # Página principal (cliente)
│   ├── layout.tsx         # Layout con Provider Redux
│   └── habits.tsx         # Componente de lista de hábitos
├── components/            # Componentes reutilizables
│   └── Providers.tsx      # Provider Redux (cliente)
├── features/              # Lógica de Redux
│   ├── habitSlice.ts      # Slice de hábitos
│   └── habitApi.ts        # Llamadas a API
├── store.ts               # Configuración de Redux store
└── README.md
```

## 🔄 Flujo de Datos

1. **page.tsx** dispara `fetchHabitsThunk` al montar
2. **habitApi.ts** hace llamada a `http://localhost:3001/habits`
3. **habitSlice.ts** actualiza estado Redux con los datos
4. **habits.tsx** recibe hábitos vía props y los renderiza

## 🌐 Configuración del Backend

El frontend espera que el backend esté disponible en:

```
GET http://localhost:3001/habits
```

Formato de respuesta esperado:
```json
[
  {
    "_id": "string",
    "title": "string",
    "description": "string",
    "createdAt": "string",
    "__v": "number"
  }
]
```

### ⚠️ Configuración CORS Importante

El backend debe permitir CORS desde `http://localhost:3000`. Ejemplo en Express:

```javascript
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

## 🚀 Ejecutar la Aplicación

### 1. Iniciar el backend
Asegúrate que el backend está corriendo en el puerto 3001.

### 2. Iniciar el frontend
```bash
npm run dev
```

### 3. Acceder a la aplicación
Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🎯 Componentes Principales

### `app/page.tsx`
- Componente cliente que maneja la lógica principal
- Usa hooks de Redux para obtener y despachar acciones
- Renderiza el componente `Habits`

### `app/habits.tsx`
- Componente de presentación para la lista de hábitos
- Recibe los hábitos como props
- Muestra título, barra de progreso y botón por cada hábito

### `features/habitSlice.ts`
- Slice de Redux Toolkit para manejar estado de hábitos
- Contiene thunk asíncrono para fetch de datos
- Maneja estados pending/fulfilled/rejected

### `features/habitApi.ts`
- Funciones para comunicación con el backend
- Maneja errores de red y validación de respuestas

## 🎨 Estilos y Diseño

- **Tailwind CSS** para estilos utility-first
- **Diseño responsive** con breakpoints sm:
  - `p-8 pb-20 gap-16` en móviles
  - `sm:p-20` en pantallas grandes
- **Grid layout** para estructura principal
- **Flexbox** para alineación de elementos en lista

## 🔧 Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build para producción
npm run start    # Servidor de producción
npm run lint     # Linter ESLint
```

## 🐛 Problemas Comunes

### CORS Error
Si ves error de CORS en consola:
```
Access to fetch at 'http://localhost:3001/habits' from origin 'http://localhost:3000' has been blocked by CORS policy
```

**Solución:** Configura CORS en tu backend como se muestra arriba.

### No se muestran los hábitos
1. Verifica que el backend esté corriendo en puerto 3001
2. Revisa la consola del navegador para errores
3. Verifica que el endpoint `/habits` retorne datos válidos

### Errores de TypeScript
Asegúrate que todos los tipos coincidan entre la respuesta del API y los tipos definidos en `Habit`.

## 📦 Deploy

### Vercel (Recomendado)
1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno si es necesario
3. Deploy automático en cada push

### Otras plataformas
```bash
npm run build
npm run start
```

## 🤝 Contribución

1. Fork del proyecto
2. Crear feature branch (`git checkout -b feature/amazing-feature`)
3. Commit cambios (`git commit -m 'Add amazing feature'`)
4. Push al branch (`git push origin feature/amazing-feature`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.
