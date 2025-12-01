📱 Objetivos Diarios App – Unidad 4 (Parte A)

Aplicación móvil desarrollada en Ionic + Angular (Standalone Components)
Autor: Roberto Garrett

📘 Descripción

Objetivos Diarios es una aplicación móvil que permite crear, administrar y visualizar metas personales dentro de una semana.
Este repositorio corresponde al desarrollo de la Unidad 4 – Parte A, donde se implementa la primera parte de la funcionalidad real:

Creación de objetivos con título, descripción y fecha.

Almacenamiento local mediante localStorage.

Visualización de un resumen semanal.

La versión anterior (Unidad 3) solo contenía la cáscara de navegación.
Esta entrega agrega contenido, lógica y nuevos componentes del framework.

🧩 Tecnologías utilizadas

Ionic Framework 7+

Angular 17 (Standalone Components)

TypeScript

HTML / SCSS

LocalStorage (persistencia simple)

Capacitor (generado automáticamente por Ionic)

📂 Estructura del proyecto
src/
└── app/
     ├── app.routes.ts
     └── pages/
          ├── home/
          │    ├── home.page.ts
          │    ├── home.page.html
          │    └── home.page.scss
          ├── crear-objetivo/
          │    ├── crear-objetivo.page.ts
          │    ├── crear-objetivo.page.html
          │    └── crear-objetivo.page.scss
          ├── editar/
          │    ├── editar.page.ts
          │    └── editar.page.html
          └── resumen/
               ├── resumen.page.ts
               ├── resumen.page.html
               └── resumen.page.scss

🚀 Instalación y ejecución
1. Clonar repositorio
git clone https://github.com/roberto7744/TU-REPO.git
cd nombre-de-tu-proyecto

2. Instalar dependencias
npm install

3. Ejecutar aplicación
ionic serve


La app quedará disponible en:
👉 http://localhost:8100/

🧠 Nuevas funcionalidades agregadas
Funcionalidad	Descripción
Crear objetivo	Formulario con título, descripción y fecha usando Ionic UI
Fecha límite (IonDatetime)	Nuevo componente incorporado para seleccionar un día
Visualización de objetivos (IonList)	Los objetivos creados se muestran en la pantalla Resumen
Persistencia local	Se usa localStorage para guardar los objetivos
Navegación completa	Home → Crear Objetivo → Resumen
🧩 Componentes Ionic utilizados
Agregados en Unidad 4:

IonDatetime

IonList

IonItem

IonInput

Ya existentes:

IonContent

IonHeader

IonToolbar

IonTitle

IonButton

🛠 Rutas implementadas
export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage) },
  { path: 'crear-objetivo', loadComponent: () => import('./pages/crear-objetivo/crear-objetivo.page').then(m => m.CrearObjetivoPage) },
  { path: 'editar', loadComponent: () => import('./pages/editar/editar.page').then(m => m.EditarPage) },
  { path: 'resumen', loadComponent: () => import('./pages/resumen/resumen.page').then(m => m.ResumenPage) },
  { path: '**', redirectTo: '' }
];

🐞 Problemas enfrentados
⚠ 1. Modal comprimido

El contenido del modal se veía pequeño y sin espacio suficiente.
Solución: Reemplazarlo por una página completa con navegación estándar.

⚠ 2. Errores con ngModel

Angular requería importar FormsModule en componentes standalone.
Solución: Agregado en imports de CrearObjetivoPage.

⚠ 3. Advertencias de directivas (*ngIf, NgIf)

Faltaba importar CommonModule.
Solución: Agregado en ResumenPage.

⚠ 4. Estructura duplicada

Había dos carpetas home/ generadas accidentalmente.
Solución: Se reorganizó la estructura interna del proyecto.

📊 Estado actual del proyecto
Requisito Unidad 4 – Parte A	Estado
+2 componentes nuevos	✔ Completado
50% funcionalidad	✔ Implementado
Pantallas funcionando	✔
Almacenamiento local	✔
Navegación estable	✔
Código ejecutable sin errores	✔
📌 Próximos pasos (Unidad 5)

Editar objetivos existentes

Marcar objetivos como completados

Agregar métricas o estadísticas semanales

Mejorar diseño visual

Posible integración con API real (si corresponde)

📄 Licencia

Este proyecto se desarrolla exclusivamente para fines académicos en el curso Taller de Dispositivos Móviles – UNIACC.






















