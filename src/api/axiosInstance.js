import axios from 'axios'

const axiosInstance = axios.create({
  baseURL: "https://resume-rbserver.onrender.com",
//   baseURL: "http://localhost:3000",
  timeout: 10000,
})

// global error handling
axiosInstance.interceptors.response.use(
  (response)=>{
    console.log("Response Recieved")
    return response;
  },
  (error)=>{
    if(error.response){
        const status=error.response.status
        if(status==401){
            console.log("Unauthorised Access -Redirect to login page");
        }
        else if(status==404){
            console.log("API Not Found");
            
        }
        else if(status==500){
            console.log("Something went wrong...Try again later!!!");
            
        }
        else if(error.request){
            console.log("No response from server");
            
        }
        else{
            console.log("Error "+error.message);
            
        }
    
    
    return Promise.reject(error);
    }  
}
);

export default axiosInstance