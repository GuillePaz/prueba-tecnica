import { Button, Card, CardActions, CardContent, CardMedia, Container, Divider, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

const SingleUser = () => {

    const [data, setData] = useState(null) //Aqui almaceno la respuesta de la peticion del usuario

    const navigate = useNavigate() //Usado para navegar y redireccionar segun el caso

    let { id } = useParams() //Los parametros que

    const handleClick = () => { //Funcion de click para regresar al inicio de la aplicacion
        navigate("/")
    }

    const getOne = async () => { //Funcion para obtener los datos de un usuario

        const response = await fetch(`http://localhost:3000/user/${id}`) //Pericion de usuario

        const final = JSON.parse(await response.text()); //conversion de respuesta a json

        if (!final.data) { //si no existe el usuario redirecciona remplazando el historial a la pagina de error 404
            navigate("/404", { replace: true })
        }
        setData(final.data) //Guarda los datos de la respuesta en la variable de estado
        //console.log(final.data)

    }

    useEffect(() => {

        getOne(); //Llamar a la funcion

    }, []) //Se ejecuta una sola vez el useEffect


    return (
        <div>
            {data && <Card
                sx={{ maxWidth: 350, width: 350 }}
            >

                {



                    data.picture ?

                        <CardMedia
                            component="img"
                            alt="avatar"
                            sx={{ maxHeight: 300, height: 300, width: "100%", backgroundPosition: "center", backgroundSize: "cover" }}
                            image={`http://localhost:3000/${data.picture}`} />

                        :

                        <Container className="bg-amber-200"
                            sx={{
                                maxHeight: 300,
                                height: 300,
                                width: "100%",
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center"
                            }} >

                            No hay imagen que mostrar

                        </Container>
                }
                <CardContent>

                    <Typography variant="h5" component="div">
                        {data.name} {data.lastName}
                    </Typography>

                    <Typography variant="body2" component="div">{data.username} | {data.email}</Typography>

                    <Divider sx={{ marginTop: 1, marginBottom: 2 }} />

                    <Typography variant="body1" >{data.description} </Typography>

                </CardContent>

                <CardActions>
                    <Button variant="contained" onClick={handleClick}>Volver</Button>
                </CardActions>
                
            </Card>}
        </div>
    )

}

export default SingleUser;