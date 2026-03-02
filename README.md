# Práctica 4 – Context API y Reducers (React + Vite + Tailwind)

## Requisitos
- Node.js 18+ (recomendado)
- npm

## Instalar dependencias
En la carpeta del proyecto:

```bash
npm install
```

## Ejecutar en modo desarrollo
```bash
npm run dev
```

Vite te mostrará una URL (por ejemplo `http://localhost:5173/`) para abrirla en el navegador.

## Qué incluye
- Context API + useReducer para manejar el state global (presupuesto, gastos, modal, edición, filtro).
- Modal con Headless UI para registrar/editar gastos.
- Swipe actions para editar (izquierda) y eliminar (derecha).
- Filtro por categoría.
- Persistencia con `localStorage` (presupuesto y gastos).
- Extras: validación para evitar que la suma de gastos exceda el presupuesto y botón “Resetear app”.
