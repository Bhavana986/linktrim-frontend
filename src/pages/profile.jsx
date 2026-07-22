import {
  FaUser,
  FaCamera,
  FaLink,
  FaMousePointer,
  FaChartLine,
  FaCopy,
} from "react-icons/fa";

export default function Profile() {
  const apiKey = "lt_live_9X8Y7Z6A5B4C3D2";

  const copyKey = () => {
    navigator.clipboard.writeText(apiKey);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">

      {/* Page Title */}

      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Profile Settings
        </h1>

        <p className="text-gray-500 mt-1">
          Manage your account information
        </p>
      </div>

      {/* Top Section */}

      <div className="grid lg:grid-cols-3 gap-6">

        {/* Profile Card */}

        <div className="bg-white rounded-2xl border border-[#F3E5DD] p-6 shadow-sm">

          <div className="flex flex-col items-center">

            <div className="relative">

              <div className="w-24 h-24 rounded-full bg-[#FFF0EC] flex items-center justify-center">
                <FaUser
                  size={40}
                  className="text-[#F05A4F]"
                />
              </div>

              <button
                className="
                absolute
                bottom-0
                right-0
                w-8
                h-8
                rounded-full
                bg-[#F05A4F]
                text-white
                flex
                items-center
                justify-center
              "
              >
                <FaCamera size={12} />
              </button>
            </div>

            <h2 className="mt-4 text-xl font-semibold">
              John Doe
            </h2>

            <p className="text-gray-500 text-sm">
              john@example.com
            </p>

            <span
              className="
              mt-3
              px-3
              py-1
              rounded-full
              bg-green-100
              text-green-700
              text-xs
            "
            >
              Premium User
            </span>
          </div>
        </div>

        {/* Stats */}

        <div className="lg:col-span-2 grid md:grid-cols-3 gap-4">

          <div className="bg-white rounded-2xl border border-[#F3E5DD] p-5 shadow-sm">
            <div className="flex justify-between items-center">

              <div>
                <p className="text-gray-500 text-sm">
                  Total Links
                </p>

                <h3 className="text-2xl font-bold mt-1">
                  1,248
                </h3>
              </div>

              <FaLink className="text-[#F05A4F]" size={22} />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#F3E5DD] p-5 shadow-sm">
            <div className="flex justify-between items-center">

              <div>
                <p className="text-gray-500 text-sm">
                  Total Clicks
                </p>

                <h3 className="text-2xl font-bold mt-1">
                  24,891
                </h3>
              </div>

              <FaMousePointer
                className="text-[#F05A4F]"
                size={22}
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#F3E5DD] p-5 shadow-sm">
            <div className="flex justify-between items-center">

              <div>
                <p className="text-gray-500 text-sm">
                  Growth
                </p>

                <h3 className="text-2xl font-bold mt-1">
                  +18%
                </h3>
              </div>

              <FaChartLine
                className="text-[#F05A4F]"
                size={22}
              />
            </div>
          </div>

        </div>
      </div>

      {/* Personal Information */}

      <div className="bg-white rounded-2xl border border-[#F3E5DD] p-6 shadow-sm">

        <h2 className="text-xl font-semibold mb-6">
          Personal Information
        </h2>

        <div className="grid md:grid-cols-2 gap-5">

          <div>
            <label className="block mb-2 text-sm font-medium">
              Full Name
            </label>

            <input
              type="text"
              defaultValue="John Doe"
              className="
                w-full
                h-11
                px-4
                border
                border-[#F3E5DD]
                rounded-xl
                focus:outline-none
                focus:ring-2
                focus:ring-[#F05A4F]
              "
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium">
              Email
            </label>

            <input
              type="email"
              defaultValue="john@example.com"
              className="
                w-full
                h-11
                px-4
                border
                border-[#F3E5DD]
                rounded-xl
              "
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium">
              Phone Number
            </label>

            <input
              type="text"
              placeholder="+91 9876543210"
              className="
                w-full
                h-11
                px-4
                border
                border-[#F3E5DD]
                rounded-xl
              "
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium">
              Company
            </label>

            <input
              type="text"
              placeholder="LinkTrim Inc."
              className="
                w-full
                h-11
                px-4
                border
                border-[#F3E5DD]
                rounded-xl
              "
            />
          </div>

        </div>

        <button
          className="
            mt-6
            px-6
            py-3
            rounded-xl
            bg-[#F05A4F]
            text-white
            font-medium
            hover:bg-[#df4d43]
          "
        >
          Save Changes
        </button>

      </div>

      {/* Bottom Section */}

      <div className="grid lg:grid-cols-2 gap-6">

        {/* API Access */}

        <div className="bg-white rounded-2xl border border-[#F3E5DD] p-6 shadow-sm">

          <h2 className="text-xl font-semibold mb-4">
            API Access
          </h2>

          <div className="flex gap-3">

            <input
              readOnly
              value={apiKey}
              className="
                flex-1
                h-11
                px-4
                rounded-xl
                border
                border-[#F3E5DD]
                bg-[#FFF8F2]
              "
            />

            <button
              onClick={copyKey}
              className="
                px-4
                rounded-xl
                bg-[#F05A4F]
                text-white
              "
            >
              <FaCopy />
            </button>

          </div>

        </div>

        {/* Preferences */}

        <div className="bg-white rounded-2xl border border-[#F3E5DD] p-6 shadow-sm">

          <h2 className="text-xl font-semibold mb-4">
            Preferences
          </h2>

          <div className="space-y-4">

            <label className="flex items-center gap-3">
              <input type="checkbox" />
              Email Notifications
            </label>

            <label className="flex items-center gap-3">
              <input type="checkbox" />
              Weekly Analytics Reports
            </label>

            <label className="flex items-center gap-3">
              <input type="checkbox" />
              Marketing Updates
            </label>

          </div>

        </div>

      </div>

    </div>
  );
}