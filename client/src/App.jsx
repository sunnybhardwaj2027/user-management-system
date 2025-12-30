import { BrowserRouter, Routes, Route } from "react-router-dom"

import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import EditUser from "./pages/EditUser"
import CreateUser from "./pages/CreateUser"
import NotFound from "./pages/NotFound"
import UserDetail from "./pages/UserDetail"
import Users from "./pages/Users"

import Layout from "./components/Layout"
import ProtectedRoute from "./components/ProtectedRoute"


function App() {
  
  return (
    <BrowserRouter>
      <Routes>

        {/* Public */}
        <Route path="/login" element={ <Login /> } />

        {/* Protected Admin Area */}
        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/new" element={<CreateUser />} />
          <Route path="/users/:id" element={<UserDetail />} />
          <Route path="/users/:id/edit" element={<EditUser />} />
        </Route>

        <Route path="*" element={<NotFound />} />
        
      </Routes>
    </BrowserRouter>
  )
}

export default App
