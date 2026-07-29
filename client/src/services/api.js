import axiosInstance from "./axiosinstance.js";
const getHomeData= async()=>{
    const response= await axiosInstance.get('/home');
    return response.data;
}

export {getHomeData};