import React,{useState} from "react";
 import { NavLink } from "react-router-dom";
 import { FaEye, FaEyeSlash } from "react-icons/fa";
import { registerUser } from "../services/auth";

function Register(){
  const [name,setName] = useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [confirmPassword,setConfirmPassword]=useState('');
  const [showPassword, setShowPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);
const [loading, setLoading] = useState(false);
  const handleSubmit = async(e)=>{
      e.preventDefault();
      setLoading(true);
      if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }
      const userData = 
      {
        name,
        email,
        password
      };
    try{

        const data = await registerUser(userData);

        alert(data.message);
        setName("");
        setEmail("");
       setPassword("");
       setConfirmPassword("");

        console.log(data);

    }catch(error){

        alert(error.response?.data?.message || "Something went wrong");

    }
     finally {

    setLoading(false);

}
}

  return(
    <>
    <div className="min-h-screen bg-linear-to-br from-blue-100 via-white to-red-100 flex justify-center items-center">
         <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
               <div className="text-center mb-8">
                       <h1 className="text-3xl font-bold text-blue-600">
                         🚑 CareConnect
                          </h1>

                          <p className="text-gray-500 mt-2">
                           Real-Time Emergency Response System
                         </p>

                        <h2 className="text-2xl font-semibold mt-6">
                           Create Account
                       </h2>

                         <p className="text-gray-500 mt-2">
                                 Register to access emergency services
                          </p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-5">
                       <div>
                       <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2"> Full Name: </label>
                       <input type="text" value={name} onChange={(e)=>setName(e.target.value)} id='username' placeholder="Enter Your Full Name"  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                       </div>
                        <div>
                         <label htmlFor = "email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                         <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} id='email' placeholder="Enter Your Email" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required/>
                         </div>
                         <div>
                           <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">Password:</label>
                             <div className="relative">
                                          <input type={showPassword ? "text" : "password"} id='password' value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Enter Own Password" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required/>
                                         <button
                                               type="button"
                                         onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2"
                                          >
                                              {showPassword ? <FaEyeSlash /> : <FaEye />}
                                        </button>
                            </div>
                            </div>
                            <div>

                               <label htmlFor="confirmpassword" className="block text-sm font-medium text-gray-700 mb-2">Confirm Password:</label>
                               <div className="relative">
                                         <input type="password" id='confirmpassword' value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)} placeholder="confirm password" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required/>
                                         <button
                                               type="button"
                                         onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2"
                                          >
                                             {showPassword ? <FaEyeSlash /> : <FaEye />}
                                        </button>
                              </div>
                            </div>
                           <button type="submit"  disabled={loading}   className={`w-full py-3 rounded-lg text-white font-semibold
                                         ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}
                                       `}>{loading ? "Registering..." : "Register"}</button>
                          
               </form>
               <p className="text-center text-gray-600 mt-6">
                                 Already have an account?{" "}
                           <NavLink
                                    to="/auth/login"
                             className="text-blue-600 font-semibold hover:text-blue-700"
                              >
                               Login
                             </NavLink>
               </p>

         </div>
    
      </div>
    </>
  )
}
export default Register;