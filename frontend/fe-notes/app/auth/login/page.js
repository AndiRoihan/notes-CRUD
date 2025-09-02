"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image'

const Login = () => {
  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();

  const handleLogin = async (email, password) => {
    try {
      const response = await fetch('http://localhost:8000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        router.push('/');
      } else {
        setErrorMessage(data.message || 'Login failed!');
      }
    } catch (error) {
      console.error('Login failed:', error);
      setErrorMessage('An error occurred. Please try again.');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-50 to-gray-100 flex items-center justify-center">
      <div className="grid grid-cols-1 md:grid-cols-2 bg-white shadow-lg rounded-lg overflow-hidden w-full max-w-4xl">
        {/* Left Section */}
        <div className="p-8 md:p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-2">Masuk akun kamu</h2>
          <p className="text-gray-600 mb-6">
            Mulai buat note!
          </p>

          <form
            onSubmit={(e) => {
             e.preventDefault();
             handleLogin(form.email, form.password);
            }}>
          <div className="py-2">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={form.email}
              onChange={handleInputChange}
              placeholder="Enter your email"
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
          <div className="py-2 pb-8">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={form.password}
              onChange={handleInputChange}
              placeholder="Enter your password"
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
         <button
            type="submit"
            className="w-full py-2 px-4 bg-red-800 text-white font-semibold rounded-md shadow hover:bg-red-900 focus:outline-none focus:ring-2 focus:ring-red-950 focus:ring-offset-2"
          >
            Login
          </button>
        </form>
        <p className="mt-4 text-center text-gray-600">
          Dont have an account? 
          <a href="/auth/register" className="text-red-500 hover:underline">   register here</a>
        </p>
        </div>

        {/* Right Section */}
        <div className="hidden md:flex flex-col items-center justify-center">
            <div>
                <Image
                    src="/image/loginImage.png"
                    width={500}
                    height={500}
                    alt="image 1"
                />
            </div>
         </div>
      </div>
    </div>
  );
};

export default Login;
