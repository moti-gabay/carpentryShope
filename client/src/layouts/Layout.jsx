import React, { useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import { useSelector } from 'react-redux'
import Footer from '../components/Footer'
import WhatsappContact from '../components/WhatsappContact'

const Layout = () => {
  const {user} = useSelector(store => store.userAuthReducer);
  const nav = useNavigate();

  useEffect(() => {
    if (user && user.role == "admin") {
      nav("/admin")
    }
  },[user])

  return (
    <div>
      <Header/>
      <Outlet/>
      <WhatsappContact/>
      <Footer/>
    </div>
  )
}

export default Layout