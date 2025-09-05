import React, { useState } from 'react'
import {Link, useNavigate} from 'react-router-dom'

const Signup = () => {

    const navigate = useNavigate();


    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const [showPass, setShowPass] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); //prevents to reload the page
        try{
            const res = await fetch("http://localhost:5000/auth/signup",{
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData)  //helps to send formdata to backend
            });

            const data = await res.json();

            if(!res.ok) {
                alert(data.message); //shows the error that user already exist
                return;
            }

            alert("Signup successful");
            console.log("User:", data.user);

            localStorage.setItem("token", data.token);

            navigate("/profile-setup")  // change this to setupProfile page


        } catch (error) {
            console.error(error);
            alert("Something Went wrong!");
        }
    };

    return (
        <div className='min-h-screen flex items-center justify-center bg-gray-100 p-6'>
            <div className='bg-white shadow-lg rounded-2xl p-8 w-full max-w-md'>
                <h2 className='text-3xl font-bold text-center mb-6 text-orange-500'>
                    Create Account
                </h2>

                <form className='space-y-5' onSubmit={handleSubmit}>
                    <div>
                        <label className='block text-gray-700 mb-2'>Name</label>
                        <input type="text" name="name" placeholder='Enter your name' required
                        value={formData.name}
                        onChange={handleChange}
                            className='w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-orange-400 focus:outline-none' />
                    </div>

                    <div>
                        <label>Email</label>
                        <input type="text" name="email" placeholder='Enter Your email' required
                        value={formData.email}
                        onChange={handleChange}
                            className='w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-orange-400 focus:outline-none' />

                    </div>

                    <div className='relative'>
                        <label>Password</label>
                        <input type={showPass ? "text" : "password"} name="password" placeholder="Create a password" required
                        value={formData.password}
                        onChange={handleChange}
                            className='w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-orange-400 focus:outline-none' />

                        <button type='button' onClick={() => setShowPass(!showPass)} className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500'>
                            {showPass ? "🙈" : "👁️"}
                        </button>
                    </div>

                    <button 
                    type='submit' className='w-full py-3 bg-orange-500 text-white font-semibold rounded-xl hover:bg-orange-600 transition'>Sign Up</button>

                    <p className='text-center text-gray-600 mt-6'>
                        Already have an account?{" "}
                        <Link to="/login" className='text-orange-500 hover:underline'> Login</Link>
                    </p>
                </form>
            </div>
        </div>
    )
}

export default Signup
