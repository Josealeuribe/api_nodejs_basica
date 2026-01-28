import express from 'express';
import fs from 'fs';
import { parse } from 'path';
import bodyoarser from 'body-parser';

const app = express();
app.use(bodyoarser.json());

const readData = () => {
    try {
        const data = fs.readFileSync("./db.json");
        return (JSON.parse(data));
    } 
    catch (error) {
        console.error("Error al leer el archivo:", error);
    }

};

const writeData = (data) => {
    try {
        fs.writeFileSync("./db.json", JSON.stringify(data));
    } catch (error) {
        console.error("Error al escribir en el archivo:", error);
    }
}

app.listen(3000, () => {
    console.log("El servidor está corriendo en el puerto 3000");
});

app.get("/", (req, res) => {
    res.send("Bienvenidos a mi API con Express y ES Modules");
});

app.get("/books", (req, res) => {
    const data = readData();
    res.json(data.books);
});

app.get("/books/:id", (req, res) => {
    const data = readData();
    const id = parseInt(req.params.id);
    const book = data.books.find((book) => book.id === id);
    res.json(book);
});

app.post("/books", express.json(), (req, res) => {
    const data = readData();
    const body = req.body;
    const newBook = {
        id: data.books.length + 1,
        ... body,
    };
    data.books.push(newBook);
    writeData(data);
    res.json(newBook); 
});

app.put("/books/:id", (req, res)=> {
    const data = readData();
    const body = req.body;
    const id = parseInt(req.params.id);
    const bookIndex = data.books.findIndex((book) => book.id === id);
    data.books[bookIndex] = { ...data.books[bookIndex], ...body };
    writeData(data);
    res.json({ message: "Libro actualizado correctamente" });

})

app.delete("/books/:id", (req, res) => {
    const data = readData();
    const id = parseInt(req.params.id);
    const bookIndex = data.books.findIndex((book) => book.id === id);
    // Eliminar el libro del array
    data.books.splice(bookIndex, 1);
    writeData(data);
    res.json({ message: "Libro eliminado correctamente" });
    
})