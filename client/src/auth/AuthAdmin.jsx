import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiRequest } from '../constants/Requests';
import { CHECK_ADMIN_TOKEN } from '../constants/url';

const AuthAdmin = () => {
  const nav = useNavigate();
  
  const checkAdminToken = async () => {
        try {
            const { data } = await apiRequest(CHECK_ADMIN_TOKEN, "GET");
        } catch (error) {
            nav("*"); 
        }
  }

  useEffect(() => {
    checkAdminToken();
  },[])
  return (
    <></>
  )
}

export default AuthAdmin