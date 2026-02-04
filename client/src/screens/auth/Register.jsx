import { Avatar, Box, Button, Container, Divider, TextField, Typography } from "@mui/material";
import { styled } from '@mui/material/styles';
import { useState } from "react";
import { useAuth } from "../../components/AuthContext";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";


/**
 * 
 * creo un componente personalizado para el input de imagenes (Basado en el Material UI - solo copie y pegue)
 * 
 */
const FileUpload = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    width: 1,
    whiteSpace: 'nowrap',
});

const Register = () => {


    const navigate = useNavigate()

    const { register } = useAuth()


    const [inputs, setInputs] = useState({
        file: "",
        name: "",
        lastName: "",
        email: "",
        description: "",
        username: "",
        password: "",
        cPassword: ""
    })

    const [file, setFile] = useState('')
    const [name, setName] = useState('')
    const [lastName, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [description, setDescription] = useState('')
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [cPassword, setCPassword] = useState('')

    const handleClick = () => {
        navigate("/login")
    }

    const submitHandle = (e) => { //para el envio de datos



        e.preventDefault();

        if (inputs.password != inputs.cPassword) {  //verifico que no sean iguales para mandar un toast
            toast("Las contraseñas deben ser iguales")
            return;
        }

        const formData = new FormData();     

        Object.entries(inputs).forEach(([key, value]) => {  //añado los valores de inputs para enviarlos mas adelante
            formData.append(key, value);
        });


         register(formData) //envio los datos

    }



    return (
        <Container className="bg-white p-6 shadow rounded-2xl "  >

            <Box

                sx={{
                    marginBottom: 3
                }}
            >
                <Typography variant="h4" >Registrarse</Typography>
                <Typography variant='body2'>¿Ya tienes cuenta?
                    <Button onClick={handleClick} size='small' >Iniciar Sesion</Button>
                </Typography>
            </Box>
            <form className='grid grid-cols-2 gap-3' onSubmit={submitHandle}>
                <Button
                    className="col-span-2 flex flex-col text-nowrap overflow-hidden text-ellipsis"
                    component="label"
                    role={undefined}
                    tabIndex={-1}
                    sx={{ maxWidth: "100%" }}
                >

                    {<Avatar sx={{ width: 80, height: 80 }} alt="IMAGEN" src={inputs.file ? URL.createObjectURL(inputs.file) : "?"} />}


                    Subir Foto de Perfil

                    <Typography variant="caption" className="text-gray-500 font-semibold">{inputs.file ? inputs.file.name : "Elige un archivo compatible (PNG, JPG, BMP, etc...)"}</Typography>
                    <FileUpload type="file" accept="image/*" required

                        onChange={(e) => {
                            setInputs(prev => ({ ...prev, file: e.target.files[0] }))


                        }} />


                </Button>
                <TextField
                    value={inputs.name}
                    onInput={(e) => { setInputs(prev => ({ ...prev, name: e.target.value })) }}
                    label="Nombre"
                    size='small'
                    type="text"
                    id="name"
                    name="name"
                    required
                />
                <TextField
                    value={inputs.lastName}
                    onInput={(e) => { setInputs(prev => ({ ...prev, lastName: e.target.value })) }}
                    label="Apellido"
                    size='small'
                    type="text"
                    id="lastName"
                    name="lastName"
                    required
                />

                <TextField
                    className="col-span-2"
                    value={inputs.email}
                    onInput={(e) => { setInputs(prev => ({ ...prev, email: e.target.value })) }}
                    label="Correo"
                    size='small'
                    type="email"
                    id="email"
                    name="email"
                    required
                />

                <TextField
                    className="col-span-2"

                    value={inputs.description}
                    onInput={(e) => { setInputs(prev => ({ ...prev, description: e.target.value })) }}
                    label="Descripción"
                    size='small'
                    type="text"
                    id="description"
                    name="description"

                />

                <Divider className="col-span-2" />

                <TextField
                    className="col-span-2"
                    value={inputs.username}
                    onInput={(e) => { setInputs(prev => ({ ...prev, username: e.target.value })) }}
                    label="Usuario"
                    size='small'
                    type="text"
                    id="username"
                    name="username"
                    required
                />
                <TextField
                    value={inputs.password}
                    onInput={(e) => { setInputs(prev => ({ ...prev, password: e.target.value })) }}
                    label="Contraseña"
                    size='small'
                    type="password"
                    id="password"
                    name="password"
                    required
                />
                <TextField
                    value={inputs.cPassword}
                    onInput={(e) => { setInputs(prev => ({ ...prev, cPassword: e.target.value })) }}
                    label="Confirmar Contraseña"
                    size='small'
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    required
                />

                <Button className="col-span-2
                " type="submit" variant="contained" color="primary">
                    Registrarse
                </Button>
            </form>
        </Container>
    )
}

export default Register;