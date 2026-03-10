# ☀️ UV.io: Medidor UV Solar

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Expo](https://img.shields.io/badge/Expo-~54.0.0-black?logo=expo)
![React Native](https://img.shields.io/badge/React_Native-0.81.5-61DAFB?logo=react)
![License](https://img.shields.io/badge/license-Private-red)
![Platform](https://img.shields.io/badge/platform-Android%20%7C%20iOS-lightgrey)

Aplicación móvil en React Native / Expo que consulta el índice de radiación UV en tiempo real a partir de la ubicación GPS del dispositivo. Muestra la categoría de riesgo, recomendaciones de protección y un gauge visual animado, sin necesidad de cuenta ni API key.

---

## Vista previa de la aplicación

<div align="center">
  <table>
    <tr>
      <td align="center">
        <img src="assets/UV.ui.gif" alt="Demo animada de la app" width="300" /><br/>
        <sub><em>Demo · animación en tiempo real</em></sub>
      </td>
    </tr>
  </table>
</div>

<br/>

<div align="center">
  <table>
    <tr>
      <td align="center">
        <img src="assets/uv-black.jpeg" alt="Tema oscuro — UV Extremo" width="302" /><br/>
        <sub><em>Tema oscuro · UV Extremo</em></sub>
      </td>
      <td align="center">
        <img src="assets/uv-white.jpeg" alt="Tema claro — UV Moderado" width="300" /><br/>
        <sub><em>Tema claro · UV Moderado</em></sub>
      </td>
    </tr>
  </table>
</div>

---

## Descripción general

La exposición excesiva a los rayos UV es una causa directa de quemaduras solares, daño ocular y cáncer de piel. Sin embargo, la mayoría de los usuarios no saben cuál es el nivel UV real en su ubicación actual.

**Medidor UV Solar** resuelve esto en dos toques:
1. Detecta tu posición GPS.
2. Consulta [Open-Meteo](https://open-meteo.com/) (API pública, sin clave) y muestra el índice UV actual junto con la categoría de riesgo y el consejo de protección correspondiente.

No requiere registro, no almacena datos del usuario y funciona completamente offline para la UI (solo necesita red en el momento de la consulta).

---

## Características principales

- **Índice UV en tiempo real** — consulta a Open-Meteo con la ubicación actual del dispositivo
- **Gauge visual** — arco semicircular con segmentos de color por categoría (Bajo → Extremo)
- **Categorías de riesgo** — 5 niveles con color, etiqueta y consejo de protección solar
- **Tema claro / oscuro** — persistido entre sesiones con AsyncStorage
- **Sin cuelgues de red** — timeout automático de 10 s con `AbortController`
- **Validación de datos** — coordenadas y valor UV validados antes de mostrar
- **Error Boundary global** — pantalla de error amigable ante fallos de render inesperados
- **Layout estable** — la UI no se mueve al remidir; muestra el valor anterior hasta que llega el nuevo

---

## Requisitos previos

| Herramienta | Versión mínima |
|-------------|---------------|
| Node.js | >= 18 |
| npm | >= 9 |
| Expo CLI | >= 0.18 (`npx expo`) |
| Expo Go (dispositivo) | SDK 54 compatible |

Para correr en emulador nativo se necesita Android Studio o Xcode, pero **Expo Go es suficiente para desarrollo**.

---

## Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/medidor-rayos-uv.git
cd medidor-rayos-uv

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npx expo start
```

Luego:
- **Dispositivo físico** → escanear el QR con la app Expo Go
- **Emulador Android** → presionar `a` en la terminal
- **Simulador iOS** → presionar `i` en la terminal

---

## Variables de entorno

Este proyecto **no requiere variables de entorno** — utiliza la API pública de Open-Meteo que no necesita autenticación.

Si en el futuro se integra una API privada, crear un archivo `.env` en la raíz (ya está en `.gitignore`):

```env
# .env.example
EXPO_PUBLIC_API_KEY=tu_clave_aqui
EXPO_PUBLIC_API_BASE_URL=https://api.ejemplo.com
```

> Expo requiere el prefijo `EXPO_PUBLIC_` para exponer variables al bundle del cliente. Nunca incluir claves privadas sin ese prefijo.

---

## Uso

### Desarrollo

```bash
npx expo start          # Inicia Metro bundler + QR
npx expo start --android  # Abre directamente en emulador Android
npx expo start --ios      # Abre directamente en simulador iOS
```

### Build de producción (EAS)

```bash
npm install -g eas-cli
eas build --platform android
eas build --platform ios
```

> Requiere cuenta en [expo.dev](https://expo.dev) y configurar `eas.json`. Actualizar `bundleIdentifier` e `package` en `app.json` antes de cualquier build de distribución.

---

## Estructura del proyecto

```
medidor-rayos-uv/
├── App.js                      # Entrada principal, ErrorBoundary + ThemeProvider
├── app.json                    # Configuración Expo (nombre, permisos, íconos)
├── package.json
│
├── assets/                     # Íconos y splash screen
│
└── src/
    ├── components/
    │   ├── Gauge/              # Gauge SVG (Track, Segments, Indicator, Readout)
    │   ├── BackgroundOrbs.js   # Decoración de fondo animada
    │   ├── ErrorBoundary.js    # Captura errores de render
    │   ├── ErrorCard.js        # Tarjeta de error de API/red
    │   ├── Header.js           # Barra superior + toggle de tema
    │   ├── LoadingView.js      # Spinner de carga inicial
    │   ├── LocationInfo.js     # Coordenadas y hora de última medición
    │   ├── MeasureButton.js    # Botón principal de medición
    │   ├── NoUvMessage.js      # Aviso cuando UV = 0
    │   ├── UvAdviceCard.js     # Consejo de protección por categoría
    │   ├── UvHero.js           # Número UV grande + icono solar SVG
    │   └── UvScaleList.js      # Referencia visual de la escala completa
    │
    ├── constants/
    │   ├── colors.js           # Tokens de color (UV, neutral, dark, light)
    │   ├── gaugeConfig.js      # Dimensiones y breakpoints del gauge
    │   ├── strings.js          # Todos los textos de la UI centralizados
    │   ├── themes.js           # Exporta DARK_THEME y LIGHT_THEME
    │   └── uvScale.js          # Definición de las 5 categorías UV
    │
    ├── context/
    │   └── ThemeContext.js     # Contexto de tema con persistencia AsyncStorage
    │
    ├── hooks/
    │   └── useUvMeasurement.js # Estado de medición (UV, loading, error, coords)
    │
    ├── screens/
    │   ├── UvMeterScreen.js    # Pantalla principal
    │   └── uvMeterStyles.js    # Estilos de la pantalla
    │
    ├── services/
    │   ├── locationService.js  # Permiso + obtención de coordenadas GPS
    │   └── uvApiService.js     # Fetch a Open-Meteo con timeout y validación
    │
    └── utils/
        ├── svgHelpers.js       # Funciones geométricas para el gauge SVG
        └── uvHelpers.js        # getCategory(), getUvDisplayValues()
```

---

## API utilizada

**[Open-Meteo](https://open-meteo.com/)** — API meteorológica open-source.

- Gratuita, sin registro ni API key
- Endpoint: `GET https://api.open-meteo.com/v1/forecast?latitude=...&longitude=...&current=uv_index`
- Licencia de datos: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

---

## Contribución

1. Hacer fork del repositorio
2. Crear una rama descriptiva: `git checkout -b feat/nombre-feature`
3. Commitear siguiendo [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `refactor:`, etc.
4. Abrir un Pull Request con descripción del cambio y capturas si aplica
5. El PR debe pasar sin errores de lint antes de ser revisado

> Los textos de la UI deben agregarse en `src/constants/strings.js`, no hardcodeados en los componentes.

---

## Licencia

Proyecto privado — todos los derechos reservados © 2026 ivaoniria.

No se permite la redistribución ni el uso comercial sin autorización expresa del autor.
