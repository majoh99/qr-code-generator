# QR Code Generator MVP

Un generador de códigos QR profesional construido con Vue 3, Vite y Tailwind CSS.

## Características

- **Generación en tiempo real**: Vista previa instantánea.
- **Personalización**: Colores de fondo y primer plano, nivel de corrección de errores (ECC).
- **Formatos**: Soporte para SVG y Canvas.
- **Descarga**: Exportación a PNG y SVG de alta calidad.
- **Validación de Contraste**: Alerta automática si los colores elegidos tienen bajo contraste.

## Estructura del Proyecto

```
src/
├── assets/          # Archivos estáticos
├── components/      # Componentes de Vue
│   └── QRGenerator.vue  # Componente principal del generador
├── App.vue          # Componente raíz con layout
├── main.js          # Punto de entrada
└── style.css        # Estilos globales y directivas de Tailwind
```

## Configuración Inicial

1.  **Instalar dependencias**:

    ```bash
    pnpm install
    ```

2.  **Iniciar servidor de desarrollo**:

    ```bash
    pnpm dev
    ```

3.  **Construir para producción**:
    ```bash
    pnpm build
    ```

## Tecnologías

- **Vue 3** (Composition API)
- **Vite** (Build tool)
- **Tailwind CSS** (Estilos)
- **qrcode.vue** (Generación de QR)
