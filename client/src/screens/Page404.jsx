import { Container, Typography } from "@mui/material";
import { Link } from "react-router";

const Page404 = () =>{

    return (<Container className="bg-white p-6 shadow rounded-2xl">
        <Typography variant="h4">
            Error 404:
        </Typography>
        <Typography variant="body1">
            No se encuentra el recurso. <Link className="text-blue-500 font-bold" to="/">Ir al Inicio</Link>
        </Typography>
    </Container>)
}

export default Page404;