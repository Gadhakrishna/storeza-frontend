import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://storeza-server.onrender.com",
  timeout: 10000
});

//global error handling
axiosInstance.interceptors.response.use(
  (response) => {
    console.log("API call success...Response Received!!!");
    return response;
  },
  (error) => {
    if (error.response) {
      const status = error.response.status;

      if (status === 401) {
        console.log("Unauthorised Access...");
      } else if (status === 404) {
        console.log("API Not Found!!!");
      } else if (status === 500) {
        console.log("Server Error!!!");
      }
    } else if (error.request) {
      console.log("No Response from Server!!!");
    } else {
      console.log("Error : " + error.message);
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;