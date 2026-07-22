import {
  Link2,
  Copy,
  Trash2,
  BarChart3,
  User,
  LogOut,
  Search,
} from "lucide-react";

function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-[#F0806C] shadow-md px-8 py-4 flex justify-between items-center">

        <h1 className="text-3xl font-bold text-white">
          🔗 LinkLite
        </h1>

        <div className="flex items-center gap-6">

          <button className="text-white hover:text-gray-200">
            <User size={24} />
          </button>

          <button className="text-white hover:text-gray-200">
            <LogOut size={24} />
          </button>

        </div>

      </nav>

      {/* Dashboard */}
      <div className="max-w-7xl mx-auto p-8">

        <h2 className="text-3xl font-bold mb-8">
          Welcome Back 👋
        </h2>

        {/* URL Input */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-8">

          <h3 className="text-xl font-semibold mb-5">
            Shorten Your URL
          </h3>

          <div className="flex gap-4">

            <input
              type="text"
              placeholder="Paste your long URL here..."
              className="flex-1 border rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-[#F0806C]"
            />

            <button className="bg-[#F0806C] hover:bg-[#E86F59] text-white px-8 rounded-xl font-semibold">
              Generate
            </button>

          </div>

        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">

          <div className="bg-white rounded-2xl shadow p-6">

            <Link2
              className="text-[#F0806C] mb-3"
              size={35}
            />

            <h4 className="text-gray-500">
              Total Links
            </h4>

            <p className="text-3xl font-bold mt-2">
              25
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow p-6">

            <BarChart3
              className="text-green-500 mb-3"
              size={35}
            />

            <h4 className="text-gray-500">
              Total Clicks
            </h4>

            <p className="text-3xl font-bold mt-2">
              1,280
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow p-6">

            <Search
              className="text-blue-500 mb-3"
              size={35}
            />

            <h4 className="text-gray-500">
              Active Links
            </h4>

            <p className="text-3xl font-bold mt-2">
              18
            </p>

          </div>

        </div>

        {/* Recent URLs */}

        <div className="bg-white rounded-3xl shadow-lg p-6">

          <h3 className="text-xl font-semibold mb-5">
            My Short Links
          </h3>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b">

                  <th className="text-left py-3">
                    Long URL
                  </th>

                  <th className="text-left">
                    Short URL
                  </th>

                  <th>
                    Clicks
                  </th>

                  <th>
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody>

                <tr className="border-b hover:bg-gray-50">

                  <td className="py-4">
                    https://www.amazon.in/product
                  </td>

                  <td className="text-blue-600">
                    linklite.com/aB12X
                  </td>

                  <td className="text-center">
                    152
                  </td>

                  <td>

                    <div className="flex justify-center gap-5">

                      <button className="text-blue-600 hover:text-blue-800">

                        <Copy />

                      </button>

                      <button className="text-red-500 hover:text-red-700">

                        <Trash2 />

                      </button>

                    </div>

                  </td>

                </tr>

                <tr className="hover:bg-gray-50">

                  <td className="py-4">
                    https://github.com/project
                  </td>

                  <td className="text-blue-600">
                    linklite.com/XY89P
                  </td>

                  <td className="text-center">
                    89
                  </td>

                  <td>

                    <div className="flex justify-center gap-5">

                      <button className="text-blue-600 hover:text-blue-800">

                        <Copy />

                      </button>

                      <button className="text-red-500 hover:text-red-700">

                        <Trash2 />

                      </button>

                    </div>

                  </td>

                </tr>

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;