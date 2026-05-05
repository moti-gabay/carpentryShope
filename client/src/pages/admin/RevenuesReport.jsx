import React, { useEffect, useState } from 'react'
import BarChart from '../../components/admin/BarChart'
import ReportsNavbar from '../../components/admin/ReportsNavbar'
import { useDispatch, useSelector } from 'react-redux';
import { ordersListRequest } from '../../redux/features/OrderSlice';
import Loading from '../../components/Loading';

const RevenuesReport = () => {
  const [yearInput, setYearInput] = useState(new Date().getFullYear())
  const { orders, loading } = useSelector(store => store.ordersReducer)
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(ordersListRequest(yearInput));
  }, [yearInput]);
  
  return (
    <div className='min-h-screen'>
      <ReportsNavbar title={"Revenues report"} yearInput={yearInput} setYearInput={setYearInput}/>
      {loading ? <Loading /> : <BarChart orders={orders} chartData={"revenues"}/>}
    </div>
  )
}
export default RevenuesReport