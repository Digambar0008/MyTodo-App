import React from 'react'
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div className="mx-auto w-screen  bg-amber-50">
            <aside className="relative overflow-hidden text-black rounded-lg sm:mx-16 mx-2 sm:py-16">
                <div className="relative z-10 max-w-screen-xl px-4  pb-20 pt-10 sm:py-24 mx-auto sm:px-6 lg:px-8">
                    <div className="max-w-xl sm:mt-1 mt-80 space-y-8 text-center sm:text-right sm:ml-auto">
                        <h2 className="text-2xl font-bold sm:text-4xl">
                            Organize your day effortlessly and keep track of every t
                            ask so nothing slips away.
                        </h2>


                        <Link
                            className="inline-fle items-center px-6 py-3 font-medium text-white bg-orange-700 rounded-lg hover:opacity-75"
                            to="/"
                        >
                            &nbsp; Download now
                        </Link>
                    </div>
                </div>



                <Link to="/AddTask">
                    <div className='flex flex-wrap justify-center'>
                        <div className=' fixed bottom-5 right-145 flex flex-wrap justify-start m-2 p-2 w-sm  bg-black rounded-full hover:shadow-[0_0_20px_5px_rgba(59,130,246,0.7)] hover: duration-700'>
                            <img src='Add_icon.svg' className='w-8 h-7 invert brightness-0' />
            
                            <h2 className='text-white text-xl ml-28'>Add Task</h2>
                        </div>
                    </div>
                </Link>



                <div className="absolute inset-0 w-full sm:my-20 sm:pt-1 pt-12 h-full ">
                    <img className="w-120 rounded-2xl" src="Todo1.jpg" alt="image1" />
                </div>
            </aside>
            <div className="grid  place-items-center sm:mt-20">
                <img className="sm:w-140 w-48 rounded-3xl" src="Todo3.jpg" alt="image2" />
            </div>

            <h1 className="text-center text-2xl sm:text-5xl py-10 font-medium text-blue-950 font-sans">Stay organized, one task at a time.</h1>
        </div>
    );
}       