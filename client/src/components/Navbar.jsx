import React, { useState } from "react";
import { NavLink, useNavigate} from "react-router-dom";
 

function Navbar(){
    const [isMenuOpen,setIsMenuOpen] = useState(false);
    const token = localStorage.getItem("token");
    const navStyle = ({ isActive }) =>isActive ? "bg-blue-600 text-white px-3 py-2 rounded-md " : "px-3 py-2 rounded-md bg-gray-100 hover:bg-blue-300";
    const navigate = useNavigate();
    const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/auth/login");
    };
    
    return(
        <>
      <nav className= "sticky top-0 z-50 bg-white shadow-md">

        
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-4">
       
       <h1 className="text-3xl font-bold text-blue-600">CareConnect</h1>
       
        <button className ="md:hidden" onClick={()=>
        setIsMenuOpen(!isMenuOpen)}>{isMenuOpen ? "✖" : "☰"}</button>
        <ul className="hidden md:flex items-center gap-8">
              <li ><NavLink to="/" className={navStyle} >Home</NavLink></li>

          {!token ? (
                <>
                     <li> <NavLink to="/auth/login" className={navStyle}> Login</NavLink></li>

                      <li> <NavLink to="/auth/register" className={navStyle}> Register</NavLink> </li>
               </>
                )  : (
                <>
                   <li>  <NavLink to="/dashboard" className={navStyle}>  Dashboard </NavLink></li>
                   <li> <button onClick={handleLogout} className="px-3 py-2 rounded-md bg-red-500 text-white hover:bg-red-600" >  Logout </button>  </li>
                </>
           )}
         </ul>
      
        
         </div>
          {isMenuOpen && (<ul className="md:hidden flex flex-col bg-white shadow-md">
            <li className="border-b p-4"><NavLink to="/">Home</NavLink></li>
            {!token ? (
                     <>
                        <li className="border-b p-4"><NavLink to="/auth/login"  onClick={() => setIsMenuOpen(false)}> Login</NavLink>  </li>
                       <li className="border-b p-4"> <NavLink to="/auth/register"  onClick={() => setIsMenuOpen(false)}>  Register</NavLink> </li>
                    </>
                     ): (
                     <>
                           <li className="border-b p-4"> <NavLink to="/dashboard"  onClick={() => setIsMenuOpen(false)}>Dashboard </NavLink></li>
                          <li className="border-b p-4"><button onClick={()=>{setIsMenuOpen(false); handleLogout();}} className="text-red-600 font-semibold" > Logout </button> </li>
                      </>
          )}
          
         </ul>)}
        
    </nav>
        </>
    )
}

export default Navbar;