import React, { useContext, useState } from 'react'
import { BrowserRouter,Routes,Route, Navigate } from 'react-router'
import Layout from './components/Layout'
import AdminDashboard from './components/AdminDashboard'
import ManageOrders from './components/ManageOrders'
import ManageProducts from './components/ManageProducts'
import ManageUsers from './components/ManageUsers'
import Settings from './components/Settings'

function App() {
  
  return (
    <div>
        <BrowserRouter>
          <Routes>
            <Route path='/admin' element={<Layout />}>
              <Route index element={<Navigate to={'/admin/dashboard'} replace/>}/>
              <Route path='dashboard' element={<AdminDashboard/>}/>
              <Route path='orders' element={<ManageOrders/>}/>
              <Route path='products' element={<ManageProducts/>}/>
              <Route path='users' element={<ManageUsers/>}/>
              <Route path='settings' element={<Settings/>}/>
            </Route>
          </Routes>
        </BrowserRouter>
    </div>
  )
}

export default App
