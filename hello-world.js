import saludar from "./saludar.js";
import path from 'path';
import fs from 'fs';
import http from 'http';

console.log("Mi primer programa en node");

saludar();

const ruta = path.join("1", "2", "3");
console.log(ruta);

const mi_servidor = http.createServer((req, res) => {
    console.log("alguien hizo una petición");
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.write("<h1>Mi pagina web</h1>");
    res.end();
});

mi_servidor.listen(3000, () => {
    console.log("Servidor escuchando en el puerto 3000");
});