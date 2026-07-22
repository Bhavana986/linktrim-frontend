import {
  MousePointerClick,
  Link2,
  Globe,
  Smartphone,
  Monitor,
  Calendar,
} from "lucide-react";

function Analytics() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-[#F0806C] shadow-md px-8 py-4">
        <h1 className="text-3xl font-bold text-white">
          🔗 LinkLite
        </h1>
      </nav>

      <div className="max-w-7xl mx-auto p-8">

        <h2 className="text-3xl font-bold mb-8">
          Analytics Dashboard
        </h2>

        {/* Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-10">

          <div className="bg-white rounded-2xl shadow p-6 text-center">
            <MousePointerClick
              className="mx-auto text-blue-500"
              size={35}
            />
            <h3 className="text-gray-500 mt-3">
              Total Clicks
            </h3>
            <p className="text-3xl font-bold mt-2">
              1,280
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6 text-center">
            <Link2
              className="mx-auto text-[#F0806C]"
              size={35}
            />
            <h3 className="text-gray-500 mt-3">
              Total Links
            </h3>
            <p className="text-3xl font-bold mt-2">
              25
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6 text-center">
            <Globe
              className="mx-auto text-green-500"
              size={35}
            />
            <h3 className="text-gray-500 mt-3">
              Countries
            </h3>
            <p className="text-3xl font-bold mt-2">
              12
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6 text-center">
            <Calendar
              className="mx-auto text-purple-500"
              size={35}
            />
            <h3 className="text-gray-500 mt-3">
              Today's Clicks
            </h3>
            <p className="text-3xl font-bold mt-2">
              86
            </p>
          </div>

        </div>

        {/* Browser & Device */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">

          <div className="bg-white rounded-2xl shadow p-6">

            <h3 className="text-xl font-semibold mb-4">
              Browser Usage
            </h3>

            <div className="space-y-3">

              <p>🌐 Chrome - 65%</p>

              <p>🦊 Firefox - 18%</p>

              <p>🧭 Edge - 10%</p>

              <p>🍎 Safari - 7%</p>

            </div>

          </div>

          <div className="bg-white rounded-2xl shadow p-6">

            <h3 className="text-xl font-semibold mb-4">
              Device Usage
            </h3>

            <div className="space-y-3">

              <p className="flex items-center gap-2">
                <Monitor /> Desktop - 70%
              </p>

              <p className="flex items-center gap-2">
                <Smartphone /> Mobile - 30%
              </p>

            </div>

          </div>

        </div>

        {/* Recent Activity */}

        <div className="bg-white rounded-2xl shadow p-6">

          <h3 className="text-xl font-semibold mb-5">
            Recent Click Activity
          </h3>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b">

                  <th className="text-left py-3">Short URL</th>

                  <th className="text-left">Country</th>

                  <th className="text-left">Browser</th>

                  <th className="text-left">Device</th>

                  <th className="text-left">Clicks</th>

                </tr>

              </thead>

              <tbody>

                <tr className="border-b hover:bg-gray-50">

                  <td className="py-3">
                    linklite.com/AB12X
                  </td>

                  <td>India</td>

                  <td>Chrome</td>

                  <td>Desktop</td>

                  <td>256</td>

                </tr>

                <tr className="border-b hover:bg-gray-50">

                  <td className="py-3">
                    linklite.com/XY98Q
                  </td>

                  <td>USA</td>

                  <td>Firefox</td>

                  <td>Mobile</td>

                  <td>180</td>

                </tr>

                <tr className="hover:bg-gray-50">

                  <td className="py-3">
                    linklite.com/LM76P
                  </td>

                  <td>UK</td>

                  <td>Edge</td>

                  <td>Desktop</td>

                  <td>98</td>

                </tr>

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Analytics;