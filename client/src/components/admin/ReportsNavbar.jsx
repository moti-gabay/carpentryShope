import React from 'react'
import { Link } from 'react-router-dom'
import SelectYearReport from './SelectYearReport'

const ReportsNavbar = ({ title, yearInput, setYearInput }) => {
  return (
    <div>
      <div className="flex justify-between items-center mx-[5%] mt-[2%] mb-[4%]">
        <SelectYearReport yearInput={yearInput} setYearInput={setYearInput}/>
        <h1 className='text-center text-2xl sm:text-5xl lg:text-6xl font-serif pb-8'>{title}</h1>
        <div>
          <Link to={"/admin/revenuesReport"}>
              <span className={`border p-2 rounded-s-lg text-xs sm:text-base md:text-lg transition duration-500 ease-in-out ${window.location.pathname == "/admin/revenuesReport" ? "bg-[#008ffb] text-slate-50" : "hover:bg-slate-200"}`}>Revenues</span>
          </Link> 
          <Link to={"/admin/ordersReport"}>
              <span className={`border p-2 rounded-e-lg text-xs sm:text-base md:text-lg transition duration-500 ease-in-out ${window.location.pathname == "/admin/ordersReport" ? "bg-[#008ffb] text-slate-50" : "hover:bg-slate-200"}`}>Orders</span>
          </Link> 
        </div>
      </div>
    </div>
  )
}

export default ReportsNavbar