import React from 'react'
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import AdminAccountDropDown from './AdminAccountDropdown';

const AdminHeader = () => {
  const {user} = useSelector(store => store.userAuthReducer);

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-600 text-center relative p-[3%] md:p-[2%]">
      <div className="text-slate-50">
        <h1 className='text-5xl sm:text-6xl md:text-7xl font-serif text-center'>Admin</h1>
        <p className='text-2xl'>Welcome "{user?.name}"</p> 
      </div>
        <div className="mt-4 flex justify-center gap-3 items-center">
          <Link to={"/admin"}>
            <p className="bg-slate-300 text-xs sm:text-base md:text-lg p-1.5 rounded-md font-serif hover:bg-slate-400 hover:scale-105 hover:shadow-lg hover:text-slate-50">Manage users</p>
          </Link> 
          <Link to={"/admin/manageOrders"}>
            <p className="bg-slate-300 text-xs sm:text-base md:text-lg p-1.5 rounded-md font-serif hover:bg-slate-400 hover:scale-105 hover:shadow-lg hover:text-slate-50">Manage orders</p>
          </Link>
          <Link to={"/admin/manageProducts"}>
            <p className="bg-slate-300 text-xs sm:text-base md:text-lg p-1.5 rounded-md font-serif hover:bg-slate-400 hover:scale-105 hover:shadow-lg hover:text-slate-50">Manage products</p>
          </Link>
          <Link to={"/admin/revenuesReport"}>
            <p className="bg-slate-300 text-xs sm:text-base md:text-lg p-1.5 rounded-md font-serif hover:bg-slate-400 hover:scale-105 hover:shadow-lg hover:text-slate-50">Reports</p>
          </Link>  
        </div>
        <AdminAccountDropDown />
    </div>
  )
}

export default AdminHeader