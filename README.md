# Fogoncito — Etapa 3 (CSS)

Este repositorio contiene la Etapa 3 del proyecto de la materia Programación IV. El objetivo de esta etapa es aplicar estilos CSS al prototipo de alta fidelidad de la hamburguesería artesanal **Fogoncito**, logrando un diseño responsive y accesible.

## Tecnologías y conceptos aplicados

*   **Variables CSS (`:root`):** Se centralizó la paleta de colores (fondo oscuro, naranja fuego, amarillo) y las tipografías (Oswald e Inter) para mantener la consistencia visual.
*   **Flexbox y Grid:** Usados para el layout general. Flexbox para el `header`, la navegación y el carrito flotante; Grid para la grilla de productos (mobile-first).
*   **Diseño Responsive:** Enfoque *mobile-first*. Se usaron `@media queries` para adaptar la disposición de las tarjetas (de 1 columna en móvil a 3 columnas en escritorio) y adaptar el menú.
*   **Accesibilidad:** 
    *   Se utilizó el selector `nav a[aria-current="page"]` para resaltar visualmente en qué pantalla está el usuario.
    *   Foco visible (`:focus-visible`) con borde naranja en todos los enlaces, botones y campos de formulario para facilitar la navegación por teclado.
    *   Buen contraste de colores (texto blanco/amarillo sobre fondo oscuro).
*   **Preparación para Etapa 4:** Se dejaron preparadas las clases `.mensaje-error` y `.mensaje-exito` (ocultas por defecto) para ser utilizadas con JavaScript.

## Capturas de pantalla

A continuación se muestran las capturas de la aplicación en escritorio y en móvil.

### Vista Escritorio

**Pantalla de Inicio**
![Captura de Index en escritorio](capturas/desktop-index.png)

**Pantalla de Menú**
![Captura de Menú en escritorio](capturas/desktop-menu.png)

### Vista Móvil

**Pantalla de Inicio**
![Captura de Index en móvil](capturas/mobile-index.png)

**Pantalla de Menú**
![Captura de Menú en móvil](capturas/mobile-menu.png)

## Cómo ejecutar el proyecto

1. Clonar el repositorio.
2. Abrir el archivo `index.html` en el navegador (o usar la extensión Live Server en VS Code).
## 📸 Capturas de funcionalidad (Etapa 4)

**Validación de formulario**
![Error de validación](capturas/error-validacion.png)

**Alta de producto exitosa**
![Alta exitosa](capturas/mensaje-exito.png)

**Búsqueda y filtrado**
![Búsqueda filtrada](capturas/filtro.png)
