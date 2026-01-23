import { Route, Routes } from "react-router"
import ProtectedRoutes from "./components/ProtectedRoutes"
import Login from "./screens/auth/Login"
import Register from "./screens/auth/Register"
import { useAuth } from "./components/AuthContext"
import Dashboard from "./screens/Dashboard"
import SingleUser from "./screens/SingleUser"


function App() {
  

  return (
    
      <Routing />
    
  )

}

export default App


function Routing() {

const { user,loading } = useAuth();

  if(loading) return (<div>Cargando..</div>)


  return (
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

     
     <Route path="/*" element={<div>404 Not Found</div>} />
      
    </Routes>
  )
}

