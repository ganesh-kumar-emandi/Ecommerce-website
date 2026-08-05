import axios from "axios";

export const userLogin = async ({ email, password }) => {
 
    const url='https://api.escuelajs.co/api/v1/auth/login';
  
    try {
    const response = await axios.post(url, { email, password });
    return response.data;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
};
