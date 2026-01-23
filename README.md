# Prueba técnica

Este repositorio se divide en dos carpetas:

## Client
Este es el **Front-End** de la aplicación y esta hecho con:
* **Vite**
* **React**
* **React Router**
* **Tailwindcss**
* **MUI (Material UI)**

Ejecución: `npm run dev`

Los datos que se mostraran en el Inicio de la pantalla (cuando el usuario haya iniciado sesión) son los siguientes:

* ID 
* Imagen 
* Usuario 
* Nombre 
* Apellido 
* Descripcion 
* Correo 

### Funcionamiento
#### Inicio de Sesión y Registro
La pantalla inicial es la de Iniciar sesión (/login) desde ahi se accede con las credenciales simples o con el boton de **Registrar** para ir a la pantalla de Registro (/register). 

Una vez el usuario se registre sera redireccionado de inmediato a la pantalla de Iniciar sesión. El registro es simple, no hay reglas para las contraseñas del minimo y máximo de caracteres, aun así, al comunicarse con el **Back-End** se comprueba la existencia de un **Nombre de usuario** o **Correo** ya existente en la base de datos.

El registro solicita los siguientes datos:

* Imagen 
* Usuario 
* Nombre 
* Apellido 
* Descripcion 
* Correo
* Contraseña
* Confirmar Contraseña

#### Usuario
Cada usuario registrado que se almacena en la base de datos, tambien puede ser mostrado al detalle en una pantalla individual que se accede pulsando en cualquier usuario que aparece en la lista de la pantalla inicial.


## Server
Maneja toda la logica que gestiona los inicios de sesión, registro y datos que se van a mostrar en cada pantalla. Este es el Back-end y esta hecho con:

* **Node.js**
* **Express**
* **Nodemon** *(Dev)*
* **cors** *(permitir el acceso de cualquier sitio al servidor)*
* **multer** *(gestionar la subida de archivos)*
* **sqlite** y **sqlite3** *(base de datos)*

Ejecución: `npm run dev`

Debido a que se trata de una muestra simple, no se encripto ningun dato de la base de datos, aun asi, ningun dato sensible se envia al **Client**.

### Endpoints

Todas las peticiones se hacen por **http://localhost**

| Objetivo | URL | Metodo |
|----------|-----|--------|
| Inicio de sesión | `/login` | POST |
| Registro | `/register` | POST |
| Obtener todos los usuarios | `/users` | GET |
| Obtener un usuario en especifico por ID | `/user/:id` | GET |
