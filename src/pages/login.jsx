import { useState } from "react";

import {
  FaGoogle,
  FaGithub,
  FaEye,
  FaEyeSlash,
  FaLink
} from "react-icons/fa";

import { Link } from "react-router-dom";

export default function Login() {

  const [showPassword, setShowPassword] =
    useState(false);

  return (

    <div className="min-h-screen bg-[#FFF8F2] flex">

      {/* LEFT SECTION */}

      <div
        className="
        hidden
        lg:flex
        w-1/2
        bg-[#F05A4F]
        text-white
        flex-col
        justify-center
        px-20
        "
      >

        <div>

          <div className="flex items-center gap-4">

            <div className="bg-white p-4 rounded-2xl">

              <FaLink
                className="text-[#F05A4F] text-3xl"
              />

            </div>

            <h1 className="text-5xl font-bold">
              LinkTrim
            </h1>

          </div>

          <h2
            className="
            text-6xl
            font-bold
            mt-12
            leading-tight
            "
          >
            Welcome
            Back.
          </h2>

          <p
            className="
            mt-8
            text-xl
            leading-9
            opacity-90
            "
          >
            Manage your shortened URLs,
            monitor analytics and grow
            your audience with LinkTrim.
          </p>

          <div
            className="
            mt-12
            bg-white/20
            rounded-3xl
            p-8
            "
          >

            <p className="text-lg">
              "LinkTrim helped us increase
              our campaign engagement by
              45%."
            </p>

            <h4 className="mt-4 font-semibold">
              — Marketing Team
            </h4>

          </div>

        </div>

      </div>

      {/* RIGHT SECTION */}

      <div
        className="
        flex-1
        flex
        justify-center
        items-center
        p-8
        "
      >

        <div
          className="
          w-full
          max-w-md
          bg-white
          rounded-[32px]
          shadow-xl
          border
          border-[#F3E5DD]
          p-10
          "
        >

          <div className="text-center">

            <h1
              className="
              text-4xl
              font-bold
              "
            >
              Sign In
            </h1>

            <p
              className="
              text-gray-500
              mt-3
              "
            >
              Access your LinkTrim account
            </p>

          </div>

          {/* SOCIAL LOGIN */}

          <div className="grid grid-cols-2 gap-4 mt-8">

            <button
              className="
              border
              border-[#F3E5DD]
              rounded-xl
              py-3
              flex
              justify-center
              items-center
              gap-3
              hover:bg-gray-50
              "
            >
              <FaGoogle />
              Google
            </button>

            <button
              className="
              border
              border-[#F3E5DD]
              rounded-xl
              py-3
              flex
              justify-center
              items-center
              gap-3
              hover:bg-gray-50
              "
            >
              <FaGithub />
              GitHub
            </button>

          </div>

          {/* DIVIDER */}

          <div
            className="
            flex
            items-center
            gap-4
            my-8
            "
          >

            <div className="flex-1 h-px bg-gray-200" />

            <span className="text-gray-400">
              OR
            </span>

            <div className="flex-1 h-px bg-gray-200" />

          </div>

          {/* FORM */}

          <form className="space-y-5">

            <div>

              <label
                className="
                text-sm
                font-medium
                "
              >
                Email Address
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                className="
                w-full
                mt-2
                p-4
                rounded-xl
                border
                border-[#F3E5DD]
                "
              />

            </div>

            <div>

              <label
                className="
                text-sm
                font-medium
                "
              >
                Password
              </label>

              <div className="relative">

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="••••••••"
                  className="
                  w-full
                  mt-2
                  p-4
                  rounded-xl
                  border
                  border-[#F3E5DD]
                  "
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                  className="
                  absolute
                  right-4
                  top-6
                  text-gray-500
                  "
                >
                  {showPassword
                    ? <FaEyeSlash />
                    : <FaEye />}
                </button>

              </div>

            </div>

            <div
              className="
              flex
              justify-between
              items-center
              "
            >

              <label
                className="
                flex
                items-center
                gap-2
                text-sm
                "
              >
                <input type="checkbox" />
                Remember me
              </label>

              <Link
                to="/forgot-password"
                className="
                text-[#F05A4F]
                text-sm
                "
              >
                Forgot Password?
              </Link>

            </div>

            <button
              className="
              w-full
              bg-[#F05A4F]
              hover:bg-[#D94B40]
              text-white
              py-4
              rounded-xl
              font-semibold
              transition
              "
            >
              Sign In
            </button>

          </form>

          {/* REGISTER */}

          <p
            className="
            text-center
            mt-8
            text-gray-500
            "
          >

            Don't have an account?

            <Link
              to="/register"
              className="
              text-[#F05A4F]
              ml-2
              font-semibold
              "
            >
              Register
            </Link>

          </p>

        </div>

      </div>

    </div>

  );
}