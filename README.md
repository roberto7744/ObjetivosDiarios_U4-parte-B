# Objetivos Diarios – Cáscara de Navegación  
 Trabajo 2 – Unidad 3 | Taller de Dispositivos Móviles  
Autor: Roberto Garrett  
Institución: Uniacc  
Año: 2025  

---

# Descripción general

Este proyecto corresponde al  Trabajo 2 – Parte B de la Unidad 3 del curso Taller de Dispositivos Móviles.  
El objetivo principal es construir la cáscara de navegación de una aplicación móvil, tomando como base el diseño definido previamente en el Trabajo 1.

La aplicación simulada se llama “Objetivos Diarios” y se enfoca en permitir al usuario gestionar metas dentro de una semana.

Este trabajo **NO incluye funcionalidad real**, solo **estructura, navegación y pantallas**.

---

# Objetivo del trabajo

- Implementar la cáscara navegable de una app usando **Ionic + Angular (Standalone Components)**.  
- Construir las rutas principales.  
- Crear las pantallas básicas sin contenido.  
- Cumplir con el mapa de navegación del Trabajo 1.  
- Entregar un proyecto ejecutable sin dependencias adicionales.

---

# Estructura de navegación implementada

La aplicación contiene 3 pantallas, todas construidas con componentes standalone:

| Pantalla                | Ruta             | Descripción                                                                            |
|------------------------- |------------------|--------------------------------------------------------------------------------|
| HomePage           | `/`                 | Pantalla inicial con enlaces a las otras secciones.       |
| EditarPage           |  `/editar`     | Espacio destinado para crear/editar objetivos.              |
| ResumenPage    | `/resumen`| Sección destinada a mostrar un resumen semanal.     |

#Flujo básico:
Home → Editar
Home → Resumen
Editar → Home
Resumen → Home

# 📂 Estructura del proyecto

src/
└── app/
├── app.routes.ts
└── pages/
├── home/
│ ├── home.page.ts
│ └── home.page.html
├── editar/
│ ├── editar.page.ts
│ └── editar.page.html
└── resumen/
├── resumen.page.ts
└── resumen.page.html

# 🛠 Tecnologías utilizadas

- Ionic Framework 7+ 
- Angular Standalone Components  
- TypeScript  
- HTML / SCSS  
- Capacitor (generado automáticamente)


# 🚀 Instalación y ejecución
# 1. Clonar el repositorio
git clone https://github.com/roberto7744/Trabajo2RobertoGarrett.git
cd TU-REPO


# 📝 Consideraciones del desarrollo

Durante la construcción de la cáscara de navegación se tomaron en cuenta las siguientes decisiones:

- Se utilizó Angular con Standalone Components, ya que es la recomendación actual del framework y es la opción entregada por defecto por Ionic.
- Se evitó agregar contenido funcional (como datos, formularios o listas), cumpliendo estrictamente la instrucción de construir solo la estructura base.
- La navegación se implementó con rutas simples y botones directos para asegurar compatibilidad y evitar errores en la configuración inicial del router.
- Se probó el proyecto constantemente con `ionic serve` para garantizar que no existieran fallos de compilación o navegación.

---

# 🐞 Problemas enfrentados y cómo se solucionaron

# 1. Duplicación de rutas generada automáticamente
Al generar páginas con Ionic, el archivo `app.routes.ts` creó rutas duplicadas.
- Solución: Se reescribió el archivo manualmente para dejar solo las rutas necesarias.

# 2. Confusión entre NgModules y Standalone
Algunas guías oficiales utilizan NgModules, pero el proyecto fue creado con componentes standalone.
- Solución: Se importaron todos los componentes de Ionic directamente en el decorador del componente (`imports[]`).

# 3. RouterLink no funcionaba correctamente al inicio
Algunas configuraciones iniciales de Angular presentan problemas con rutas aún no generadas.
- Solución: Se utilizó `window.location.href` para asegurar una navegación estable.

# 4. Estilos por defecto muy simples
El diseño inicial es minimalista porque la evaluación no solicita UI avanzada.
- Solución: Se mantuvo un diseño limpio que cumpla el requisito sin añadir funcionalidad extra.
 




























