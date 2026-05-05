import React, { Children, useEffect, useState } from 'react'
import {FaShoppingCart} from "react-icons/fa"
import { Link } from 'react-router-dom';
import MenuBar from './MenuBar';
import Modal from '../modal/Modal';
import { useSelector } from 'react-redux';
import SignUpLogin from '../forms/SignUpLogin';
import Logout from '../forms/Logout';

const Header = () => {
    const {user} = useSelector(store => store.userAuthReducer);
    const {guest} = useSelector(store => store.guestReducer);
    const [cartLen, setCartlen] = useState(0);
    const [openModal, setOpenModal] = useState(false);
    const [signUp, setSignUp] = useState(false);
    const [logout, setLogout] = useState(false);
    const homeQuery = window.location.pathname === "/";
    
    const handleSignUp = () => {
        setOpenModal(true);
        setLogout(false);
        setSignUp(true);
    }
    const handleLogin = () => {
        setSignUp(false);
        setLogout(false);
        setOpenModal(true);
    }
    const handleLogout = () => {
        if (user) {
            setSignUp(false);
            setLogout(true);
            setOpenModal(true);
        }
    }
    const getInitialsFullName = (fullName) => {
      const names = fullName.split(' ');
      const initials = names.map(name => name.charAt(0).toUpperCase());
      return initials.join('.');
    }

    useEffect(() => {
      let len = 0;
      if (user) {
        user.cart.forEach(item => (len += item.amount))
      } else if (guest) {
        guest.cart.forEach((item => len += item.amount));
      }
      setCartlen(len);
    },[user,guest])
const selectedStyle = 'bg-amber-800 bg-opacity-75 p-2 md:p-2.5 rounded-md text-slate-100'
  return (
    <div className={`${homeQuery ? "pb-[9%] lg:pb-[6.5%]" : "pb-[29%] min-[400px]:pb-[21%] sm:pb-[18%] md:pb-[16.5%] lg:pb-[13.5%] xl:pb-[11%]"}`}>
      <div className='shadow-lg fixed z-20'>
        <div className="bg-gray-900 text-slate-100 text-xs sm:text-sm md:text-base text-center py-0.5">Free shipping on purchases over $100</div>
          <nav 
          style={{
              backgroundImage: 'url(https://images.pexels.com/photos/301717/pexels-photo-301717.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)',
              backgroundSize: 'cover'
          }}
          className="text-[13px] md:text-base lg:text-lg h-16 sm:h-20 md:h-24 flex justify-between items-center text-gray-800 font-semibold w-[100vw] px-[3%] sm:px-[1%] md:px-[3%]">
            <div className={`${user ? "w-[30%] sm:w-[76%] lg:w-[65%] xl:w-[54%]" : "w-[25%] sm:w-[55%] md:w-[55%] lg:w-[50%] xl:w-[47%]"}`}>
                <ul className='hidden sm:flex justify-between items-center'>
                  <li className='w-[19%] sm:w-[13.5%] md:w-[12%] lg:w-[11.5%] xl:w-[12.5%]'>
                    <img className='rounded-full' src="../../images/logo4.jpeg" alt="" />
                  </li>
                  <li className='hover:scale-110'>
                      <Link className={window.location.pathname === "/" && selectedStyle} to={"/"}>Home</Link> 
                  </li>
                  <li className='hover:scale-110'>
                    <Link className={window.location.pathname === "/buildGuides" && selectedStyle} to={"/buildGuides"}>Build Guides</Link> 
                  </li>
                  {user && <li className='hover:scale-105'>
                      <Link className={window.location.pathname === "/myFavoriteGuides" && selectedStyle} to={"/myFavoriteGuides"} >My Favorite Guides</Link>
                  </li>}
                  <li className='hover:scale-110'>
                      <Link className={window.location.pathname === "/about" && selectedStyle} to={"/about"} >About</Link>
                  </li>
                  <li className='hover:scale-105'>
                      <Link to={"/contact"} className={window.location.pathname === "/contact" && selectedStyle}  >Contact</Link>
                  </li>
                </ul>
                {/* menu bar for small screens */}
                <MenuBar handleSignUp={handleSignUp} handleLogin={handleLogin}/>
            </div>
            <div>
              <ul className={`${!user ? "grid grid-cols-2 sm:grid-cols-4 items-center gap-[1.5vw]" : "flex items-center gap-[3vw]"} `}>
                  {!user && <li className='hidden sm:block col-span-2 mx-auto'>
                    <button
                    test-id='signupModalBtn'
                    className='hover:scale-110'
                    onClick={handleSignUp}>Signup
                    </button> 
                    <span className='mx-1.5'>/</span> 
                    <button 
                    test-id='loginModalBtn'
                    className='hover:scale-110'
                    onClick={handleLogin}>Login
                    </button> 
                  </li>}
                  <li className='mx-auto relative'>
                    <Link to={"/cartPayment"}>
                      <FaShoppingCart className='text-2xl sm:text-3xl hover:scale-110'/>
                      {cartLen > 0 && 
                      <span 
                      test-id="CartItemAmount"
                      className='absolute top-[-8px] end-[-11px] bg-orange-400 rounded-full text-xs w-4 h-4 sm:text-sm sm:w-5 sm:h-5 text-center'>{cartLen}</span>
                      }
                    </Link>
                  </li>
                  <li>
                      <button
                      test-id = "logout"
                      onClick={handleLogout}
                      className={`w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center hover:shadow-xl mx-auto ${user ? "bg-green-600" : "bg-gray-500 pointer-events-none"}`}>
                        <p className='text-xs sm:text-base text-slate-50'>{user ? getInitialsFullName(user.name) : "Guest"}</p> 
                      </button>
                  </li>
                </ul>
            </div>
          </nav>
          <Modal 
          openModal={openModal} 
          setOpenModal={setOpenModal} 
          signUp={signUp}
          setSignUp={setSignUp}
          >
            {logout ? <Logout/> : <SignUpLogin/> }
          </Modal>
      </div>
    </div>
  )
}

export default Header


const data = [
  [{id:1, name:"asher", age:0},{id:2, name:"moshe", age:0}],
  [{id:3, name:"eli", age:2},{id:4, name:"david", age:56}],
  [{id:5, name:"moti", age:14},{id:6, name:"boaz", age:30}],
  [{id:7, name:"noam", age:5},{id:8, name:"israel", age:19}],
  [{id:9, name:"meny", age:27},{id:10, name:"idan", age:54}],
  [{id:11, name:"tahel", age:8},{id:12, name:"leni", age:47}],
]