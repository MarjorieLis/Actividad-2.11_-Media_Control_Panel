# 🎛️ Media Control Panel - Angular Signals

Panel de control multimedia reactivo implementado con la nueva arquitectura de Signals de Angular 21. Un ejemplo práctico de cómo construir componentes eficientes sin depender de Zone.js ni RxJS.

![Angular](https://img.shields.io/badge/Angular-21.1.0-DD0031?logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-007ACC?logo=typescript)
![License](https://img.shields.io/badge/License-MIT-blue.svg)

## 📋 Descripción

Este proyecto implementa un panel de control multimedia simulado utilizando exclusivamente la API de Signals de Angular. Demuestra cómo construir componentes reactivos con:

- **Writable Signals**: Para el estado base (volumen, reproducción, tiempo)
- **Computed Signals**: Para estados derivados (formato de tiempo, iconos de volumen)
- **Effects**: Para sincronización con el mundo exterior (localStorage, setInterval)

El proyecto cumple con los requisitos de la actividad académica: Diseño e implementación de un panel de control multimedia reactivo.

## 🚀 Tecnologías Utilizadas

- **Angular 21.1.0** - Framework frontend
- **TypeScript 5.9.2** - Lenguaje de programación
- **Signals API** - Nueva arquitectura reactiva de Angular
- **Standalone Components** - Sin módulos NgModules

## 📦 Requisitos Previos

- Node.js 18+ instalado
- npm o yarn instalado
- Angular CLI 17+ instalado (opcional)

## 🛠️ Instalación y Ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/MarjorieLis/Actividad-2.11_-Media_Control_Panel.git
cd media-control-panel
```

### Instalar dependencias
npm install

### Ejecutar en modo desarrollo
npm start

### Construir para producción
Construir para producción

### Características Principales
## Writable Signals (Fuente de la Verdad)
- volumen: Signal numérico (0-100) para controlar el nivel de volumen
- reproduciendo: Signal booleano para el estado de reproducción
- tiempoActual: Signal numérico para el tiempo transcurrido en segundos
## Computed Signals (Estado Derivado)
- displayTime: Transforma segundos a formato MM:SS (ej: "02:35")
- volumenIcon: Determina dinámicamente el icono según el nivel de volumen:
  - (mute) - Volumen 0%
  - (bajo) - Volumen < 30%
  - (medio) - Volumen 30-69%
  - (alto) - Volumen ≥ 70%
## Effects (Efectos Secundarios)
1. Persistencia de volumen: Guarda automáticamente el volumen en localStorage cada vez que cambia
2. Motor de tiempo: Inicia/detiene un setInterval cuando cambia el estado de reproducción
## Lógica de Mute Inteligente
- Mute: Guarda el volumen actual y lo restaura al desmutear
- Desmutear: Restaura exactamente el volumen anterior
- Ajuste manual: Si ajustas volumen > 0 mientras está muteado, se desactiva automáticamente

### Explicación Técnica
# ¿Por qué usar Signals en lugar de variables tradicionales?
- Ventaja principal: La reactividad fina y eficiente. Con Signals, Angular solo actualiza los componentes cuando los valores específicos que usan cambian, eliminando la necesidad de Zone.js y la detección de cambios tradicional.