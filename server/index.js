const express = require('express')
const cors = require('cors')
const path = require('path');
const fs = require('fs')
const bodyParser = require("body-parser");
const sqlite3 = require('sqlite3').verbose();
const multer = require('multer');


const app = express()
const port = 3000
const db = new sqlite3.Database('users.db');


//aqui se define la carpeta donde se suben las fotos y como nombrar a los archivos
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/')
    },
    filename: (req, file, cb) => {

        const uniqueSuffix = 'avatar_' + Date.now();
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });


db.run(`CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE,
  picture TEXT,
  name TEXT,
  lastName TEXT,
  description TEXT,
  email TEXT UNIQUE,
  password TEXT
)`);

app.use(cors())


app.use('/uploads', express.static('uploads'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


app.get("/user/:id", (req, res) => {

    const { id } = req.params;

    //console.log(id)

    const msgResponse = {
        text: "",
        redirect: "",
        data: null
    }

    db.get(`SELECT name,lastName,username,description,id,picture,email FROM users WHERE id = ${id}`,
        (err, row) => {


            if (err) {
                console.log(err)
                msgResponse.text = err
                return res.send(JSON.stringify(msgResponse));
            }

            if (row) {
                msgResponse.text = "Hecho"
                msgResponse.data = row
                return res.send(JSON.stringify(msgResponse));
            }
            else {
                msgResponse.text = "Nada"
                return res.send(JSON.stringify(msgResponse));
            }

        }
    )

})

app.get("/users", (req, res) => {

    const msgResponse = {
        text: "",
        redirect: "",
        data: null
    }

    db.all(`SELECT name,lastName,username,description,id,picture,email FROM users`,
        (err, row) => {


            if (err) {
                console.log(err)
                msgResponse.text = err
                return res.send(JSON.stringify(msgResponse));
            }

            if (row) {
                msgResponse.text = "Hecho"
                msgResponse.data = row
                return res.send(JSON.stringify(msgResponse));
            }
            else {
                msgResponse.text = "Nada"
                return res.send(JSON.stringify(msgResponse));
            }

        }
    )

})


app.post("/login", (req, res) => {

    const msgResponse = {
        text: "",
        redirect: "",
        data: null
    }

    const { username, password } = req.body;

    db.get(`SELECT name,lastName,username,description,password FROM users WHERE username = '${username}'`,
        (err, row) => {

            bycry
            if (err) {
                return res.send(JSON.stringify(msgResponse));
            }

            if (row) {
                
                if (row.password === password) {
                    msgResponse.data = { 
                        name: row.name,
                        lastName: row.lastName,
                        username: row.username,
                        description: row.description
                     }
                }

                return res.send(JSON.stringify(msgResponse));
            }
            else {
                return res.send(JSON.stringify(msgResponse));
            }

        }
    )

})

app.post('/register', upload.single('file'), (req, res) => {

    const msgResponse = {
        text: "",
        redirect: ""
    }


    // console.log(req.body)
    console.log(req.file)

    const { username, name, lastName, description, email, password } = req.body;

    const file = req.file ? req.file.path : null;

    //console.log('Datos:', { username, file, name, lastName, description, email, password });

    db.run(`INSERT INTO users (username, picture, name, lastName, description, email, password) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [username, file, name, lastName, description, email, password],

        (err) => {
            if (err) {
                if (req.file) {
                    fs.unlink(req.file.path, (unlinkErr) => {
                        if (unlinkErr) console.error("Error al borrar archivo:", unlinkErr);
                        else console.log("Archivo eliminado debido a error en registro");
                    });
                }
                console.error('Error al registrar usuario:', err);
                msgResponse.text = "Error al registrar usuario, ya existe el correo o nombre de usuario."
                return res.send(msgResponse);
            }
            console.log('User registered successfully');
            msgResponse.text = "Usuario registrado con exito"
            msgResponse.redirect = "/login"
            return res.send(msgResponse);
        });





})

app.listen(port, () => {
    console.log(`Puerto: ${port}`)
})