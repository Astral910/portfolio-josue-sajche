# Josue Sajche — Portafolio

Portafolio personal con estilo **carbon + Square**: tipografía bold, secciones claras, cards de proyectos y deploy automático desde la rama `develop`.

## Stack

- React 19 + Vite 8
- Tailwind CSS 4
- Lucide Icons

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build          # local
npm run build:pages    # GitHub Pages (/portfolio/)
```

## Deploy

1. Crea el repo `portfolio` en [jsajche-2024380](https://github.com/jsajche-2024380)
2. Push de la rama `develop`
3. En GitHub → Settings → Pages → Source: **GitHub Actions**
4. URL: `https://jsajche-2024380.github.io/portfolio/`

## Rama develop

```bash
git checkout develop
git push -u origin develop
```

El workflow `.github/workflows/deploy.yml` publica automáticamente en cada push a `develop`.
