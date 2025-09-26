"use client";

export default function Footer() {
  return (
    <footer className="bg-blue-800 text-white py-10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row gap-10">
        {/* Menu Column */}
        <div className="md:w-1/3  mt-28">
          <h2 className="font-bold text-lg mb-4 ml-44">Menu</h2>
          <ul className="space-y-1 text-sm ml-44">
            <li>Home</li>
            <li>African Business Directory</li>
            <li>Media Partners</li>
            <li>List Your Company</li>
            <li>News</li>
            <li>About us</li>
            <li>Contact us</li>
            <li>Subscribe</li>
            <li>Exhibitions</li>
            <li>Focus Tanzania</li>
          </ul>
        </div>

        {/* Subscribe Column */}
        <div className="md:w-2/3">
          <h2 className="font-bold text-2xl ml-3 mb-4">Subscribe</h2>
          <form className="space-y-4 max-w-md">
            {/* Name */}
            <div className="flex gap-2">
              <div className="flex flex-col w-1/2">
                <label className="text-sm font-medium">Name *</label>
                <input
                  type="text"
                  placeholder="First"
                  className="mt-1 p-2 rounded bg-white text-black"
                />
                <label className="text-sm font-medium">First</label>
              </div>
              <div className="flex flex-col w-1/2">
                <input
                  type="text"
                  placeholder="Last"
                  className="mt-6 p-2 rounded text-black bg-white"
                />
                <label className="text-sm font-medium">Last</label>
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col">
              <label className="text-sm font-medium">Email *</label>
              <input
                type="email"
                placeholder="Email"
                className="mt-1 p-2 rounded text-black bg-white"
              />
            </div>

            {/* Website */}
            <div className="flex flex-col">
              <label className="text-sm font-medium">Website</label>
              <input
                type="url"
                placeholder="Website"
                className="mt-1 p-2 rounded text-black bg-white"
              />
            </div>

            {/* reCAPTCHA placeholder */}
            <div className="mt-2">
              <div className="w-full h-16 bg-white text-black flex items-center justify-center rounded">
                reCAPTCHA placeholder
              </div>
            </div>

            {/* Subscribe Button */}
            <button
              type="submit"
              className="bg-yellow-500 text-black font-bold px-4 py-2 rounded hover:bg-yellow-400 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </footer>
  );
}
