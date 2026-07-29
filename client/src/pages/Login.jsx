import React,{useState} from "react";
import { loginUser } from "../services/auth";
import { useNavigate,NavLink} from "react-router-dom";


function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    const userData = {
        email,
        password,
    };
     try {
        const data = await loginUser(userData);

        localStorage.setItem("token", data.token);

        navigate("/dashboard");
     }
      catch (error) {
        console.log(error);
    }
};
    


  return(
    <>
     <div className="min-h-screen bg-linear-to-br from-blue-100 via-white to-red-100 flex justify-center items-center">
        <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
             <div className="text-center mb-8">
                     <h1 className="text-3xl font-bold text-blue-600">🚑 CareConnect</h1>
                     <p className="text-gray-500 mt-2">Real-Time Emergency Response System </p>
                      <h2 className="text-2xl font-semibold mt-6">Welcome Back</h2>
                       <p className="text-gray-500 mt-2"> Login to continue to your dashboard.</p>
              </div>

                      <form onSubmit={handleSubmit} className="space-y-5">
                           <div>
                             <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2" >Email</label>
                             <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}  placeholder="Enter your email" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                          </div>
                          <div>
                              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2" > Password</label>
                              <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                          </div>
                          <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition duration-300 font-semibold">Login</button>
                      </form>
                      <p className="text-center text-gray-600 mt-6">Don't have an account?{" "}<NavLink to="/auth/register" className="text-blue-600 font-semibold hover:text-blue-700">Register</NavLink></p>
          </div>
   </div>
    </>
  )
}
export default Login