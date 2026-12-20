import React, { useContext, useState } from "react";
import { logos } from "../assets/assets";
import { NavLink, Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Navbar = () => {
  const [visible, setVisible] = useState(false);

  const { setShowSearch, getCartCount,navigate,token,setToken,setCartItem } = useContext(ShopContext);
  const logout = () =>{
    navigate('/login')
    localStorage.removeItem('token')
    setToken('')
    setCartItem({})
    navigate('/login')
  }

  return (
    <div className="flex items-center bg-[#0B0B0C] justify-between px-10 py-6 shadow-md">
      {/* LOGO */}
      <Link to="/">
        <img src={logos.logoscorp} alt="logo" className="w-36" />
      </Link>

      {/* DESKTOP NAVIGATION */}
      <ul className="hidden sm:flex gap-5 text-sm text-[#F5F0E6]">
        <NavLink to="/" className="flex flex-col items-center gap-1">
          {({ isActive }) => (
            <>
              <p className="text-[#F5F0E6]">HOME</p>

              <hr
                className={`w-2/4 border-none h-0.5 bg-blue-400 ${
                  isActive ? "block" : "hidden"
                }`}
              />
            </>
          )}
        </NavLink>

        <NavLink to="/collection" className="flex flex-col items-center gap-1">
          {({ isActive }) => (
            <>
              <p className="text-[#F5F0E6]">COLLECTION</p>

              <hr
                className={`w-2/4 border-none h-0.5 bg-blue-400 ${
                  isActive ? "block" : "hidden"
                }`}
              />
            </>
          )}
        </NavLink>

        <NavLink to="/about" className="flex flex-col items-center gap-1">
          {({ isActive }) => (
            <>
              <p className="text-[#F5F0E6]">ABOUT</p>

              <hr
                className={`w-2/4 border-none h-0.5 bg-blue-400 ${
                  isActive ? "block" : "hidden"
                }`}
              />
            </>
          )}
        </NavLink>

        <NavLink to="/contact" className="flex flex-col items-center gap-1">
          {({ isActive }) => (
            <>
              <p className="text-red-400">CONTACT</p>

              <hr
                className={`w-2/4 border-none h-0.5 bg-blue-400 ${
                  isActive ? "block" : "hidden"
                }`}
              />
            </>
          )}
        </NavLink>
      </ul>

      {/* RIGHT SIDE ICONS */}
      <div className="flex items-center gap-6">
        {/* SEARCH */}
        <img
          onClick={() => setShowSearch(true)}
          src={logos.search}
          className="w-5 cursor-pointer"
          alt="Search"
        />

        {/* USER */}
        <div className="group relative">
          
            <img onClick={()=> token ? null : navigate('/login')} className="w-5 cursor-pointer" src={logos.user} alt="User" />
         
          {/* DROP DOWN */}
         {token &&  <div className="group-hover:block hidden absolute dropdown-menu right-0 pt-4">
            <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded">
              <p className="cursor-pointer hover:text-black">My Profile</p>

              <Link onClick={()=>navigate('/orders')} to="/orders" className="cursor-pointer hover:text-black">
                Orders
              </Link>

              <p onClick={logout} className="cursor-pointer hover:text-black">Log Out</p>
            </div>
          </div>}


        </div>

        {/* CART */}
        <Link to="/cart" className="relative">
          <img src={logos.cart} className="w-5 min-w-5" alt="Cart" />

          <p className="absolute -right-1.25 -bottom-1.25 w-4 text-center leading-4 bg-blue-300 text-black aspect-square rounded-full text-[8px]">
            {getCartCount()}
          </p>
        </Link>

        {/* MOBILE MENU */}
        <img
          onClick={() => setVisible(true)}
          src={logos.menu}
          className="w-5 cursor-pointer sm:hidden"
          alt="Menu"
        />
      </div>

      {/* MOBILE SIDEBAR */}
      <div
        className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${
          visible ? "w-full" : "w-0"
        }`}
      >
        <div className="flex flex-col text-gray-600">
          <div className="flex items-center gap-4 p-3">
            <img
              onClick={() => setVisible(false)}
              className="h-4 rotate-180 cursor-pointer"
              src={logos.dropdown}
              alt="Back"
            />

            <p>BACK</p>
          </div>

          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/"
          >
            HOME
          </NavLink>

          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/collection"
          >
            COLLECTION
          </NavLink>

          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/about"
          >
            ABOUT
          </NavLink>

          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/contact"
          >
            CONTACT
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
