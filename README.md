⏱️ Cronómetro — Aplicación Móvil (React Native + Expo)

Aplicación móvil de cronómetro profesional, desarrollada con React Native y Expo, que permite medir tiempo con precisión, registrar parciales, cambiar diseños visuales y utilizar modo claro / modo noche.
La aplicación funciona 100% offline y está preparada para generar un APK instalable en Android.

📱 Funcionalidades principales
⏱️ Cronómetro

Iniciar, pausar y reiniciar el tiempo

Visualización en tiempo real

Precisión en horas, minutos, segundos y centésimas

🏁 Parciales (vueltas)

Registrar parciales mientras el cronómetro está en ejecución

Cálculo automático de:

Tiempo total

Tiempo por vuelta

Limpieza de parciales

🎨 Diseños personalizables

Galería con múltiples diseños visuales

El cronómetro cambia de apariencia en tiempo real

El cambio de diseño no inicia ni reinicia el cronómetro

🌗 Modo claro / modo noche

Cambio manual desde Ajustes

Tema persistente (se conserva al cerrar la app)

💾 Persistencia local (offline)

El estado del cronómetro se guarda automáticamente:

Tiempo acumulado

Parciales

Diseño seleccionado

Tema (claro / noche)

Funciona sin conexión a internet

Uso de AsyncStorage

🧱 Arquitectura del proyecto

El proyecto está dividido en dos partes independientes:

1️⃣ Cronometro (App móvil)

Aplicación Expo / React Native

Funciona de manera offline

Es la que se compila a APK

2️⃣ Cronometro-api (Backend – opcional)

API REST con Node.js + Express

Usada solo con fines de pruebas y aprendizaje

📁 Estructura del proyecto (App)
Cronometro/
├─ .expo/
├─ assets/
├─ components/
├─ Cronometro-api/
│ ├─ node_modules/
│ ├─ src/
│ ├─ package.json
│ ├─ yarn.lock
│ └─ package-lock.json
├─ node_modules/
├─ src/
│ ├─ navigations/
│ │ ├─ BottomTabNavigation/
│ │ │ ├─ BottomTabNavigation.js
│ │ │ ├─ BottomTabNavigation.styles.js
│ │ │ └─ index.js
│ │ ├─ stacks/
│ │ │ ├─ (stacks de Timers/Designs/Settings)
│ │ │ └─ index.js
│ │ ├─ AppNavigation.js
│ │ ├─ HandlerNavigation.js
│ │ ├─ Styles.styles.js
│ │ └─ index.js
│ ├─ screens/
│ │ ├─ Designs/
│ │ │ ├─ DesignsGalleryScreen.js
│ │ │ └─ index.js
│ │ ├─ Settings/
│ │ │ ├─ SettingsScreen.js
│ │ │ └─ index.js
│ │ └─ Timers/
│ │ ├─ TimersListScreen.js
│ │ ├─ TimerDetailScreen.js
│ │ └─ index.js
│ ├─ store/
│ │ ├─ timersStore.js
│ │ └─ themeStore.js
│ ├─ ui/
│ │ └─ designs/
│ │ ├─ designs.js
│ │ └─ TimerRenderer.js
│ └─ utils/
│ ├─ api.js
│ ├─ index.js
│ └─ screens.js
├─ App.js
├─ app.json
├─ babel.config.js
├─ eas.json
├─ index.js
├─ metro.config.js
├─ package.json
├─ tsconfig.json
├─ tailwind.config.js
├─ yarn.lock
└─ README.md

🔹 Navegación moderna

Barra inferior con íconos

Diseño flotante y minimalista

Sin texto, solo iconos

🛠️ Tecnologías utilizadas

React Native

Expo

Expo Router / React Navigation

AsyncStorage

NativeBase

Gluestack UI

Expo Vector Icons

EAS Build

🚀 Generación del APK

La aplicación utiliza EAS Build para generar el APK.

Requisitos

Node.js

Expo CLI

EAS CLI

Comandos principales
npm install -g eas-cli
eas login
eas build:configure
eas build -p android --profile preview


El APK generado puede instalarse directamente en cualquier dispositivo Android.

🧪 Pruebas recomendadas

Instalar el APK

Activar modo avión

Probar:

Cronómetro

Parciales

Cambio de diseño

Modo claro / noche

✅ La aplicación funciona correctamente sin conexión.

👤 Autor

Nombre: Cynthia
Proyecto: Cronómetro — Aplicación móvil
Tecnologías: React Native / Expo

📌 Notas finales

Este proyecto fue desarrollado cuidando:

Experiencia de usuario

Diseño visual

Organización del código

Funcionamiento offline

Preparación para distribución en APK