JuegoLentes - React + Electron (Portable build helper)
=====================================================

Contenido del ZIP
- package.json
- public/
  - index.html
  - electron-main.js
- src/
  - index.js
  - App.jsx
- assets/ (imágenes usadas por el juego)
- .github/workflows/windows-build.yml  (workflow que genera el .exe en GitHub Actions)
- README.txt (este archivo)

IMPORTANTE: Este ZIP contiene todo el código fuente listo para construir un ejecutable portable (.exe) para Windows.
Este entorno no puede generar el .exe aquí, pero tienes dos opciones para obtener el ejecutable:

A) Construir localmente (requiere instalar Node.js y npm)
-------------------------------------------------------
1. Instala Node.js LTS (incluye npm).
2. Abre una terminal en la carpeta del proyecto.
3. Ejecuta:
   npm install
   npm run dist

- El script `npm run dist` usa electron-builder y generará un archivo portable .exe en la carpeta "dist".
- Resultado: `dist/JuegoLentes-<version>-portable.exe`

B) Construir automáticamente usando GitHub Actions (sin Node en tu PC)
----------------------------------------------------------------------
1. Crea un nuevo repositorio en GitHub.
2. Sube el contenido de este ZIP al repo (push).
3. Abre GitHub -> Actions y permite que el workflow se ejecute, o espera que el push lo active.
4. Cuando termine la ejecución, encontrarás el artefacto (el .exe) en la pestaña de Actions > Run > Artifacts -> descargar.

Notas
-----
- Las imágenes están en la carpeta assets/ y en el código se usan rutas relativas.
- Si querés modificar textos, consignas o imágenes, editá src/App.jsx.
- Si necesitás que yo genere el ZIP con tus imágenes personalizadas (si me las das aquí), puedo incorporarlas.

