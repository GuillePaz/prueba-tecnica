import { Route, Routes } from "react-router"
import ProtectedRoutes from "./components/ProtectedRoutes"
import Login from "./screens/auth/Login"
import Register from "./screens/auth/Register"
import { useAuth } from "./components/AuthContext"
import Dashboard from "./screens/Dashboard"
import SingleUser from "./screens/SingleUser"
import { Toaster } from 'react-hot-toast';
import Page404 from "./screens/Page404"

function App() {
  
const { user,loading } = useAuth();

  if(loading) return (<div>Cargando..</div>)
   // aqui quise separar
  return (
    <>
    <Toaster  />

    <Routes>
      {/* Rutas de la aplicación */}
     <Route element={<ProtectedRoutes canAccess={user!==null} redirectPath="/login" />}>
       <Route path="/" element={<Dashboard />} />
       <Route path="/user/:id" element={<SingleUser />} />
     </Route>


     {/* Rutas de autenticación */}
     <Route element={<ProtectedRoutes canAccess={user===null} redirectPath="/" />}>
       <Route path="/login" element={<Login />} />
       <Route path="/register" element={<Register />} />
       
     </Route>

     {/* Para las rutas que no existen */}
     <Route path="/*" element={<Page404 />} />
      
    </Routes>
    </>
      
    
  )

}

export default App