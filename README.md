# Portfolio — Roberto

Portfolio personal hecho con **HTML, CSS y JavaScript** (sin frameworks ni build), listo para publicarse en **GitHub Pages**.

## Estructura

```
.
├── index.html          # Estructura de la página
├── css/styles.css      # Estilos (variables de color al principio)
├── js/data.js          # ← TU CONTENIDO: perfil, proyectos y stack
├── js/main.js          # Lógica: pinta los datos, filtros, animaciones
├── assets/
│   ├── favicon.svg
│   └── img/mi-foto.png
└── .nojekyll           # Evita que GitHub Pages procese el sitio con Jekyll
```

## Personalizar

- **Contenido**: edita `js/data.js` (nombre, bio, proyectos, tecnologías, redes).
- **Colores y fuentes**: cambia las variables de `:root` al inicio de `css/styles.css`.
- **Foto**: sustituye `assets/img/mi-foto.png`.

## Ver en local

Abre `index.html` en el navegador, o lanza un servidor:

```bash
npx serve .
# o
python -m http.server 8000
```

## Publicar en GitHub Pages

1. Sube estos archivos a la rama `main` del repositorio.
2. En GitHub: **Settings → Pages → Build and deployment**.
3. Source: **Deploy from a branch** · Branch: **main** · Carpeta: **/ (root)** → Save.
4. En un par de minutos estará en `https://samarober.github.io/my-portfolio/`.

> Truco: si llamas al repositorio `samarober.github.io`, la web quedará en `https://samarober.github.io/` directamente.
