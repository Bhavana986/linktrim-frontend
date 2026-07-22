import { useState } from "react";
import {
  FaLink,
  FaMousePointer,
  FaChartLine,
  FaGlobe,
  FaSearch,
  FaCopy,
} from "react-icons/fa";

export default function Dashboard() {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState(
    "https://linktrim.io/aBc123"
  );

  const recentLinks = [
    {
      short: "linktrim.io/aBc123",
      original: "https://youtube.com/watch?v=xyz",
      clicks: 128,
      status: "Active",
    },
    {
      short: "linktrim.io/rtY456",
      original: "https://github.com",
      clicks: 84,
      status: "Active",
    },
    {
      short: "linktrim.io/mNp789",
      original: "https://openai.com",
      clicks: 56,
      status: "Active",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">

      {/* Header */}

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Create and manage your shortened URLs
        </p>
      </div>

      {/* Main Area */}

      <div className="grid lg:grid-cols-4 gap-6 mb-8">

        {/* Left Side */}

        <div className="lg:col-span-3 bg-white rounded-3xl border border-[#F3E5DD] p-6 shadow-sm">

          <h2 className="text-xl font-semibold mb-5">
            + Create Short Link
          </h2>

          {/* Long URL */}

          <input
            type="text"
            placeholder="Paste Long URL..."
            value={longUrl}
            onChange={(e) =>
              setLongUrl(e.target.value)
            }
            className="w-full p-4 border border-[#F3E5DD] rounded-xl outline-none mb-4"
          />

          <button className="bg-[#F05A4F] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#e14b40] transition">
            Generate
          </button>

          {/* Result */}

          <div className="mt-6">

            <label className="block mb-2 font-medium">
              Generated Short URL
            </label>

            <div className="flex gap-3">

              <input
                value={shortUrl}
                readOnly
                className="flex-1 p-4 border border-[#F3E5DD] rounded-xl bg-[#FFF8F2]"
              />

              <button className="bg-[#F05A4F] text-white px-5 rounded-xl">
                <FaCopy />
              </button>

            </div>

          </div>

          {/* Search */}

          <div className="relative mt-6">

            <FaSearch className="absolute left-4 top-4 text-gray-400" />

            <input
              type="text"
              placeholder="Search URLs..."
              className="w-full pl-12 p-4 border border-[#F3E5DD] rounded-xl"
            />

          </div>

        </div>

        {/* Right Stats */}

        <div className="space-y-4">

          <div className="bg-white rounded-2xl p-5 border border-[#F3E5DD] shadow-sm">
            <FaLink className="text-[#F05A4F] text-xl mb-3" />
            <p className="text-gray-500 text-sm">
              Total Links
            </p>
            <h3 className="text-2xl font-bold">
              1,248
            </h3>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#F3E5DD] shadow-sm">
            <FaMousePointer className="text-[#F05A4F] text-xl mb-3" />
            <p className="text-gray-500 text-sm">
              Clicks
            </p>
            <h3 className="text-2xl font-bold">
              24,891
            </h3>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#F3E5DD] shadow-sm">
            <FaChartLine className="text-[#F05A4F] text-xl mb-3" />
            <p className="text-gray-500 text-sm">
              Growth
            </p>
            <h3 className="text-2xl font-bold">
              +18%
            </h3>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#F3E5DD] shadow-sm">
            <FaGlobe className="text-[#F05A4F] text-xl mb-3" />
            <p className="text-gray-500 text-sm">
              Countries
            </p>
            <h3 className="text-2xl font-bold">
              152
            </h3>
          </div>

        </div>

      </div>

      {/* Recent URLs */}

      <div className="bg-white rounded-3xl border border-[#F3E5DD] shadow-sm overflow-hidden">

        <div className="p-6 border-b border-[#F3E5DD]">

          <h2 className="text-xl font-semibold">
            Recent URLs
          </h2>

        </div>

        <table className="w-full">

          <thead className="bg-[#FFF8F2]">

            <tr>

              <th className="text-left p-4">
                Short URL
              </th>

              <th className="text-left p-4">
                Original URL
              </th>

              <th className="text-left p-4">
                Clicks
              </th>

              <th className="text-left p-4">
                Status
              </th>

              <th className="text-left p-4">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {recentLinks.map((link, index) => (

              <tr
                key={index}
                className="border-t border-[#F3E5DD]"
              >

                <td className="p-4 text-[#F05A4F] font-medium">
                  {link.short}
                </td>

                <td className="p-4 text-gray-600">
                  {link.original}
                </td>

                <td className="p-4">
                  {link.clicks}
                </td>

                <td className="p-4">
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                    {link.status}
                  </span>
                </td>

                <td className="p-4">

                  <button className="bg-[#F05A4F] text-white px-4 py-2 rounded-lg text-sm">
                    Copy
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}