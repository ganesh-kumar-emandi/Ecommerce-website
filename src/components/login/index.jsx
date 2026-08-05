import React from "react";
import { useNavigate } from "react-router-dom";
import { useLogin } from "../../context/login-context.jsx";
import { userLogin } from "../../api/auth.js";

export const Login = () => {
  const navigate = useNavigate();

  const { loginDispatch, email, password } = useLogin();

  const onFormSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await userLogin(email, password);

      if (data.access_token) {
        loginDispatch({
          type: "SET_TOKEN",
          payload: data.access_token,
        });

        localStorage.setItem("token", data.access_token);

        navigate("/");
      } else {
        alert("Invalid email or password");
      }
    } catch (error) {
      console.error(error);
      alert("Login failed");
    }
  };

  const onEmailChange = (e) => {
    loginDispatch({
      type: "SET_EMAIL",
      payload: e.target.value,
    });
  };

  const onPasswordChange = (e) => {
    loginDispatch({
      type: "SET_PASSWORD",
      payload: e.target.value,
    });
  };

  return (
    <form
      onSubmit={onFormSubmit}
      className="flex flex-col gap-4 w-[400px] mx-auto mt-10 bg-white p-6 rounded-md shadow-md"
    >
      <h2 className="text-2xl font-bold text-center">Login</h2>

      <div className="flex flex-col gap-2">
        <label>Email *</label>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={onEmailChange}
          className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div className="flex flex-col gap-2">
        <label>Password *</label>
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={onPasswordChange}
          className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
      >
        Login
      </button>
    </form>
  );
};

export default Login;