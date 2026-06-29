FoodStore — Aplicación Móvil con React Native y Expo

Definición del problema

FoodStore es una aplicación móvil de tienda de comidas desarrollada con React Native y Expo. Permite a los usuarios registrarse, iniciar sesión y explorar un catálogo de platos obtenidos desde la API pública TheMealDB.

Requisitos previos


Node.js v18 o superior
npm v9 o superior
Expo CLI (npm install -g expo-cli)
Expo Go instalado en el dispositivo móvil (opcional)


Instalación y ejecución

1. Clonar el repositorio

bashgit clone https://github.com/tu-usuario/project_final.git
cd project_final

2. Instalar dependencias

bashnpm install

3. Ejecutar en web

bashnpm run web

Abre el navegador en http://localhost:8081

4. Ejecutar en dispositivo móvil

bashnpx expo start

Escanea el código QR con la app Expo Go.

Credenciales de prueba


Email: admin@test.com
Password: 1234


Estructura del proyecto

src/
├── screens/
│   ├── LoginScreen.js       — Pantalla de inicio de sesión
│   ├── RegisterScreen.js    — Pantalla de registro
│   ├── HomeScreen.js        — Listado de productos
│   └── DetailScreen.js      — Detalle de un producto
├── components/
│   └── ProductCard.js       — Tarjeta reutilizable de producto
├── services/
│   └── foodService.js       — Llamadas a la API TheMealDB
├── data/
     └── usuarios.js          — Lista de usuarios registrados

Arquitectura y decisiones técnicas


Navegación: React Navigation con Stack Navigator
Estado: useState y useEffect para manejo de datos y ciclo de vida
API: TheMealDB (gratuita, sin autenticación)
Estilos: StyleSheet de React Native, sin estilos en línea
Separación de responsabilidades: servicios, datos, componentes y pantallas en carpetas independientes


Principios de usabilidad aplicados


Diseño tipo móvil centrado en pantalla web (390px de ancho)
Feedback visual inmediato con alertas de validación
Indicador de carga mientras se obtienen datos de la API
Navegación clara con botón de retorno en pantalla de detalle
Paleta de colores consistente definida en archivo centralizado
