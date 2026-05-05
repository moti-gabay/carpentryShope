import React from 'react'
import emailjs from "@emailjs/browser";
import { useForm } from "react-hook-form";

const EmailForm = () => {

  const { getValues, register, handleSubmit, reset, formState: { errors }, } = useForm();
  const emailReg = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

  const sendEmail = (bodyData) => {
  emailjs.send('service_ck4r7al', 'template_w14c97p', bodyData, 'oFLrAnD5G3pZybW73',{
   subject: bodyData.subject,
   user_name: bodyData.user_name,
   user_email: bodyData.user_email,
   message: bodyData.message,
  })
    .then((result) => {
        console.log(result.text);
        reset();
    }, (error) => {
        console.log(error.text);
    });
};

  return (
    <div>
        <form onSubmit={handleSubmit(sendEmail)}>
              <label className='font-semibold'>Name:</label>
              <input {...register('user_name', {
                required: { value: true, message: "name required" },
                minLength: { value: 3, message: 'minimum 3 character' },
                maxLength: { value: 15, message: 'maximum 15 character' },
              })}
              placeholder='Enter name'
              className="block text-black border border-slate-400 py-0.5 mb-1.5 w-[100%] rounded-sm ps-2" type="text"  />
              {errors.name && <p className='m-0 text-red-600'>{errors.name.message}</p>}
              <label className='font-semibold'>Email:</label>
              <input {...register('user_email', {
               required: { value: true, message: "email is required" },
               pattern: { value: emailReg, message: "invalid email" }
              })} 
              placeholder='Enter Email address'
              className="block text-black border border-slate-400 py-0.5 mb-1.5 w-[100%] rounded-sm ps-2" type="email" />
              {errors.email && <p className='m-0 text-red-600'>{errors.email.message}</p>}
              <label className='font-semibold'>Subject:</label>
              <input {...register('subject', {
                min: { value: 50, message: 'maximum 50 character' },
                max: { value: 50, message: 'maximum 50 character' },
              })}
              placeholder='Enter subject' 
              className="block text-black border border-slate-400 py-0.5 mb-1.5 w-[100%] rounded-sm ps-2" type="text" />
              {errors.subject && <p className='m-0 text-red-600'>{errors.subject.message}</p>}
              <label className='font-semibold'>Message:</label>
              <textarea {...register('message', {
                required: { value: true, message: "Message required" },
                min: { value: 10, message: 'minimum 10 character' },
                max: { value: 500, message: 'maximum 500 character' },
              })}
              placeholder='Enter message'
              className="block text-black border border-slate-400 py-0.5 w-[100%] h-24 rounded-sm ps-2" type='text' />
              {errors.message && <p className='m-0 text-red-600'>{errors.message.message}</p>}
              <button type="submit" className="text-slate-100 bg-amber-800 py-1.5 px-2 sm:px-3 md:px-5 lg:px-7 rounded-md mt-4 hover:scale-110" >
                  Send
              </button>
            </form>
    </div>
  )
}

export default EmailForm
