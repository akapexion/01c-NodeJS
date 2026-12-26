import React from 'react'
import DashboardLayout from './layout/DashboardLayout'
import { Route, Routes, BrowserRouter } from 'react-router-dom'
import DashboardHome from './pages/dashboard/DashboardHome'
import Tasks from './pages/dashboard/Tasks'
import CreateTask from './pages/dashboard/CreateTask'
import { Students } from './pages/dashboard/students/Students'
import { CreateStudent } from './pages/dashboard/students/CreateStudent'

const App = () => {
  return (
    <>
        <BrowserRouter>
              <Routes>
                  <Route path="/dashboard" element={<DashboardLayout/>}>
                      <Route index element={<DashboardHome/>} />  
                      <Route path="students" element={<Students/>} />  
                      <Route path="create-student" element={<CreateStudent/>} />  
                  </Route>
              </Routes>
        </BrowserRouter>
    </>
  )
}

export default App