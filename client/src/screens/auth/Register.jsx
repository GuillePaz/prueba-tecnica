import { Box, Button, Container, Divider, TextField, Typography } from "@mui/material";
import { styled } from '@mui/material/styles';
import { useState } from "react";
import { useAuth } from "../../components/AuthContext";
import { useNavigate } from "react-router";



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

    const submitHandle = (e) => {



        e.preventDefault();

        if (password != cPassword) {
            alert("Las contraseñas deben ser iguales");
            return;
        }

        const formData = new FormData();
        formData.append('file', file);
        formData.append('name', name);
        formData.append('lastName', lastName);
        formData.append('email', email);
        formData.append('description', description);
        formData.append('username', username);
        formData.append('password', password);

        register(formData)

    }

    console.log(file)

    return (
        <Container className="bg-white p-6 shadow rounded-2xl "  >

            <Box

                sx={{
                    marginBottom: 3
                }}
            >
                <Typography variant="h4" >Registrarse</Typography>
                <Typography variant='body2'>¿Ya tienes cuenta?
                    <Button onClick={handleClick} variant='text' size='small' >Iniciar Sesion</Button>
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
                    Subir Foto de Perfil

                    <Typography variant="caption" className="text-gray-500 font-semibold">{file && file.name}</Typography>
                    <FileUpload type="file" accept="image/*" required

                        onChange={(e) => { setFile(e.target.files[0]) }} />

                </Button>
                <TextField
                    value={name}
                    onInput={(e) => { setName(e.target.value) }}
                    label="Nombre"
                    size='small'
                    type="text"
                    id="name"
                    name="name"
                    required
                />
                <TextField
                    value={lastName}
                    onInput={(e) => { setLastName(e.target.value) }}
                    label="Apellido"
                    size='small'
                    type="text"
                    id="lastName"
                    name="lastName"
                    required
                />

                <TextField
                    className="col-span-2"
                    value={email}
                    onInput={(e) => { setEmail(e.target.value) }}
                    label="Correo"
                    size='small'
                    type="email"
                    id="email"
                    name="email"
                    required
                />

                <TextField
                    className="col-span-2"

                    value={description}
                    onInput={(e) => { setDescription(e.target.value) }}
                    label="Descripción"
                    size='small'
                    type="text"
                    id="description"
                    name="description"

                />

                <Divider className="col-span-2" />

                <TextField
                    className="col-span-2"
                    value={username}
                    onInput={(e) => { setUsername(e.target.value) }}
                    label="Usuario"
                    size='small'
                    type="text"
                    id="username"
                    name="username"
                    required
                />
                <TextField
                    value={password}
                    onInput={(e) => { setPassword(e.target.value) }}
                    label="Contraseña"
                    size='small'
                    type="password"
                    id="password"
                    name="password"
                    required
                />
                <TextField
                    value={cPassword}
                    onInput={(e) => { setCPassword(e.target.value) }}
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