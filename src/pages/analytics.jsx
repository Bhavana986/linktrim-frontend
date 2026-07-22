import {
  FaMousePointer,
  FaLink,
  FaGlobe,
  FaChartLine,
} from "react-icons/fa";

import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function Analytics() {
  const clickData = [
    { day: "Mon", clicks: 120 },
    { day: "Tue", clicks: 220 },
    { day: "Wed", clicks: 180 },
    { day: "Thu", clicks: 310 },
    { day: "Fri", clicks: 400 },
    { day: "Sat", clicks: 370 },
    { day: "Sun", clicks: 520 },
  ];

  const countries = [
    { country: "India", percent: "35%" },
    { country: "United States", percent: "25%" },
    { country: "United Kingdom", percent: "15%" },
    { country: "Canada", percent: "12%" },
    { country: "Australia", percent: "8%" },
  ];

  const topLinks = [
    {
      url: "linktrim.io/react",
      clicks: 1240,
    },
    {
      url: "linktrim.io/github",
      clicks: 980,
    },
    {
      url: "linktrim.io/youtube",
      clicks: 850,
    },
    {
      url: "linktrim.io/chatgpt",
      clicks: 790,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">

      {/* Header */}

      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Analytics
        </h1>

        <p className="text-gray-500 mt-1">
          Track clicks, visitors and performance
        </p>
      </div>

      {/* ROW 1 */}

      <div className="grid lg:grid-cols-3 gap-6">

        {/* Graph */}

        <div className="lg:col-span-2 bg-white rounded-2xl border border-[#F3E5DD] p-6 shadow-sm">

          <h2 className="text-xl font-semibold mb-4">
            Click Performance
          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <LineChart data={clickData}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="day" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="clicks"
                stroke="#F05A4F"
                strokeWidth={4}
              />
            </LineChart>
          </ResponsiveContainer>

        </div>

        {/* KPI Cards */}

        <div className="grid grid-cols-2 gap-4">

          <div className="bg-white p-5 rounded-2xl border border-[#F3E5DD] shadow-sm">
            <FaMousePointer
              className="text-[#F05A4F]"
              size={22}
            />

            <p className="text-gray-500 mt-3 text-sm">
              Clicks
            </p>

            <h3 className="text-2xl font-bold">
              24,891
            </h3>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#F3E5DD] shadow-sm">
            <FaLink
              className="text-[#F05A4F]"
              size={22}
            />

            <p className="text-gray-500 mt-3 text-sm">
              Links
            </p>

            <h3 className="text-2xl font-bold">
              1,248
            </h3>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#F3E5DD] shadow-sm">
            <FaGlobe
              className="text-[#F05A4F]"
              size={22}
            />

            <p className="text-gray-500 mt-3 text-sm">
              Countries
            </p>

            <h3 className="text-2xl font-bold">
              152
            </h3>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#F3E5DD] shadow-sm">
            <FaChartLine
              className="text-[#F05A4F]"
              size={22}
            />

            <p className="text-gray-500 mt-3 text-sm">
              Growth
            </p>

            <h3 className="text-2xl font-bold">
              +18%
            </h3>
          </div>

        </div>

      </div>

      {/* ROW 2 */}

      <div className="grid lg:grid-cols-3 gap-6">

        {/* Mobile */}

        <div className="bg-white rounded-2xl border border-[#F3E5DD] p-6 shadow-sm">

          <h3 className="font-semibold text-lg">
            Mobile Traffic
          </h3>

          <p className="text-5xl font-bold mt-4 text-[#F05A4F]">
            65%
          </p>

          <p className="text-gray-500 mt-3">
            Most users visit through mobile devices.
          </p>

        </div>

        {/* Desktop */}

        <div className="bg-white rounded-2xl border border-[#F3E5DD] p-6 shadow-sm">

          <h3 className="font-semibold text-lg">
            Desktop Traffic
          </h3>

          <p className="text-5xl font-bold mt-4 text-[#F05A4F]">
            25%
          </p>

          <p className="text-gray-500 mt-3">
            Desktop users continue to grow.
          </p>

        </div>

        {/* Top Countries */}

        <div className="bg-white rounded-2xl border border-[#F3E5DD] p-6 shadow-sm">

          <h3 className="font-semibold text-lg mb-4">
            Top Countries
          </h3>

          <div className="space-y-4">

            {countries.map((item, index) => (
              <div
                key={index}
                className="flex justify-between"
              >
                <span>{item.country}</span>

                <span className="font-semibold text-[#F05A4F]">
                  {item.percent}
                </span>
              </div>
            ))}

          </div>

        </div>

      </div>

      {/* Top Performing Links */}

      <div className="bg-white rounded-2xl border border-[#F3E5DD] shadow-sm overflow-hidden">

        <div className="px-6 py-4 border-b border-[#F3E5DD]">

          <h2 className="text-xl font-semibold">
            Top Performing Links
          </h2>

        </div>

        <table className="w-full">

          <thead className="bg-[#FFF8F2]">

            <tr>

              <th className="text-left px-6 py-4">
                URL
              </th>

              <th className="text-left px-6 py-4">
                Clicks
              </th>

            </tr>

          </thead>

          <tbody>

            {topLinks.map((link, index) => (

              <tr
                key={index}
                className="border-t border-[#F3E5DD]"
              >

                <td className="px-6 py-4 text-[#F05A4F] font-medium">
                  {link.url}
                </td>

                <td className="px-6 py-4">
                  {link.clicks}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}