import { Button, Card, CardActions, CardContent, CardMedia, Container, Divider, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

const SingleUser = () => {

    const [data, setData] = useState(null)
    const navigate = useNavigate()
    let { id } = useParams()

    const handleClick = ()=>{
        navigate("/")
    }

    const getOne = async () => {

        const response = await fetch(`http://localhost:3000/user/${id}`)

        const final = JSON.parse(await response.text());

        setData(final.data)
        console.log(final.data)

    }

    useEffect(() => {

        getOne();

    }, [])


    return (
        <div>
            {data && <Card
                sx={{ maxWidth: 350, width: 350 }}
            >

                {data.picture ? <CardMedia
                    component="img"
                    alt="avatar"
                    sx={{ maxHeight: 300, height: 300, width: "100%", backgroundPosition: "center", backgroundSize: "cover" }}
                    image={`http://localhost:3000/${data.picture}`} /> : <Container className="bg-amber-200"
                        sx={{
                            maxHeight: 300,
                            height: 300,
                            width: "100%",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center"
                        }} >
                    No hay imagen que mostrar
                </Container>}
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