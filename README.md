📄 README – Objetivos Diarios (Unidad 4 – Parte A y B)

Trabajo Unidad 4 – Parte A y B | Taller de Dispositivos Móviles
Autor: Roberto Garrett
Institución: Uniacc
Año: 2025

📱 Descripción general del proyecto

Este proyecto corresponde al desarrollo completo de la aplicación “Objetivos Diarios”, construido en el marco de la Unidad 4 del curso Taller de Dispositivos Móviles.
En la Parte A se implementó la primera mitad del contenido, mientras que en la Parte B se finalizó la app y se generó el APK solicitado.

La aplicación permite:

Crear objetivos diarios con título, descripción y fecha.

Editar objetivos ya creados.

Visualizar todos los objetivos guardados.

Marcar cada objetivo como completado.

Eliminar objetivos de forma individual o limpiar toda la lista.

El almacenamiento se realiza mediante LocalStorage, lo que permite mantener los datos sin necesidad de backend.

🎯 Objetivos del trabajo
Parte A

Usar al menos dos componentes nuevos dentro de la aplicación.

Completar la primera mitad del contenido funcional.

Dejar una base sólida y navegable con Ionic + Angular.

Parte B

Terminar la aplicación utilizando componentes del framework.

Completar el 50% restante de la funcionalidad.

Implementar nuevas características interactivas.

Generar y entregar el APK no firmado.

Documentar el proceso, problemas y soluciones.

🛠 Tecnologías utilizadas

Ionic Framework 7+

Angular Standalone Components

TypeScript

HTML / SCSS

Capacitor

Android Studio (para generar el APK)

🧩 Componentes utilizados

A lo largo de la Unidad 4 se implementaron varios componentes de Ionic, entre ellos:

✔️ Componentes usados en Parte A

IonButton

IonInput

IonItem

IonLabel

✔️ Componentes agregados en Parte B (requisito)

IonCheckbox → Para marcar objetivos como completados

IonAlert → Para confirmar eliminación de objetivos

Ambos cumplen el requisito de incorporar y utilizar correctamente dos componentes nuevos del framework.

📂 Estructura principal de la aplicación
src/app/
│
├── components/
│   └── objetivo.modal.ts (modal anterior reemplazado por página Crear)
│
└── pages/
    ├── home/
    ├── crear-objetivo/
    ├── editar/
    └── resumen/

📝 Funcionalidades implementadas
✔️ Crear objetivo

Formulario que registra título, descripción y fecha.

✔️ Editar objetivo

Carga los datos existentes y permite modificarlos.

✔️ Resumen semanal

Lista todos los objetivos almacenados.

✔️ Marcar como completado

Cada objetivo incluye un IonCheckbox o botón que actualiza su estado.

✔️ Eliminar

Eliminar individual con IonAlert

Opción para “Limpiar todos”

✔️ Navegación coherente

Todos los botones “Volver” o “Cancelar” retornan a la pantalla inicial.

🚀 Cómo instalar y ejecutar el proyecto
1. Clonar el repositorio
git clone https://github.com/roberto7744/Trabajo2RobertoGarrett.git
cd Trabajo2RobertoGarrett

2. Instalar dependencias
npm install

3. Ejecutar en modo desarrollo
ionic serve

🤖 Generación del APK (Parte B)
1. Construir versión Android
ionic build

2. Generar Android en Capacitor
npx cap add android
npx cap copy
npx cap open android

3. En Android Studio

Ir a:
Build → Build Bundle(s) / APK(s) → Build APK(s)

Esto generará el archivo:

android/app/build/outputs/apk/debug/app-debug.apk


Este APK debe subirse dentro del repositorio, como parte de la entrega.

🧪 Problemas enfrentados y cómo se solucionaron
✔️ Problema 1: Importaciones faltantes en componentes standalone

Al usar componentes Ionic y directivas como *ngIf, *ngFor y ngModel, aparecían errores.
Solución: Se agregaron CommonModule, FormsModule y RouterModule en los imports de cada página.

✔️ Problema 2: El botón “Volver” no regresaba al Home

La app usaba window.history.back(), lo que causaba navegación ambigua.
Solución: Se reemplazó por this.router.navigate(['/']) en todas las pantallas.

✔️ Problema 3: Modal comprimido y poco usable en móviles

La solución fue reemplazar el modal por una página completa (/crear-objetivo), mejorando usabilidad y legibilidad.

✔️ Problema 4: ngModel no reconocido en ion-checkbox

Se solucionó agregando FormsModule y IonCheckbox dentro de los imports.

📦 Entrega y estructura final

Código completo en GitHub

README actualizado (este archivo)

APK no firmado incluido en el repositorio

Navegación funcional

Dos componentes nuevos correctamente utilizados

Sin errores al ejecutar















