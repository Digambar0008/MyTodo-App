import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useRef, useState } from "react";



export default function Header() {


  const inputRef = useRef(null)



  return (
    <header className="bg-orange-400 h-20 w-screen p-4 flex justify-between items-center">
      <Link to="/" className="flex items-center">
        <img
          src="todo-logo.jpg"
          alt="Todo Logo"
          className="w-20 h-20 rounded-xl"
        />
        <span className="text-white text-xl font-bold ml-2 ">My Todo App</span>
      </Link>


      <div className="flex-1 mx-6">

        <input
          ref={inputRef}
          type="text"
          placeholder="Search tasks..."
          className="w-120 px-10 bg-orange-300 py-2 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
      </div>


      <nav className="flex space-x-6">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-yellow-300 font-bold" : "text-white"
          }
        >
          <p className="text-white hover:text-black">
            Home
          </p>
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "text-yellow-300 font-bold" : "text-white"
          }
        >
          <p className="text-white hover:text-black">
            About
          </p>
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? "text-yellow-300 font-bold" : "text-white"
          }
        >
          <p className="text-white hover:text-black">
            Contact
          </p>
        </NavLink>

        <NavLink to="/login">
          <button className="px-4 py-2 rounded-lg text-white
           font-semibold">
            Log in
          </button>
        </NavLink>

        <NavLink to="/signup">
          <button className="px-4 py-2 rounded-lg bg-red-600 text-white font-bold hover:bg-yellow-300">
            Sign Up
          </button>
        </NavLink>

      </nav>
    </header>
  );
}
