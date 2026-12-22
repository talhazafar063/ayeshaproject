# MarketPlay

MarketPlay is a marketing learning platform concept built around interactive
games and practical challenges. It currently includes a responsive homepage
and a freehand drawing page; game previews are not playable yet.

## Getting started

```sh
npm install
npm run dev
```

Use `npm run build` to create a production build and `npm run lint` to check the
source files.

Open `/draw` to try the freehand drawing canvas. Hold and drag the left mouse
button to draw; completed actions are saved in the browser's local storage.
Use Undo/Redo to move through saved actions. The toolbar also includes an
eraser, clear, brush size, a ten-color palette with a custom color picker,
lines, rectangles, circles, and ellipses.

## Project structure

```text
src/
  components/  Shared interface components
  pages/       Route-level pages
  App.jsx      Application routes
  main.jsx     React entry point
  index.css    Tailwind CSS and global styles
```

The project uses React, Vite, React Router, Tailwind CSS, and Lucide React.

The separate Pygame drawing application is in [pygame_app/](./pygame_app/);
see its [README](./pygame_app/README.md) for setup and run instructions.
