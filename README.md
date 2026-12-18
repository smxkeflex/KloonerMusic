# KloonerMusic

Web de Klooner: compositor de música digital para cine, videojuegos e instrumentales, y técnico de sonido.

Es una web estática (HTML, CSS y JS, sin build), así que se puede alojar gratis en GitHub Pages, Netlify o Cloudflare Pages.

## Estructura

- `index.html`: textos y secciones (Sobre mí, Qué hago, Escucha, Contacto).
- `js/config.js`: email, teléfono, redes sociales y reproductores (Spotify, YouTube, SoundCloud). Un valor vacío oculta esa parte.
- `css/styles.css`: diseño.
- `.github/workflows/pages.yml`: publica la web en GitHub Pages con cada push a `main`.

## Ver en local

```bash
python3 -m http.server 8000
```

Y abrir http://localhost:8000
