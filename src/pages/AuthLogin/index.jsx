import { Login } from "../../components/login/index.jsx";
import { Navbar } from "../../components/Navbar.jsx";

export const AuthLogin = () => {
  return (
    <>
      <Navbar />
      <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 mt-32">
        <Login />
      </main>
    </>
  );
};