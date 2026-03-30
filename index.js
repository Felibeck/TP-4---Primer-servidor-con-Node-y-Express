import express from "express";
import {getHoraActual, getFechaCompleta} from './src/time.js'

const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send(`Hello World!`);
})
app.get('/hora', (req, res) => {
	res.send(`Hora actual: ${getHoraActual()}`);
})
app.get('/fecha-completa', (req, res) => {
	res.send(`Fecha completa: ${getFechaCompleta()}`);
})



app.listen(port, () => { // Inicio el servidor WEB (escuchar)

console.log(`Listening on http://localhost:${port}`)
})
