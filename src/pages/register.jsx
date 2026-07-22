import { useState } from "react";
import { registerUser } from "../api/auth";

import {
  FaGoogle,
  FaGithub,
  FaEye,
  FaEyeSlash,
  FaLink,
  FaCheckCircle,
} from "react-icons/fa";

import { Link } from "react-router-dom";

export default function Register() {
  const [showPassword, setShowPassword] =
    useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

  const [loading, setLoading] =
    useState(false);

  const getStrength = () => {
    if (password.length < 6)
      return {
        text: "Weak",
        color: "bg-red-500",
      };

    if (password.length < 10)
      return {
        text: "Medium",
        color: "bg-yellow-500",
      };

    return {
      text: "Strong",
      color: "bg-green-500",
    };
  };

  const strength = getStrength();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (
      !name ||
      !email ||
      !password ||
      !confirmPassword
    ) {
      alert(
        "Please fill all fields"
      );
      return;
    }

    if (
      password !== confirmPassword
    ) {
      alert(
        "Passwords do not match"
      );
      return;
    }

    try {
      setLoading(true);

      const result =
        await registerUser({
          name,
          email,
          password,
        });

      alert(result.message);

      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (error) {
      console.log(error);

      alert(
        error?.response?.data
          ?.detail ||
          "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF8F2] flex">
      {/* LEFT PANEL */}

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
              <FaLink className="text-[#F05A4F] text-3xl" />
            </div>

            <h1 className="text-5xl font-bold">
              LinkTrim
            </h1>
          </div>

          <h2 className="text-6xl font-bold mt-12 leading-tight">
            Create Your Account.
          </h2>

          <p className="mt-8 text-xl leading-9 opacity-90">
            Join thousands of users
            who shorten, manage and
            analyze their links with
            LinkTrim.
          </p>

          <div className="mt-12 bg-white/20 rounded-3xl p-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <FaCheckCircle />
                Unlimited URL
                shortening
              </div>

              <div className="flex items-center gap-3">
                <FaCheckCircle />
                Advanced analytics
              </div>

              <div className="flex items-center gap-3">
                <FaCheckCircle />
                QR code generation
              </div>

              <div className="flex items-center gap-3">
                <FaCheckCircle />
                Secure link management
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}

      <div className="flex-1 flex justify-center items-center p-8">
        <div className="w-full max-w-lg bg-white rounded-[32px] shadow-xl border border-[#F3E5DD] p-10">
          <div className="text-center">
            <h1 className="text-4xl font-bold">
              Create Account
            </h1>

            <p className="text-gray-500 mt-3">
              Start shortening URLs
              today
            </p>
          </div>

          {/* SOCIAL */}

          <div className="grid grid-cols-2 gap-4 mt-8">
            <button className="border border-[#F3E5DD] rounded-xl py-3 flex items-center justify-center gap-2 hover:bg-gray-50">
              <FaGoogle />
              Google
            </button>

            <button className="border border-[#F3E5DD] rounded-xl py-3 flex items-center justify-center gap-2 hover:bg-gray-50">
              <FaGithub />
              GitHub
            </button>
          </div>

          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-gray-400">
              OR
            </span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <form
            className="space-y-5"
            onSubmit={
              handleRegister
            }
          >
            <div>
              <label className="text-sm font-medium">
                Full Name
              </label>

              <input
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) =>
                  setName(
                    e.target.value
                  )
                }
                className="w-full mt-2 p-4 rounded-xl border border-[#F3E5DD]"
              />
            </div>

            <div>
              <label className="text-sm font-medium">
                Email Address
              </label>

              <input
                type="email"
                placeholder="john@example.com"
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
                }
                className="w-full mt-2 p-4 rounded-xl border border-[#F3E5DD]"
              />
            </div>

            <div>
              <label className="text-sm font-medium">
                Password
              </label>

              <div className="relative">
                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Create Password"
                  value={password}
                  onChange={(e) =>
                    setPassword(
                      e.target.value
                    )
                  }
                  className="w-full mt-2 p-4 rounded-xl border border-[#F3E5DD]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                  className="absolute right-4 top-6"
                >
                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>
              </div>

              <div className="mt-3">
                <div className="h-2 bg-gray-200 rounded-full">
                  <div
                    className={`h-2 rounded-full ${strength.color}`}
                    style={{
                      width:
                        strength.text ===
                        "Weak"
                          ? "30%"
                          : strength.text ===
                            "Medium"
                          ? "60%"
                          : "100%",
                    }}
                  />
                </div>

                <p className="text-sm mt-2">
                  Password Strength:
                  <span className="font-semibold ml-2">
                    {
                      strength.text
                    }
                  </span>
                </p>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Confirm Password"
                  value={
                    confirmPassword
                  }
                  onChange={(e) =>
                    setConfirmPassword(
                      e.target.value
                    )
                  }
                  className="w-full mt-2 p-4 rounded-xl border border-[#F3E5DD]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                  className="absolute right-4 top-6"
                >
                  {showConfirmPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#F05A4F] hover:bg-[#D94B40] text-white py-4 rounded-xl font-semibold transition"
            >
              {loading
                ? "Creating Account..."
                : "Create Account"}
            </button>
          </form>

          <p className="text-center mt-8 text-gray-500">
            Already have an account?

            <Link
              to="/login"
              className="text-[#F05A4F] ml-2 font-semibold"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}