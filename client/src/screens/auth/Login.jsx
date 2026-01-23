import { Box, Button, Container, TextField, Typography } from '@mui/material';
import { useAuth } from '../../components/AuthContext';
import { useNavigate } from 'react-router';

const Login = () => {
    const navigate = useNavigate()
    const { login } = useAuth()


    const handleClick = () => {
        navigate("/register")
    }

    const handleSubmit = (e) => {

        e.preventDefault();

        const form = new FormData(e.target)

        const data = Object.fromEntries(form)

        // console.log(data)

        login(data)

    }

    return (
        <Container className="bg-white p-6 shadow rounded-2xl">
            <Box
            
            sx={{
                marginBottom: 3
            }}
            >
            <Typography  variant="h4" >Acceder</Typography>
            <Typography variant='body2'>¿Aun no tienes cuenta?
                <Button onClick={handleClick} component="text" variant='text' size='small' >Registrate</Button>
            </Typography>
            </Box>
            <form className='grid grid-cols-1 gap-3' onSubmit={handleSubmit}>

                <TextField
                    label="Usuario"
                    size='small'
                    type="text"
                    id="username"
                    name="username"
                    required
                />

                <TextField
                    label="Contraseña"
                    size='small'
                    type="password"
                    id="password"
                    name="password"
                    required
                />

                <Button type="submit" variant="contained" color="primary">
                    Iniciar Sesión
                </Button>
            </form>

            
        </Container>
    );

}

export default Login;