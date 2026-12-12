import React from 'react'
import DashboardLayout from './layout/DashboardLayout'
import { Route, Routes, BrowserRouter } from 'react-router-dom'
import DashboardHome from './pages/dashboard/DashboardHome'
import Tasks from './pages/dashboard/Tasks'
import CreateTask from './pages/dashboard/CreateTask'

const App = () => {
  return (
    <>
        <BrowserRouter>
              <Routes>
                  <Route path="/dashboard" element={<DashboardLayout/>}>
                      <Route index element={<DashboardHome/>} />  
                      <Route path="tasks" element={<Tasks/>} />  
                      <Route path="createtask" element={<CreateTask/>} />  
                  </Route>
              </Routes>
        </BrowserRouter>
    </>
  )
}

export default App