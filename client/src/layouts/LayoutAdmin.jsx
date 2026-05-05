import React, { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import AuthAdmin from '../auth/AuthAdmin'
import AdminHeader from '../components/admin/AdminHeader'
import AdminFooter from '../components/admin/AdminFooter';

const LayoutAdmin = () => {

  return (
    <div>
      <AuthAdmin/>   
      <AdminHeader/>
      <Outlet/>
      <AdminFooter/>
    </div>
  )
}

export default LayoutAdmin