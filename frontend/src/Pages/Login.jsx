import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom';


const Login = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try{
            const res = await fetch("http://localhost:5000/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if(!res.ok){ 
                alert(data.message);
                return;
            }

            console.log("User:",data.user);


            localStorage.setItem("token",data.token);

            navigate("/");


        } catch (error){
            console.error(error);
            alert("Something went wrong!");
        }
    };

    return (
        <div className='min-h-screen flex items-center justify-center bg-gray-100 p-6'>
            <div className='bg-white shadow-lg rounded-2xl p-8 w-full max-w-md'>
                <h2 className='text-3xl font-bold text-center mb-6 text-orange-500'>
                    Login
                </h2>

                <form className='space-y-5' onSubmit={handleSubmit}>
                    <div>
                        <label className='block text-gray-700 mb-2'>Email</label>
                        <input type="text" name="email" required placeholder='Enter your email'
                            value={formData.email}
                            onChange={handleChange}
                            className='w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-orange-400 focus:outline-none ' />
                    </div>

                    <div className='relative'>
                        <label className='block text-gray-700 mb-2'>Password</label>
                        <input type="password" name="password" placeholder="Create a password" required
                            value={formData.password}
                            onChange={handleChange}
                            className='w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-orange-400 focus:outline-none' />

                    </div>

                    <button type='submit' className='w-full py-3 bg-orange-500 text-white font-semibold rounded-xl hover:bg-orange-600 transition'>Login</button>

                    <p className='text-center text-gray-600 mt-6'>
                        Don't have an account?{" "}
                        <Link to="/signup" className='text-orange-500 hover:underline'>Sign Up</Link>
                    </p>
                </form>
            </div>
        </div>
    )
}

export default Login
