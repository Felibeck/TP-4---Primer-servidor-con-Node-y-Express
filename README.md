# TP-4 - Primer servidor con Node y Express

Breve proyecto de ejemplo que arranca un servidor Express y expone endpoints para ver la hora y la fecha.

**Requisitos**
- Node.js (v14+ recomendado)
- npm

**Instalación**
Desde la raíz del proyecto:

```bash
npm install
```

**Ejecutar**

```bash
npm start
# o
node index.js
```

El servidor se inicia en `http://localhost:3000`.

**Endpoints**

- `/` : Página principal. Responde "Hello World!.".
- `/hora` : Devuelve la hora actual (formato local).
- `/fecha-completa` : Devuelve la fecha completa sin el sufijo GMT, ejemplo: "Lunes, 30 de marzo 12:34:56".

**Probar con curl**

```bash
curl -i http://localhost:3000/
curl -i http://localhost:3000/hora
curl -i http://localhost:3000/fecha-completa
curl -i http://localhost:3000/ruta-que-no-existe
```

**Notas**
- El formato de `fecha-completa` está en español y muestra: día-de-semana, día y mes y hora.
- Si queres cambiar el formato (mes abreviado, 24/12h, etc.), edita `src/time.js`.

**Contribuir / tests**
- No hay tests incluidos. Para probar, arrancar el servidor y hacer peticiones a los endpoints.

---

Archivo principal: index.js
Funciones de fecha/hora: src/time.js
