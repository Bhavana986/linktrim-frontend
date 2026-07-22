import { User, Mail, Eye } from "lucide-react";

function Register() {
  return (
    <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center p-6">
      <div className="bg-[#1b1b1b] w-full max-w-4xl rounded-3xl p-10 shadow-2xl">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-white">Registration</h1>

        <p className="text-gray-400 mt-2 mb-8">
          If you already have an account?{" "}
          <span className="text-orange-400 cursor-pointer font-semibold">
            Login Here
          </span>
        </p>

        {/* First Row */}
        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <label className="text-white font-medium">
              First Name <span className="text-red-500">*</span>
            </label>

            <div className="flex items-center bg-[#2a2a2a] rounded-full px-4 py-3 mt-2">
              <input
                type="text"
                placeholder="Enter your first name"
                className="bg-transparent flex-1 outline-none text-white"
              />
              <User className="text-gray-400" />
            </div>
          </div>

          <div>
            <label className="text-white font-medium">
              Last Name <span className="text-red-500">*</span>
            </label>

            <div className="flex items-center bg-[#2a2a2a] rounded-full px-4 py-3 mt-2">
              <input
                type="text"
                placeholder="Enter your last name"
                className="bg-transparent flex-1 outline-none text-white"
              />
              <User className="text-gray-400" />
            </div>
          </div>

        </div>

        {/* Second Row */}
        <div className="grid md:grid-cols-2 gap-6 mt-6">

          <div>
            <label className="text-white font-medium">
              Phone No <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              placeholder="+91 9876543210"
              className="w-full bg-[#2a2a2a] rounded-full px-5 py-3 mt-2 outline-none text-white"
            />
          </div>

          <div>
            <label className="text-white font-medium">
              Email ID <span className="text-red-500">*</span>
            </label>

            <div className="flex items-center bg-[#2a2a2a] rounded-full px-4 py-3 mt-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent flex-1 outline-none text-white"
              />
              <Mail className="text-gray-400" />
            </div>
          </div>

        </div>

        {/* Third Row */}
        <div className="grid md:grid-cols-2 gap-6 mt-6">

          <div>
            <label className="text-white font-medium">
              Password <span className="text-red-500">*</span>
            </label>

            <div className="flex items-center bg-[#2a2a2a] rounded-full px-4 py-3 mt-2">
              <input
                type="password"
                placeholder="Password"
                className="bg-transparent flex-1 outline-none text-white"
              />
              <Eye className="text-gray-400" />
            </div>
          </div>

          <div>
            <label className="text-white font-medium">
              Confirm Password <span className="text-red-500">*</span>
            </label>

            <div className="flex items-center bg-[#2a2a2a] rounded-full px-4 py-3 mt-2">
              <input
                type="password"
                placeholder="Confirm Password"
                className="bg-transparent flex-1 outline-none text-white"
              />
              <Eye className="text-gray-400" />
            </div>
          </div>

        </div>

        {/* Checkbox */}
        <div className="mt-8 flex items-center gap-3">
          <input type="checkbox" />
          <label className="text-white">
            I accept Terms of Use, Privacy Policy & Terms and Conditions
          </label>
        </div>

        {/* Button */}
        <div className="flex justify-center mt-10">
          <button className="bg-orange-400 hover:bg-orange-500 text-white px-24 py-3 rounded-full text-lg font-semibold">
            Register
          </button>
        </div>

      </div>
    </div>
  );
}

export default Register;