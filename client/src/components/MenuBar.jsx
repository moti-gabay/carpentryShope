import React, { useState } from 'react';
import {FiMenu} from "react-icons/fi";
import { Link } from 'react-router-dom';
import { Fragment } from 'react'
import { Transition, Dialog } from '@headlessui/react';
import { useSelector } from 'react-redux';
import {FaHome, FaHeart, FaUserEdit, FaTools} from 'react-icons/fa';
import {RiLoginBoxLine} from 'react-icons/ri'
import {BsInfoSquareFill, BsFillChatDotsFill} from 'react-icons/bs'

const MenuBar = ({handleSignUp, handleLogin}) => {
  const {user} = useSelector(store => store.userAuthReducer);
  const [toggleBar, setToggleBar] = useState(false);

  const signUp = () => {
    handleSignUp()
    setToggleBar(false)
  }
  const login = () => {
    handleLogin()
    setToggleBar(false)
  }

  return (
      <div className="sm:hidden grid grid-cols-2 items-center gap-2">
        <div className="col-span-1">
          <FiMenu 
          onClick={() => setToggleBar(true)}
          className='text-4xl sm:text-4xl cursor-pointer hover:shadow-sm hover:scale-110'/>
        </div>
      <Transition appear show={toggleBar} as={Fragment}>
        <Dialog as="div" className="relative z-30 " onClose={() => setToggleBar(false)}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-25" />
          </Transition.Child>
          <div className="fixed top-20 inset-0">
            <div className="flex items-center mx-auto justify-center text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className=" w-[95vw] mx-auto transform rouded-md shadow-xl transition-all"> 
                <ul
                className='bg-slate-50 p-2 text-left rounded-md '>
                  <li 
                  onClick={() => setToggleBar(false)}
                  className='p-0.5 py-2 border-b hover:bg-slate-200 cursor-pointer hover:font-semibold'>
                    <Link to={"/"} className='flex items-center gap-2 focus:outline-none'>
                      <FaHome className='text-xl'/>Home
                    </Link> 
                  </li>
                  <li 
                  onClick={() => setToggleBar(false)}
                  className='p-0.5 py-2 border-b hover:bg-slate-200 cursor-pointer hover:font-semibold'>
                    <Link to={"/buildGuides"} className='flex items-center gap-2'>
                      <FaTools className='text-xl'/>Build Guides
                    </Link> 
                  </li>
                  {user && 
                  <li
                  onClick={() => setToggleBar(false)} 
                  className='p-0.5 py-2 border-b hover:bg-slate-200 cursor-pointer hover:font-semibold'>
                    <Link to={"/myFavoriteGuides"} className='flex items-center gap-2'>
                     <FaHeart className='text-xl'/> My Favorite Guides
                    </Link>
                  </li>}
                  <li
                  onClick={() => setToggleBar(false)}
                  className='p-0.5 py-2 border-b hover:bg-slate-200 cursor-pointer hover:font-semibold'>
                    <Link to={"/about"} className='flex items-center gap-2'>
                      <BsInfoSquareFill className='text-xl'/>About
                    </Link> 
                  </li>
                  <li
                  onClick={() => setToggleBar(false)}
                  className='p-0.5 py-2 border-b hover:bg-slate-200 cursor-pointer hover:font-semibold'>
                    <Link to={"/contact"} className='flex items-center gap-2'>
                      <BsFillChatDotsFill className='text-xl'/>Contact
                    </Link> 
                  </li>
                  {!user && <div><li 
                    onClick={signUp}
                    className='flex items-center gap-2 p-0.5 py-2 border-b hover:bg-slate-200 cursor-pointer hover:font-semibold'>
                      <FaUserEdit className='text-2xl'/> SignUp
                    </li>
                    <li 
                    onClick={login}
                    className='flex items-center gap-2 p-0.5 py-2 mb-1 border-b hover:bg-slate-200 cursor-pointer hover:font-semibold'>
                      <RiLoginBoxLine className='text-2xl'/> Login
                    </li>
                  </div>}
                </ul>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
      <div className='col-span-1 h-14 w-14'>
          <img className='rounded-full ' src="../../images/logo4.jpeg" alt="" />
        </div>
      </div>    
  )
}
export default MenuBar