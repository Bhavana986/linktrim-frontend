import { Mail, Lock, Eye, User } from "lucide-react";

function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0D0D0D] px-4">
      <div className="w-full max-w-3xl bg-[#181818] rounded-3xl shadow-2xl p-10">

        {/* Heading */}
        <h1 className="text-5xl font-bold text-white mb-2">
          Welcome back
        </h1>

        <p className="text-gray-400 mb-10 text-lg">
          Don't have an account?{" "}
          <span className="text-orange-400 font-semibold cursor-pointer hover:underline">
            Create New Account
          </span>
        </p>

        {/* Email */}
        <div className="mb-8">
          <label className="block text-white font-semibold mb-3">
            Email ID <span className="text-red-500">*</span>
          </label>

          <div className="flex items-center bg-[#2A2A2A] border border-gray-700 rounded-full px-5 py-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent flex-1 outline-none text-white placeholder-gray-400"
            />
            <Mail className="text-gray-400" size={22} />
          </div>
        </div>

        {/* Password */}
        <div className="mb-8">
          <label className="block text-white font-semibold mb-3">
            Password <span className="text-red-500">*</span>
          </label>

          <div className="flex items-center bg-[#2A2A2A] border border-gray-700 rounded-full px-5 py-4">
            <input
              type="password"
              placeholder="Enter your password"
              className="bg-transparent flex-1 outline-none text-white placeholder-gray-400"
            />

            <Eye className="text-gray-400 cursor-pointer" size={22} />
          </div>
        </div>

        {/* Checkbox + Forgot */}
        <div className="flex justify-between items-center mb-10">

          <label className="flex items-center gap-3 text-gray-300 cursor-pointer">

            <input
              type="checkbox"
              className="w-5 h-5 rounded border-gray-500 bg-transparent"
            />

            Keep me login

          </label>

          <span className="text-orange-400 font-semibold cursor-pointer hover:underline">
            Forgot Password
          </span>

        </div>

        {/* Login Button */}

        <div className="flex justify-center">

          <button
            className="bg-orange-400 hover:bg-orange-500 transition-all duration-300 text-white text-xl font-semibold rounded-full px-24 py-4 w-2/3"
          >
            Login
          </button>

        </div>

      </div>
    </div>
  );
}

export default Login;