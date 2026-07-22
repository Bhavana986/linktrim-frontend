import { User, Mail, Phone, Lock, Save } from "lucide-react";

function Profile() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-[#F0806C] px-8 py-4 shadow-md">
        <h1 className="text-3xl text-white font-bold">
          🔗 LinkLite
        </h1>
      </nav>

      {/* Profile Card */}
      <div className="max-w-3xl mx-auto mt-10 bg-white shadow-xl rounded-3xl p-10">

        {/* Profile Image */}
        <div className="flex justify-center mb-6">
          <div className="w-28 h-28 rounded-full bg-[#F0806C] flex items-center justify-center text-white">
            <User size={60} />
          </div>
        </div>

        <h2 className="text-3xl font-bold text-center mb-8">
          My Profile
        </h2>

        {/* First Name */}
        <div className="mb-5">
          <label className="font-semibold">First Name</label>

          <div className="flex items-center border rounded-xl px-4 py-3 mt-2">
            <input
              type="text"
              placeholder="Bhavana"
              className="flex-1 outline-none"
            />
            <User className="text-gray-500" />
          </div>
        </div>

        {/* Last Name */}
        <div className="mb-5">
          <label className="font-semibold">Last Name</label>

          <div className="flex items-center border rounded-xl px-4 py-3 mt-2">
            <input
              type="text"
              placeholder="Lakshmi"
              className="flex-1 outline-none"
            />
            <User className="text-gray-500" />
          </div>
        </div>

        {/* Email */}
        <div className="mb-5">
          <label className="font-semibold">Email</label>

          <div className="flex items-center border rounded-xl px-4 py-3 mt-2">
            <input
              type="email"
              placeholder="example@gmail.com"
              className="flex-1 outline-none"
            />
            <Mail className="text-gray-500" />
          </div>
        </div>

        {/* Phone */}
        <div className="mb-5">
          <label className="font-semibold">Phone Number</label>

          <div className="flex items-center border rounded-xl px-4 py-3 mt-2">
            <input
              type="text"
              placeholder="+91 9876543210"
              className="flex-1 outline-none"
            />
            <Phone className="text-gray-500" />
          </div>
        </div>

        {/* Password */}
        <div className="mb-5">
          <label className="font-semibold">Password</label>

          <div className="flex items-center border rounded-xl px-4 py-3 mt-2">
            <input
              type="password"
              placeholder="********"
              className="flex-1 outline-none"
            />
            <Lock className="text-gray-500" />
          </div>
        </div>

        {/* Save Button */}
        <div className="text-center mt-8">

          <button className="bg-[#F0806C] hover:bg-[#E86F59] text-white px-10 py-3 rounded-full font-semibold flex items-center gap-2 mx-auto">

            <Save size={20} />

            Save Changes

          </button>

        </div>

      </div>

    </div>
  );
}

export default Profile;