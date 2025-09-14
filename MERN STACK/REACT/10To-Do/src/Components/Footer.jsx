import React from "react";
import { Link, PrefetchPageLinks } from "react-router-dom";

export default function footer(){
    <footer className=" bg-white border-y">
        <div className="mx-auto w-full max-w-screen-xl py-4 px-6">
            <div className="md:flex md:justify-between">
                <div className="">
                    <Link>
                        <img
                        src="todo2.jpg"
                        className="w-100 h-60"
                        />
                    </Link>
                </div>
            </div>
        </div>
    </footer>
}