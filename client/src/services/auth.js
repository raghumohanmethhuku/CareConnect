import axiosInstance from "./axiosinstance.js";
const loginUser = async(userData)=>{
    const response =await axiosInstance.post('/auth/login',userData);
    return response.data;
}
const registerUser = async(userData)=>{
    const response =await axiosInstance.post('/auth/register',userData);
    return response.data;
}
 export {loginUser,registerUser};