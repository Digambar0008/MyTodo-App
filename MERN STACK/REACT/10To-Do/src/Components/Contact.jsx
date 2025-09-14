import React from "react";
import { useState } from "react";

export default function Contact() {

    const [Formdata, serFormdata] = useState({
        name: "",
        email: "",
        message: "",
    })

    const handleChange = (e) => {
        serFormdata({ Formdata, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.prevenedefault();
        console.log("Form submitted:", Formdata)
    }

    return (
        <div className="flex items-center flex-wrap justify-center w-screen min-h-screen bg-orange-200">
            <div className="bg-white rounded-2xl  p-8 w-110 max-w-lg hover:shadow-[0_0_30px_5px_rgba(59,130,246,0.6),0_0_60px_10px_rgba(147,51,234,0.6)] hover:duration-700">   
                <h2 className="text-3xl text-black font-bold text-xgray-800 text-center p-5">Contact US</h2>


                <form className="space-y-5" onSubmit={handleSubmit}>
                    <div>
                        <label className="block text-gray-600 mb-1">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            value={Formdata.name}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            className="w-full  border-orange-400 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-600 mb-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={FormData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            className="w-full border-orange-400 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-600 mb-1">Message</label>
                        <textarea
                            name="message"
                            value={FormData.message}
                            onChange={handleChange}
                            placeholder="Write your message..."
                            rows="5"
                            className="w-full  border-orange-400 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                    >
                        Send Message
                    </button>
                </form>
            </div>
        </div>
    )
}