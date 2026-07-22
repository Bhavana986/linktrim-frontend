import {
  FaLink,
  FaChartLine,
  FaShieldAlt,
  FaBolt,
  FaArrowRight,
  FaGlobe,
  FaQrcode
} from "react-icons/fa";

export default function Home() {

  const features = [
    {
      icon: <FaLink />,
      title: "Smart URL Shortening",
      desc: "Transform long URLs into clean, branded links instantly."
    },
    {
      icon: <FaChartLine />,
      title: "Advanced Analytics",
      desc: "Track clicks, locations, devices, and user engagement."
    },
    {
      icon: <FaShieldAlt />,
      title: "Secure Links",
      desc: "Enterprise-grade security and spam protection."
    },
    {
      icon: <FaBolt />,
      title: "Lightning Fast",
      desc: "Generate and redirect links within milliseconds."
    },
    {
      icon: <FaGlobe />,
      title: "Global Reach",
      desc: "Track visitors from every country in real time."
    },
    {
      icon: <FaQrcode />,
      title: "QR Codes",
      desc: "Create QR codes automatically for every shortened URL."
    }
  ];

  return (
    <div>

      {/* HERO */}

      <section className="max-w-7xl mx-auto px-8 py-24">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div>

            <div className="inline-flex bg-[#FFE9E5] text-[#F05A4F] px-5 py-2 rounded-full font-medium">
              🚀 Trusted by thousands of users
            </div>

            <h1 className="text-7xl font-bold mt-8 leading-tight">

              Shorten.
              Track.
              Grow.

              <span className="block text-[#F05A4F]">
                with LinkTrim
              </span>

            </h1>

            <p className="text-xl text-gray-600 mt-8 leading-8">

              Create beautiful short links,
              monitor performance with advanced
              analytics and boost engagement
              with a single platform.

            </p>

            <div className="flex flex-wrap gap-4 mt-10">

              <button
                className="
                bg-[#F05A4F]
                hover:bg-[#D94B40]
                text-white
                px-8 py-4
                rounded-xl
                font-semibold
                "
              >
                Start For Free
              </button>

              <button
                className="
                border border-[#F05A4F]
                text-[#F05A4F]
                px-8 py-4
                rounded-xl
                font-semibold
                "
              >
                Watch Demo
              </button>

            </div>

          </div>

          {/* URL BOX */}

          <div>

            <div
              className="
              bg-white
              rounded-3xl
              p-8
              shadow-xl
              border border-[#F3E5DD]
              "
            >

              <h2 className="text-3xl font-bold mb-6">
                Shorten Your URL
              </h2>

              <input
                type="text"
                placeholder="Paste your long URL here..."
                className="
                w-full
                border
                border-[#F3E5DD]
                rounded-xl
                p-4
                mb-4
                "
              />

              <button
                className="
                w-full
                bg-[#F05A4F]
                text-white
                py-4
                rounded-xl
                font-semibold
                "
              >
                Generate Short Link
              </button>

              <div className="mt-6 bg-[#FFF8F2] p-4 rounded-xl">

                <p className="text-sm text-gray-500">
                  Example
                </p>

                <div className="flex justify-between mt-2">

                  <span className="font-medium">
                    linktrim.io/aBc123
                  </span>

                  <button className="text-[#F05A4F]">
                    Copy
                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FEATURES */}

      <section className="max-w-7xl mx-auto px-8 py-24">

        <div className="text-center">

          <h2 className="text-5xl font-bold">
            Powerful Features
          </h2>

          <p className="text-gray-600 mt-4 text-lg">
            Everything you need to manage and track your links.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {features.map((feature, index) => (

            <div
              key={index}
              className="
              bg-white
              p-8
              rounded-3xl
              shadow-md
              border border-[#F3E5DD]
              hover:-translate-y-2
              transition
              "
            >

              <div className="text-[#F05A4F] text-3xl mb-5">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-semibold">
                {feature.title}
              </h3>

              <p className="text-gray-600 mt-3">
                {feature.desc}
              </p>

            </div>

          ))}

        </div>

      </section>

      {/* STATS */}

      <section className="bg-white py-24">

        <div className="max-w-6xl mx-auto">

          <div className="grid md:grid-cols-4 gap-8">

            <div className="text-center">
              <h2 className="text-5xl font-bold text-[#F05A4F]">
                10M+
              </h2>
              <p>Total Links</p>
            </div>

            <div className="text-center">
              <h2 className="text-5xl font-bold text-[#F05A4F]">
                500K+
              </h2>
              <p>Users</p>
            </div>

            <div className="text-center">
              <h2 className="text-5xl font-bold text-[#F05A4F]">
                99.9%
              </h2>
              <p>Uptime</p>
            </div>

            <div className="text-center">
              <h2 className="text-5xl font-bold text-[#F05A4F]">
                150+
              </h2>
              <p>Countries</p>
            </div>

          </div>

        </div>

      </section>

      {/* HOW IT WORKS */}

      <section className="max-w-6xl mx-auto py-24 px-8">

        <h2 className="text-5xl font-bold text-center">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-10 mt-16">

          <div className="bg-white p-8 rounded-3xl shadow">

            <div className="text-5xl font-bold text-[#F05A4F]">
              1
            </div>

            <h3 className="text-2xl font-bold mt-4">
              Paste URL
            </h3>

          </div>

          <div className="bg-white p-8 rounded-3xl shadow">

            <div className="text-5xl font-bold text-[#F05A4F]">
              2
            </div>

            <h3 className="text-2xl font-bold mt-4">
              Generate Link
            </h3>

          </div>

          <div className="bg-white p-8 rounded-3xl shadow">

            <div className="text-5xl font-bold text-[#F05A4F]">
              3
            </div>

            <h3 className="text-2xl font-bold mt-4">
              Track Analytics
            </h3>

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="bg-[#F05A4F] py-24 text-center text-white">

        <h2 className="text-5xl font-bold">
          Ready To Start?
        </h2>

        <p className="mt-4 text-xl">
          Join thousands of users already using LinkTrim.
        </p>

        <button
          className="
          mt-8
          bg-white
          text-[#F05A4F]
          px-10 py-4
          rounded-xl
          font-bold
          "
        >
          Get Started <FaArrowRight className="inline ml-2" />
        </button>

      </section>

    </div>
  );
}