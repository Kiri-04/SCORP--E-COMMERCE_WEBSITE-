import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets.js";

const Sidebar = () => {
  return (
    <div className="w-[12%] min-h-screen ">
      <div className="flex flex-col gap-4 pt-6 pl-[20%] text-[15px]">
        <NavLink
          className=" flex items-center gap-3 border-gray-50 border-r-0 px-3 py-2 rounded1 "
          to="/add"
        >
          <img className="w-5 h-5" src={assets.add_icon} alt="" />
          <p className="hidden md:block">Add item</p>
        </NavLink>
        <NavLink
          className=" flex items-center gap-3 border-gray-50 border-r-0 px-3 py-2 rounded1 "
          to="/list"
        >
          <img className="w-5 h-5" src={assets.order_icon} alt="" />
          <p className="hidden md:block">List Items</p>
        </NavLink>
        <NavLink
          className=" flex items-center gap-3 border-gray-50 border-r-0 px-3 py-2 rounded1 "
          to="/order"
        >
          <img className="w-5 h-5" src={assets.order_icon} alt="" />
          <p className="hidden md:block">Orders</p>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
