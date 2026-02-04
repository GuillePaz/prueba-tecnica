import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
    const navigate = useNavigate();

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)



    useEffect(() => {
        const session = localStorage.getItem("session")

        //asignar datos desde el localstorage en la primera carga 
        if (session) setUser(JSON.parse(session));
        setLoading(false)
    }, [])



    //funcion para iniciar sesion
    const login = async (data) => {


        const response = await fetch("http://localhost:3000/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })

        const msg = JSON.parse(await response.text());
        const redirect = msg.redirect
        if (msg.data) {

            setUser(msg.data)

            localStorage.setItem("session", JSON.stringify(msg.data))
            if (redirect !== "") {
                console.log("redirigiendo")
                navigate(redirect)
            }
        }



    }

    //funcion para registrarse
    const register = async (data) => {


    
        const response = await fetch("http://localhost:3000/register",
            {
                method: 'POST',

                body: data
            }
        )
        const msg = JSON.parse(await response.text())
        const redirect = msg.redirect

        
       await toast(msg.text, {
        
       })

        if (redirect !== "") {

            navigate(redirect)
        }
    }

    //funcion para salir de la sesion
    const logout = () => {
        setUser(null)
        localStorage.removeItem("session")
    }

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

//para acceder mas facil a las funciones
const useAuth = () => {

    return useContext(AuthContext);

};

export { AuthProvider, useAuth };