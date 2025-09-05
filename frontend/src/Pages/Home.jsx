import React from 'react'
import img1 from '../assets/background.png'

const Home = () => {
  return (
     <div
      className="h-screen w-full bg-cover bg-center flex flex-col items-center justify-center text-white"
      style={{ backgroundImage: `url(${img1})` }}
    >
      <h1 className="text-5xl font-bold mb-6">Welcome to My Fit</h1>
      <div className="space-x-4">
        <button className="px-6 py-3 bg-orange-500 rounded-xl font-semibold hover:bg-orange-600">
          Login
        </button>
        <button className="px-6 py-3 bg-black rounded-xl font-semibold hover:bg-gray-900">
          Signup
        </button>
      </div>
    </div>
  )
}

export default Home
