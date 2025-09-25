import React from "react";
import Link
const Login = () => {
  return (
    <div className="flex w-full max-w-4xl bg-white shadow-2xl rounded-2xl overflow-hidden h-[550px]">
      {/* <!-- Login Form --> */}
      <div className="w-full md:w-1/2 p-10 flex flex-col justify-center">
        <h1 className="text-3xl font-bold text-orange-600 mb-6">Recipe Hub</h1>
        <h2 className="text-xl font-bold mb-6">
          Login to <br />
          your Account
        </h2>

        <form action="#" className="space-y-5">
          <div>
            <label className="block mb-1 font-semibold">Email</label>
            <input
              type="email"
              placeholder="name@gmail.com"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">Password</label>
            <input
              type="password"
              placeholder="********"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <div className="text-right mt-1">
              <a href="#" className="text-sm text-orange-600 hover:underline">
                Forgot Password?
              </a>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 rounded-md"
          >
            Login
          </button>
        </form>

        <p className="mt-4 text-sm">
          Do not have an account?
          <a
            href="signup.html"
            className="text-orange-600 font-semibold hover:underline"
          >
            Sign up
          </a>
        </p>
      </div>

      {/* <!-- Right Image --> */}
      <div className="hidden md:block md:w-1/2 h-full">
        <Link
          src="assets/images/login-signup.jpeg"
          alt="Delicious Food"
          className="w-full h-full object-cover"
          
        />
      </div>
    </div>
  );
};
export default Login;
