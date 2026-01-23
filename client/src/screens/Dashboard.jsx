import { Avatar, Button, Container, Divider, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import { useAuth } from "../components/AuthContext";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";



const Dashboard = ()=>{

    const { user,logout} = useAuth()
    const [data,setData] = useState(null);
    const navigate = useNavigate()

    const getAll = async ()=>{

        const response = await fetch("http://localhost:3000/users")

        const final = JSON.parse(await response.text());

        setData(final.data)
        
        
    }

    useEffect(()=>{

        getAll();

    },[])

    const toUser = (id)=>{
        navigate(`user/${id}`)
    }


    

    return (
        <Container className="bg-white p-6 shadow rounded-2xl" >
        
            <div className="flex flex-row justify-between items-center p-3">
                <Typography variant="body" className="font-semibold">Bienvenido, {user.name} {user.lastName}</Typography>

        <Button variant="outlined" onClick={logout} >Salir</Button>
            </div>
            

            <Divider sx={{marginBottom:2}}/>
                <TableContainer >
                    <Table size="small">
                        <TableHead>
                            <TableRow>

                                <TableCell>ID</TableCell>
                                <TableCell>Imagen</TableCell>
                                <TableCell>Usuario</TableCell>
                                <TableCell>Nombre</TableCell>
                                <TableCell>Apellido</TableCell>
                                <TableCell>Descripción</TableCell>
                                <TableCell>Correo</TableCell>

                            </TableRow>
                        </TableHead>
                        <TableBody>

                            {
                                data ? data.map((row)=>(
                                    <TableRow 
                                        className="hover:bg-blue-400/70 hover:cursor-pointer text-nowrap"
                                    key={row.id} onClick={()=>toUser(row.id)} >
                                        <TableCell>{row.id}</TableCell>
                                        <TableCell  >
                                            <Avatar sx={{marginX:"auto"}} alt="Avatar" src={`http://localhost:3000/${row.picture}`} />
                                        </TableCell>
                                        <TableCell sx={{maxWidth:110,textOverflow:"ellipsis",overflow:"hidden"}}>{row.username}</TableCell>
                                        <TableCell>{row.name}</TableCell>
                                        <TableCell>{row.lastName}</TableCell>
                                        <TableCell sx={{maxWidth:120,textOverflow:"ellipsis",overflow:"hidden"}} >{row.description}</TableCell>
                                        <TableCell sx={{maxWidth:150,textOverflow:"ellipsis",overflow:"hidden"}} >{row.email}</TableCell>
                                    </TableRow>
                                )) : (<TableRow>
                                    <TableCell>Cargando...</TableCell>
                                </TableRow>)
                            }

                        </TableBody>

                    </Table>
                </TableContainer>
            
        </Container>
    )

}

export default Dashboard;