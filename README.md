# Sistema Censal - Dashboard Web

Dashboard web interactivo para visualizar datos censales, desarrollado con React y Tailwind CSS.

## 🚀 Características

- **Menú lateral fijo** con navegación entre secciones
- **Dashboard principal** con estadísticas clave y gráficas
- **Diseño responsivo** adaptado a distintos tamaños de pantalla
- **Estilos con Tailwind CSS** para una interfaz moderna

## 📦 Instalación

```bash
npm install
```

## 🛠️ Desarrollo

```bash
npm run dev
```

El servidor de desarrollo se iniciará en `http://localhost:5173`

## 🏗️ Estructura del Proyecto

```
src/
├── components/
│   ├── Sidebar.js          # Menú lateral de navegación
│   ├── DashboardCard.js    # Tarjetas de estadísticas
│   ├── ChartWidget.js      # Componente de gráficas
│   └── Layout.js           # Layout principal con sidebar
├── pages/
│   └── Dashboard.js        # Página principal del dashboard
├── App.js                  # Componente principal con rutas
├── index.js                # Punto de entrada
└── index.css               # Estilos globales con Tailwind
```

## 🎨 Tecnologías

- React 18
- React Router DOM
- Tailwind CSS
- Recharts (para gráficas)
- Vite (build tool)

## 📊 Funcionalidades

### Dashboard Principal
- Visualización de estadísticas clave (Total censados, Hombres, Mujeres)
- Gráfica de barras por departamento
- Datos simulados para pruebas visuales

### Navegación
- Inicio: Dashboard principal
- Reportes: Sección de reportes (en desarrollo)
- Estadísticas: Sección de estadísticas (en desarrollo)

## 🔧 Build para Producción

```bash
npm run build
```

## 📝 Notas

- El sistema actualmente utiliza datos simulados (mockData)
- El frontend está preparado para conectarse a un backend en el futuro
- El diseño es completamente responsivo y modular

