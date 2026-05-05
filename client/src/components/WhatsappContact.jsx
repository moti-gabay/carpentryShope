import React from 'react'
import {IoLogoWhatsapp} from 'react-icons/io'

const WhatsappContact = () => {
  return (
    <div>
        <div className=" fixed bottom-4 left-4 z-20">
            <a href="http://wa.me/+972587414904" target='_blank'>
                <IoLogoWhatsapp 
                className='text-green-500 hover:text-green-600 hover:scale-110 text-4xl sm:text-5xl lg:text-6xl bg-white rounded-bl-sm rounded-full '/>
            </a>
        </div>
    </div>
  )
}

export default WhatsappContact