import React, { useEffect } from 'react'
import EmailForm from '../forms/EmailForm'

const Contact = () => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'auto', 
    })
  }, [])

  return (
    <div className='min-h-screen mx-[3%]'>
      <h1 className='text-3xl md:text-4xl lg:text-5xl text-amber-900 font-semibold mb-[3%] font-serif'>ContactUs</h1>
      <div className="text-sm sm:text-lg mb-[2%]">
          <p>
            <span className=' font-semibold me-1'>Email address:</span> epkwy@gmail.com
          </p>
          <p> 
            <span className='font-semibold me-1'>Phone number / Whatsapp:</span> 123456789
          </p> 
        </div>
      <div className="w-[90%] sm:w-[75%] md:w-[70%] lg:w-[65%] xl:w-[60%] mx-auto">
        <h4 className='text-center mb-[2%] text-xl sm:text-2xl lg:text-3xl xl:text-4xl'>Send an email form</h4>
        <div className="bg-slate-50 p-6 rounded-md">
          <EmailForm/>
        </div>
      </div>
    </div>
  )
}

export default Contact