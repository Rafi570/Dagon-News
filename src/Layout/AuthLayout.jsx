import React from "react";
// import Navbar from "../components/Navbar";
import { Outlet } from "react-router";
import Navbar from "../Components/Navbar";

const AuthLayout = () => {
  return (
    <div className="">
      <header className="w-11/12 mx-auto py-4 ">
        <Navbar></Navbar>
      </header>
      <main className="w-11/12 mx-auto py-5">
        <Outlet></Outlet>
      </main>
    </div>
  );
};

export default AuthLayout;
